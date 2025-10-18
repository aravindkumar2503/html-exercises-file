let emp={
    empname:"Miller",
    sal:7000
}
let dept={
    deptNo:10,
    location:"chennai"
}

let employee1=Object.assign({},emp,dept)


console.log(employee1)
//console.log(emp)

//!8.objectname.hasownproperty
//it is used to check
console.log(emp.hasOwnProperty("sal"))
console.log(emp.hasOwnProperty("phNo"))