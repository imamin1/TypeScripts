type Obj  = {
    name : string
    family : string
    age : number 
    isStudent : boolean
}
type Obj1 = Record<keyof Obj, number | string | boolean>

const obj2 : Obj1 = {
age : 1,
family : "jafari",
isStudent : false,
name:"amin"
}