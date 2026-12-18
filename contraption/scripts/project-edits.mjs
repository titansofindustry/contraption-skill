import { createHash } from 'node:crypto'

export function revision(bytes) {
  return createHash('sha256').update(bytes).digest('hex')
}

export const screenSignals = ['onShake','onTilt','onPosition','onHeading','onMessage']
const identifier = {type:'string', pattern:'^[a-zA-Z_][a-zA-Z_0-9]{0,31}$'}
const number = {type:'number',minimum:-1e9,maximum:1e9}
const boolean = {type:'boolean'}
const page = {type:'integer',minimum:0,maximum:7}
const code = {type:'string',maxLength:16384,description:'JavaScript body. An empty string removes it.'}
const ref = {...identifier,pattern:'^([a-zA-Z_][a-zA-Z_0-9]{0,31})?$',description:'Use the exact name. Empty string disconnects.'}
const object = (properties, required = Object.keys(properties)) =>
  ({type:'object',additionalProperties:false,properties,required})
const operation = (op, fields) => object({op:{const:op,type:'string'}, ...fields})

export function editTool(fields, events) {
  const {kind, text, tint, rgb, shape, maximum, output} = fields
  const props = object({
    text, x:number, y:number, width:number, height:number, page, hidden:boolean,
    tint, rgb, shape, maximum, localValue:number, variable:ref, source:ref, output,
    latitude:{type:'number',minimum:-90,maximum:90},longitude:{type:'number',minimum:-180,maximum:180}
  }, [])
  props.minProperties = 1
  const name = identifier
  return {
    name:'stage_project_edit',
    description:'Propose one undoable edit to the exact project from inspect_projects. Supply its id as projectID and its revision. Writes only edit.json for human review, never modifies the library. Operations run in order. Use controlName and variable names, not UUIDs. Add variables and sources before binding. Set events separately. Set code to "" to remove a handler or functions. Remove links and references before deleting a target. Main canvas only. Use zero-based pages. Changing variable definitions may reset saved values.',
    inputSchema:object({
      projectID:{type:'string',format:'uuid'},revision:{type:'string',pattern:'^[a-f0-9]{64}$'},
      operations:{type:'array',minItems:1,maxItems:100,items:{oneOf:[
        operation('startApp',{title:{type:'string',maxLength:60},screens:{type:'array',minItems:1,maxItems:8,items:{type:'string',maxLength:30}}}),
        operation('addControl',{name,kind,props:{...props,required:['x','y','width','height']}}),
        operation('updateControl',{name,props}),
        operation('removeControl',{name}),
        operation('setEvent',{name,event:{type:'string',enum:[...new Set(Object.values(events).flat())],description:JSON.stringify(events)},code}),
        object({op:{const:'setScreenEvent',type:'string'},page,code,event:{type:'string',enum:['onOpen',...screenSignals]}}, ['op','page','code']),
        operation('setFunctions',{code}),
        operation('setVariable',{name,initial:{type:['string','number','boolean']},remember:boolean}),
        operation('removeVariable',{name})
      ]}}
    })
  }
}

// MCP clients need not enforce the advertised schema. Validate the same fields
// here before replacing a pending edit. The iPad validates the resulting project.
function check(value, rule, path) {
  const fail = () => { throw Error('Invalid ' + path) }
  if (rule.oneOf) {
    const variant = rule.oneOf.find(s => s.properties.op.const === value?.op)
    if (!variant) fail()
    return check(value, variant, path)
  }
  if (rule.enum && !rule.enum.includes(value)) fail()
  if (rule.const !== undefined && value !== rule.const) fail()
  if (rule.type === 'object') {
    if (!value || typeof value !== 'object' || Array.isArray(value) ||
        Object.keys(value).length < rule.minProperties) fail()
    for (const key of rule.required) if (!Object.hasOwn(value,key)) throw Error('Missing '+path+'.'+key)
    for (const [key,v] of Object.entries(value)) {
      if (!Object.hasOwn(rule.properties,key)) throw Error('Unknown field '+path+'.'+key)
      check(v,rule.properties[key],path+'.'+key)
    }
  } else if (rule.type === 'array') {
    if (!Array.isArray(value) || value.length < rule.minItems || value.length > rule.maxItems) fail()
    value.forEach((v,i) => check(v,rule.items,path+'['+i+']'))
  } else if (rule.type === 'integer' ? !Number.isInteger(value) :
      rule.type && ![rule.type].flat().includes(typeof value)) fail()
  if (typeof value === 'string' && (value.includes('\0') || [...value].length > rule.maxLength ||
      (rule.pattern && !new RegExp(rule.pattern).test(value)) ||
      (rule.format === 'uuid' && !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(value)))) fail()
  if (typeof value === 'number' && (!Number.isFinite(value) || value < rule.minimum || value > rule.maximum)) fail()
}

export function projectEdit(args, project, schema, events) {
  check(args, schema, 'edit')
  if (project.id !== args.projectID || project.revision !== args.revision) {
    throw Error('The project changed. Inspect it again.')
  }
  const controls = new Map(project.pieces.map(p => [p.controlName, {...p}]))
  const variables = new Set((project.variables ?? []).map(v => v.name))
  const taken = name => [...controls.keys(),...variables].some(n => n?.toLowerCase() === name.toLowerCase())
  let pages = project.screens?.length
  for (const [index,{op,name,kind,props,event,code,page,initial,title,screens}] of args.operations.entries()) {
    if (op === 'startApp') {
      if (index !== 0 || !pages || controls.size || variables.size || project.screenActions?.length || project.screenSignals?.length ||
          !title.trim() || screens.some(s=>!s.trim())) throw Error('Start with an empty mini app')
      pages = screens.length
    }
    if (code != null && Buffer.byteLength(code) > 16384) throw Error('JavaScript too large')
    if (op === 'setScreenEvent' && (!pages || page >= pages)) throw Error('Unknown screen')
    if (op === 'setVariable') {
      if (!variables.has(name) && taken(name)) throw Error('Name already used')
      if ((typeof initial === 'string' && Buffer.byteLength(initial)>512) ||
          (typeof initial === 'number' && Math.abs(initial)>1e9)) throw Error('Invalid starting value')
      variables.add(name)
    } else if (op === 'removeVariable') {
      if (!variables.delete(name)) throw Error('Unknown variable')
    } else if (name) {
      if (op === 'addControl') {
        if (taken(name)) throw Error('Name already used')
        controls.set(name,{kind})
      }
      const target = controls.get(name)
      if (!target) throw Error('Unknown control '+name)
      if (op === 'setEvent' && !events[target.kind]?.includes(event)) throw Error('Unsupported event')
      if (op === 'removeControl') controls.delete(name)
      if (props) {
        if (props.source && !controls.has(props.source)) throw Error('Unknown source')
        if (props.variable && !variables.has(props.variable)) throw Error('Unknown variable')
        Object.assign(target,props)
        if ((target.page ?? 0) >= (pages ?? 1) ||
            target.x < 0 || target.y < 0 || target.width < 16 || target.height < 6 ||
            target.x + target.width > 360.0001 ||
            target.y + target.height > (project.screens ? 432 : 168) + 0.0001) throw Error('Outside the canvas')
      }
    }
    if (controls.size > 30 || variables.size > 32) throw Error('Project limit exceeded')
  }
  const data = JSON.stringify({format:'contraption.edit.v1', ...args})
  if (Buffer.byteLength(data) > 100000) throw Error('Edit too large')
  return data
}
