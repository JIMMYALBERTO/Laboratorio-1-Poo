class Usuario {

    nombre: string;
    apellido: string;
    telefono: string;
    correo: string;
   private Dui: string;

    constructor(
        nombre: string,
        apellido: string,
        telefono: string,
        correo: string,
        Dui: string,
    ) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.telefono = telefono;
        this.correo = correo;
        this.Dui = Dui;
    }
}

// Creando el objeto del usuario
const persona = new Usuario(
    "Pedro",
    "Fuentes",
    "2132-7214",
    "pedrofuentes@gmail.com",
    "05143842-7"
);

// Imprimiendo los que atributos públicos
console.log("Nombre:", persona.nombre);
console.log("Apellido:", persona.apellido);
console.log("Teléfono:", persona.telefono);
console.log("Correo:", persona.correo);

//El resultado seria error porque es privado
// console.log("Dui:", persona.Dui);