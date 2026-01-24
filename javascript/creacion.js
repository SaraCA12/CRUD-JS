//Definir variables
let fecha = new Date()
let fecha2 = fecha.getDate() +"/"+fecha.getMonth()+1 +"/"+fecha.getFullYear()

let ta = [{id: 1,
            titulo: "Sacar la basura",
            estado: "Pendiente",
            fecha: "22/01/2026",
        }, {id: 2,
            titulo: "Pasear al perro",
            estado: "Completado",
            fecha: "22/01/2026",
        }, {id: 3,
            titulo: "clase de natación",
            estado: "Completado",
            fecha: "23/01/2026",
        }]



if (!localStorage.getItem("tareas")){
    localStorage.setItem("tareas", JSON.stringify(ta));
}

let tareas;
tareas= JSON.parse(localStorage.getItem("tareas")) || [];

class task{
    constructor(titulo, estado){
        this.titulo = titulo;
        this.estado = estado;
    }
    guardar(){
        let objeto = {id: tareas.slice(-1)[0].id+ 1, //la cambien reciente sin probar por si sale error
            titulo: this.titulo,
            estado: this.estado,
            fecha: fecha2,
        }
        tareas.push(objeto)
    }
}

// 1. AGREGAR NUEVA TAREA
function nuevatarea(){
    let clase= new task(document.getElementById("tarea").value, document.getElementById("estado").value)
    clase.guardar();
    let success= document.getElementById("mensaje1");
    success.textContent = "Cargando...";
    success.style.backgroundColor= "lightblue";
    setTimeout(() =>{
        success.textContent = "Tarea Creada Exitosamente";
        success.style.backgroundColor= "lightgreen";

    },3000)
    localStorage.setItem("tareas", JSON.stringify(tareas));

}


// 2. MODIFICAR TAREA

function buscatarea(){
    let idingresado= document.getElementById("ID").value;
    for (let f=0; f<tareas.length; f++){
        if (parseInt(tareas[f].id)== parseInt(idingresado)){
            let nombre = document.getElementById("nametask")
            nombre.value = tareas[f].titulo
            let select = document.getElementById("estado2")
            select.value = tareas[f].estado 
        }
    }
}


function modificartarea(){
    let success = document.getElementById("mensaje2");
    let idingresado= document.getElementById("ID").value;
    for (let f=0; f<tareas.length; f++){
        if (parseInt(tareas[f].id)== parseInt(idingresado)){
            tareas[f].id= parseInt(idingresado);
            tareas[f].titulo = document.getElementById("nametask").value;
            tareas[f].estado = document.getElementById("estado2").value;
            tareas[f].fecha = fecha2;
        }
    }

    success.textContent = "Cargando...";
    success.style.backgroundColor= "lightblue";
    setTimeout(() =>{
        success.textContent = "Tarea modificada exitosamente";
        success.style.backgroundColor= "lightgreen";

    },3000)
    localStorage.setItem("tareas", JSON.stringify(tareas));

}


// 3. ELIMINAR TAREA
function buscatarea2(){
    let idingresado= document.getElementById("ID2").value;
    for (let f=0; f<tareas.length; f++){
        if (parseInt(tareas[f].id)== parseInt(idingresado)){
            let nombre = document.getElementById("nametask2")
            nombre.textContent = tareas[f].titulo
            let select = document.getElementById("estado3")
            select.textContent = tareas[f].estado

        }
    }
    localStorage.setItem("tareas", JSON.stringify(tareas));

}

function eliminartarea(){ //NO FUNCIONA
    let idingresado= document.getElementById("ID2").value;
    let success = document.getElementById("mensaje3");
    for (let f=0; f<tareas.length; f++){
        if (parseInt(tareas[f].id)== parseInt(idingresado)){
            tareas.splice(f,1);
        }
    }
    success.textContent = "Cargando...";
    success.style.backgroundColor= "lightblue";
    setTimeout(() =>{
        success.textContent = "Tarea Eliminada Exitosamente";
        success.style.backgroundColor= "lightgreen";

    },3000)
    localStorage.setItem("tareas", JSON.stringify(tareas));
}

// 4. MOSTRAR TAREA

function buscatarea3(){
    let idingresado= document.getElementById("ID3").value;
    for (let f=0; f<tareas.length; f++){
        if (parseInt(tareas[f].id)== parseInt(idingresado)){
            let nombre = document.getElementById("nametask3")
            nombre.textContent = tareas[f].titulo
            let select = document.getElementById("estado4")
            select.textContent = tareas[f].estado
            let fechita = document.getElementById("fecha3")
            fechita.textContent = tareas[f].fecha

        }
    }
}



//ENSAYO - CREAR LISTA DE TAREAS

let contenedor = document.getElementById("filtro");

function filtro(choose){
    contenedor.innerHTML="";
    if (choose=='todas'){
        for (let f=0; f<tareas.length;f++){
            let t = tareas[f];
            const article = document.createElement("article");
            if (t.estado=="Pendiente"){
                article.classList.add("card1");
            }else if (t.estado=="En proceso"){
                article.classList.add("card2");
            }else if (t.estado=="Completado"){
                article.classList.add("card3");
            }
            article.innerHTML =` <h2>${t.titulo}</h2> 
            <p>ID: ${t.id}</p> 
            <p>Estado: ${t.estado}</p>
            <p>Fecha de creación: ${t.fecha}</p> `;
            contenedor.appendChild(article)
        }
    } else if (choose=='pendiente'){
        for (let f=0; f<tareas.length;f++){
            let t = tareas[f];
            const article1 = document.createElement("article");
            if (t.estado=="Pendiente"){
                article1.classList.add("card1");
                article1.innerHTML =` <h2>${t.titulo}</h2> 
                <p>ID: ${t.id}</p> 
                <p>Estado: ${t.estado}</p>
                <p>Fecha de creación: ${t.fecha}</p>
                <label><input type="checkbox"> </label> `;
                contenedor.appendChild(article1)
            }
        }
    } else if (choose=='proceso'){
        for (let f=0; f<tareas.length;f++){
            let t = tareas[f];
            const article1 = document.createElement("article");
            if (t.estado=="En proceso"){
                article1.classList.add("card2");
                article1.innerHTML =` <h2>${t.titulo}</h2> 
                <p>ID: ${t.id}</p> 
                <p>Estado: ${t.estado}</p>
                <p>Fecha de creación: ${t.fecha}</p>
                <label><input type="checkbox"> </label> `;
                contenedor.appendChild(article1)
            }
        }
    } else if (choose=='completado'){
        for (let f=0; f<tareas.length;f++){
            let t = tareas[f];
            const article1 = document.createElement("article");
            if (t.estado=="Completado"){
                article1.classList.add("card3");
                article1.innerHTML =` <h2>${t.titulo}</h2> 
                <p>ID: ${t.id}</p> 
                <p>Estado: ${t.estado}</p>
                <p>Fecha de creación: ${t.fecha}</p>    
                <label><input type="checkbox" ${t.estado === "Completado" ? "checked" : ""}> </label>  `;
                contenedor.appendChild(article1)
            }
        }
    }
}

