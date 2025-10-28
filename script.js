const productos = [
    {
        nombre: 'Laptop HP Pavilion 15"',
        descripcion: 'Laptop con procesador AMD Ryzen 5, 8GB de RAM y SSD de 512GB. Ideal para trabajo y estudio.',
        precio: 749.99,
        imagen: 'img1.webp'
    },
    {
        nombre: 'MacBook Air M2 13"',
        descripcion: 'Ultraportátil de Apple con chip M2, pantalla Retina y batería de larga duración.',
        precio: 1199.99,
        imagen: 'img2.jpg'
    },
    {
        nombre: 'Dell Inspiron 14"',
        descripcion: 'Computadora compacta con procesador Intel Core i5, 16GB de RAM y SSD de 1TB.',
        precio: 899.99,
        imagen: 'img3.avif'
    },
    {
        nombre: 'Lenovo IdeaPad Gaming 3',
        descripcion: 'Laptop gamer con procesador AMD Ryzen 7, tarjeta gráfica RTX 3050 y pantalla Full HD.',
        precio: 1099.99,
        imagen: 'img4.avif'
    }
];


const catalogo = document.getElementById('catalogo');

function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';

    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;

    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;

    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;

    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';

    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);
   
    return card;
}

function renderizarCatalogo() {
    productos.forEach(producto => {
        const tarjeta = crearTarjetaProducto(producto);
        catalogo.appendChild(tarjeta);
    });
}

window.onload = renderizarCatalogo;
