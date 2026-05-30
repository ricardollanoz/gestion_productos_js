/* arreglo donde voy guardando los productos */
let productos=[]
/* url de la api */
const apiUrl="http://localhost:3000/productos"
/* capturo elementos del html */
const formulario=document.getElementById("formulario")
const nombreProducto=document.getElementById("nombreProducto")
const precioProducto=document.getElementById("precioProducto")
const listaProductos=document.getElementById("listaProductos")
const mensaje=document.getElementById("mensaje")
const botonSincronizar=document.getElementById("botonSincronizar")

/* cuando carga la pagina */
window.onload=function(){
    cargarLocalStorage()
    mostrarProductos()
}
/* mostrar mensajes */
function mostrarMensaje(texto,tipo){
mensaje.textContent=texto
if(tipo==="error"){
    mensaje.style.color="red"
}else{
    mensaje.style.color="blue"
}
}
/* guardar datos */
function guardarLocalStorage(){
localStorage.setItem("productos",JSON.stringify(productos))
}

/* recuperar datos */
function cargarLocalStorage(){
let datosGuardados=localStorage.getItem("productos")
if(datosGuardados){
    productos=JSON.parse(datosGuardados)
}
}

/* mostrar productos en pantalla */
function mostrarProductos(){
listaProductos.innerHTML=""
for(let i=0;i<productos.length;i++){
    let li=document.createElement("li")
    li.textContent=`${productos[i].nombre} - $${productos[i].precio}`
    let botonEditar=document.createElement("button")
    botonEditar.textContent="editar"
    botonEditar.onclick=function(){
    editarProducto(i)
    }
    let botonEliminar=document.createElement("button")
    botonEliminar.textContent="eliminar"
    botonEliminar.onclick=function(){
    eliminarProducto(i)
    }
    li.appendChild(botonEditar)
    li.appendChild(botonEliminar)
    listaProductos.appendChild(li)
    }
}

/* agregar producto */
formulario.addEventListener("submit",function(event){
    event.preventDefault()
    let nombre=nombreProducto.value.trim()
    let precio=Number(precioProducto.value)

if(nombre===""){
    mostrarMensaje("ingrese un nombre","error")
    return
}
if(precio<=0 || isNaN(precio)){
    mostrarMensaje("precio invalido","error")
    return
}
let producto={
    nombre:nombre,
    precio:precio
}
crearProductoApi(producto)
mostrarMensaje("producto agregado correctamente","ok")
nombreProducto.value=""
precioProducto.value=""
})

/* eliminar producto */
function eliminarProducto(indice){
    let id=productos[indice].id
    productos.splice(indice,1)
    guardarLocalStorage()
    mostrarProductos()
    eliminarProductoApi(id)
    mostrarMensaje("producto eliminado","ok")

}

/* editar producto */
function editarProducto(indice){
let nuevoNombre=prompt("escriba el nuevo nombre",productos[indice].nombre)
if(nuevoNombre===null || nuevoNombre.trim()===""){
    return
}
let nuevoPrecio=prompt("escriba el nuevo precio",productos[indice].precio)
if(nuevoPrecio===null || nuevoPrecio.trim()===""){
    return
}
if(isNaN(nuevoPrecio) || Number(nuevoPrecio)<=0){
    mostrarMensaje("precio invalido","error")
    return
}
productos[indice].nombre=nuevoNombre
productos[indice].precio=Number(nuevoPrecio)
guardarLocalStorage()
mostrarProductos()
editarProductoApi(productos[indice])
mostrarMensaje("producto actualizado","ok")
}

/* traer productos de la api */
async function traerProductos(){
    try{
        let respuesta=await fetch(apiUrl)
        let datos=await respuesta.json()
        productos=datos
        guardarLocalStorage()
        mostrarProductos()
        console.log("get exitoso")

}catch(error){
    console.log("error get")
    console.log(error)
}
}
/* crear producto en api */
async function crearProductoApi(producto){

try{
let respuesta=await fetch(apiUrl,{
    method:"POST",
    headers:{
    "Content-Type":"application/json"
},
body:JSON.stringify(producto)
})
let datos=await respuesta.json()
productos.push(datos)
guardarLocalStorage()
mostrarProductos()
console.log("post exitoso")
console.log(datos)
}catch(error){
    console.log("error post")
    console.log(error)
}
}
/* actualizar producto en api */
async function editarProductoApi(producto){
    try{
        let respuesta=await fetch(`${apiUrl}/${producto.id}`,{
        method:"PUT",
        headers:{
            "Content-Type":"application/json"
},
    body:JSON.stringify(producto)
})
let datos=await respuesta.json()
console.log("put exitoso")
console.log(datos)
}catch(error){
    console.log("error put")
    console.log(error)
}
}

/* eliminar producto en api */
async function eliminarProductoApi(id){
try{
    await fetch(`${apiUrl}/${id}`,{
    method:"DELETE"
})
console.log("delete exitoso")
}catch(error){
    console.log("error delete")
    console.log(error)
}
}
/* boton para consultar api */
botonSincronizar.addEventListener("click",function(){
    traerProductos()
    mostrarMensaje("datos sincronizados desde la api","ok")
})