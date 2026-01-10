# Documentación del Proyecto

## 1. Cómo correr el proyecto

### 1.1 Clonar el repositorio
Ejecutar en git bash para clonar el repositorio
```
git clone https://github.com/JeanPierreTB/Cat-logo-con-API.git
````

### 1.2 Instalación de dependencias
Ejecutar el siguiente comando en la raíz del proyecto para instalar todas las dependencias necesarias:

```bash
npm install
```

### 1.3 Ejecutar el proyecto
Una vez finalizada la instalación, ejecutar en consola el siguiente comando para iniciar el entorno de desarrollo:

```bash
npm run dev
```

## 2. API elegida
La API utilizada para el consumo de datos es: https://dummyjson.com/products

## 3. Decisiones de diseño y arquitectura
La aplicación fue organizada en distintas carpetas para mejorar la separación de responsabilidades.

### 3.1 Carpeta components
Contiene los componentes reutilizables de la aplicación:

 - Card: Componente donde se implementa el diseño y la lógica de las tarjetas que muestran los datos consumidos desde la API.

- ModalItem: Componente encargado de manejar la lógica del modal que se muestra cuando el usuario hace clic en una tarjeta para visualizar información adicional.

- PaginationItem: Componente responsable de la paginación de la aplicación, permitiendo ir a la página anterior, siguiente o navegar a una página específica.

- SearchItem: Componente encargado de manejar la búsqueda de productos por nombre.

- TypeItem: Componente encargado de manejar el filtro de tarjetas (Productos favoritos / No favoritos).

### 3.2 Carpeta interfaces
Carpeta encargada de definir las interfaces que recibe cada componente, mejorando el tipado y la claridad del código.

### 3.3 App.tsx 
Aquí se integran todos los componentes para que interactúen entre sí según el comportamiento del usuario.

### 3.4 Estilos y estructura
Los estilos fueron implementados con Tailwind CSS, para mayor velocidad.

## 4. Pendientes / Mejoras futuras
Actualmente, el nombre del producto seleccionado se usa en la URL para fines de navegación. Esto funciona correctamente para pruebas, sin embargo, en un entorno productivo lo ideal seria no poner en la url el nombre el producto sino manejarlo por tokens,y un token corto y no largo para que sea mas optimo y seguro.

## 5. Referencias
 - https://tailwindcss.com/docs/installation/using-vite
 - https://stackoverflow.com/questions/77123890/debounce-in-reactjs
 - https://react-icons.github.io/react-icons/