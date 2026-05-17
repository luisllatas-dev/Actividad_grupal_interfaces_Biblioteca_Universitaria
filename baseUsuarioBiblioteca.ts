// 1. Clase Base
export class UsuarioBiblioteca {
    // Atributos protected: accesibles dentro de esta clase y en las subclases (Lector y Administrador)
    protected nombre: string;
    protected dni: string;

    // Atributo private: SOLO accesible dentro de esta clase (UsuarioBiblioteca)
    private activo: boolean;

    constructor(nombre: string, dni: string, activo: boolean = true) {
        this.nombre = nombre;
        this.dni = dni;
        this.activo = activo;
    }

    // Método común que todos los usuarios heredarán
    public obtenerDatosPersonales(): string {
        return `Nombre: ${this.nombre}, DNI: ${this.dni}, Estado: ${this.activo ? 'Activo' : 'Inactivo'}`;
    }

    // Métodos para acceder o modificar el atributo privado
    public isActivo(): boolean {
        return this.activo;
    }

    public cambiarEstado(nuevoEstado: boolean): void {
        this.activo = nuevoEstado;
        console.log(`El estado de ${this.nombre} ha cambiado a ${this.activo ? 'Activo' : 'Inactivo'}.`);
    }
}

// 2. Subclase Lector (estudiantes)
export class Lector extends UsuarioBiblioteca {
    // Atributo específico del Lector
    private librosPrestados: string[];

    constructor(nombre: string, dni: string) {
        // Llamada al constructor de la clase base (UsuarioBiblioteca) para reutilizar la inicialización
        super(nombre, dni, true);
        this.librosPrestados = [];
    }

    public prestarLibro(libro: string): void {
        this.librosPrestados.push(libro);
    }

    // Funcionalidad específica requerida: ver libros prestados
    public verLibrosPrestados(): void {
        // Podemos usar this.nombre porque está definido como 'protected' en la clase base
        console.log(`Libros actualmente prestados a ${this.nombre}:`);
        
        if (this.librosPrestados.length === 0) {
            console.log("- Ninguno");
        } else {
            this.librosPrestados.forEach((libro, index) => {
                console.log(`${index + 1}. ${libro}`);
            });
        }
    }
}

// 3. Subclase Administrador (bibliotecarios)
export class Administrador extends UsuarioBiblioteca {
    
    constructor(nombre: string, dni: string) {
        super(nombre, dni, true);
    }

    // Funcionalidad específica requerida: agregar libros
    public agregarLibro(libro: string): void {
        console.log(`[+] El administrador ${this.nombre} agregó el libro "${libro}" al inventario.`);
    }

    // Funcionalidad específica requerida: eliminar libros
    public eliminarLibro(libro: string): void {
        console.log(`[-] El administrador ${this.nombre} eliminó el libro "${libro}" del inventario.`);
    }
}