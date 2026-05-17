// 1. Clase Base
export class UsuarioBiblioteca {
    // Atributos protected: accesibles dentro de esta clase y en las subclases (Lector y Administrador)
    nombre;
    dni;
    // Atributo private: SOLO accesible dentro de esta clase (UsuarioBiblioteca)
    activo;
    constructor(nombre, dni, activo = true) {
        this.nombre = nombre;
        this.dni = dni;
        this.activo = activo;
    }
    // Método común que todos los usuarios heredarán
    obtenerDatosPersonales() {
        return `Nombre: ${this.nombre}, DNI: ${this.dni}, Estado: ${this.activo ? 'Activo' : 'Inactivo'}`;
    }
    // Métodos para acceder o modificar el atributo privado
    isActivo() {
        return this.activo;
    }
    cambiarEstado(nuevoEstado) {
        this.activo = nuevoEstado;
        console.log(`El estado de ${this.nombre} ha cambiado a ${this.activo ? 'Activo' : 'Inactivo'}.`);
    }
}
// 2. Subclase Lector (estudiantes)
export class Lector extends UsuarioBiblioteca {
    // Atributo específico del Lector
    librosPrestados;
    constructor(nombre, dni) {
        // Llamada al constructor de la clase base (UsuarioBiblioteca) para reutilizar la inicialización
        super(nombre, dni, true);
        this.librosPrestados = [];
    }
    prestarLibro(libro) {
        this.librosPrestados.push(libro);
    }
    // Funcionalidad específica requerida: ver libros prestados
    verLibrosPrestados() {
        // Podemos usar this.nombre porque está definido como 'protected' en la clase base
        console.log(`Libros actualmente prestados a ${this.nombre}:`);
        if (this.librosPrestados.length === 0) {
            console.log("- Ninguno");
        }
        else {
            this.librosPrestados.forEach((libro, index) => {
                console.log(`${index + 1}. ${libro}`);
            });
        }
    }
}
// 3. Subclase Administrador (bibliotecarios)
export class Administrador extends UsuarioBiblioteca {
    constructor(nombre, dni) {
        super(nombre, dni, true);
    }
    // Funcionalidad específica requerida: agregar libros
    agregarLibro(libro) {
        console.log(`[+] El administrador ${this.nombre} agregó el libro "${libro}" al inventario.`);
    }
    // Funcionalidad específica requerida: eliminar libros
    eliminarLibro(libro) {
        console.log(`[-] El administrador ${this.nombre} eliminó el libro "${libro}" del inventario.`);
    }
}

const lector = new Lector("Ana", "12345678");
const admin = new Administrador("Carlos", "87654321");

lector.prestarLibro("Cien años de soledad");
lector.verLibrosPrestados();
console.log(lector.obtenerDatosPersonales());

console.log("\n");

admin.agregarLibro("Fundación");
admin.eliminarLibro("1984");
console.log(admin.obtenerDatosPersonales());
