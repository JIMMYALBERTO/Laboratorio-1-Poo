class Persona {
    public nombre: string;
    public fechadeNacimiento: Date;

    constructor(nombre: string, fechadeNacimiento: Date) {
        this.nombre = nombre;
        this.fechadeNacimiento = fechadeNacimiento;
    }

    verificandoEstadoactual(): void {

        const actual = new Date();

        let edad = actual.getFullYear() - this.fechadeNacimiento.getFullYear();

        const mesActual = actual.getMonth();
        const mesNacimiento = this.fechadeNacimiento.getMonth();

    
        if (
            mesActual < mesNacimiento ||
            (mesActual === mesNacimiento &&
             actual.getDate() < this.fechadeNacimiento.getDate())
        ) {
            edad--;
        }

        let estado = "";

        if (edad >= 0 && edad <= 2) {
            estado = "Bebé";
        } else if (edad > 2 && edad <= 10) {
            estado = "Niño/Niña";
        } else if (edad > 10 && edad <= 15) {
            estado = "Pre Adolescente";
        } else if (edad > 15 && edad <= 20) {
            estado = "Adolescente";
        } else if (edad >= 20 && edad <= 35) {
            estado = "Joven";
        } else if (edad > 35 && edad <= 50) {
            estado = "Adulto";
        } else if (edad > 50) {
            estado = "Adulto Mayor";
        } else {
            estado = "Fecha inválida";
        }

        console.log("Nombre:", this.nombre);
        console.log("Edad:", edad);
        console.log("Estado:", estado);
    }
}


//Creando el objeto
const Usuario = new Persona("Eduardo Amaya", new Date(2012, 8, 21));
Usuario.verificandoEstadoactual();