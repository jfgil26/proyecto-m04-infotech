let listaProductos = [];
let tamanoFuenteActual = 16;

const contenedorProductos = document.getElementById('lista-productos');
const cuerpoTabla = document.getElementById('cuerpo-tabla');
const estadoApi = document.getElementById('estado-api');
const contadorResultados = document.getElementById('contador-resultados');

const inputBuscador = document.getElementById('buscador-texto');
const selectCategoria = document.getElementById('filtro-categoria');

const btnColapsar = document.getElementById('btn-colapsar');
const panelTabla = document.getElementById('panel-tabla');

const btnTema = document.getElementById('btn-tema');
const btnFuenteMas = document.getElementById('btn-fuente-mas');
const btnFuenteMenos = document.getElementById('btn-fuente-menos');

const formularioProducto = document.getElementById('form-producto');
const mensajeFormulario = document.getElementById('mensaje-formulario');
const enlacesNav = document.querySelectorAll('.enlace-nav');

async function cargarProductosDesdeAPI() {
  estadoApi.innerHTML = '<p>Cargando productos desde el servidor...</p>';
  contenedorProductos.innerHTML = '';

  try {
    const respuesta = await fetch('https://dummyjson.com/products?limit=24');

    if (!respuesta.ok) {
      throw new Error(`Código ${respuesta.status}`);
    }

    const datos = await respuesta.json();
    listaProductos = datos.products;

    estadoApi.innerHTML = '';

    rellenarCategorias(listaProductos);
    aplicarFiltros();
    renderizarTabla(listaProductos.slice(0, 8));

  } catch (error) {
    contadorResultados.textContent = 'Mostrando 0 productos';
    estadoApi.innerHTML = `
      <div class="mensaje-error">
        <span>Error al conectar con la API (${error.message}).</span>
        <button type="button" id="btn-reintentar" class="btn-primario">Reintentar</button>
      </div>
    `;

    const btnReintentar = document.getElementById('btn-reintentar');
    btnReintentar.addEventListener('click', cargarProductosDesdeAPI);
  }
}

function rellenarCategorias(productos) {
  selectCategoria.innerHTML = '<option value="todas">Todas las categorías</option>';
  const categoriasUnicas = [];

  productos.forEach((producto) => {
    if (!categoriasUnicas.includes(producto.category)) {
      categoriasUnicas.push(producto.category);
    }
  });

  categoriasUnicas.forEach((categoria) => {
    const opcion = document.createElement('option');
    opcion.value = categoria;
    opcion.textContent = categoria.charAt(0).toUpperCase() + categoria.slice(1);
    selectCategoria.appendChild(opcion);
  });
}

function renderizarTarjetas(productosFiltrados) {
  contenedorProductos.innerHTML = '';
  contadorResultados.textContent = `Mostrando ${productosFiltrados.length} productos`;

  if (productosFiltrados.length === 0) {
    contenedorProductos.innerHTML = '<p>No se han encontrado productos con ese filtro.</p>';
    return;
  }

  productosFiltrados.forEach((producto) => {
    const tarjeta = document.createElement('article');
    tarjeta.className = 'tarjeta-producto';

    const imagen = document.createElement('img');
    imagen.src = producto.thumbnail;
    imagen.alt = `Imagen de ${producto.title}`;
    imagen.loading = 'lazy';

    const etiqueta = document.createElement('span');
    etiqueta.className = 'etiqueta-categoria';
    etiqueta.textContent = producto.category;

    const titulo = document.createElement('h3');
    titulo.textContent = producto.title;

    const descripcion = document.createElement('p');
    descripcion.className = 'descripcion-corta';
    descripcion.textContent = `${producto.description.slice(0, 85)}...`;

    const pie = document.createElement('div');
    pie.className = 'pie-tarjeta';
    pie.innerHTML = `<span>⭐ ${producto.rating}</span><span class="precio-producto">${Number(producto.price).toFixed(2)} €</span>`;

    tarjeta.append(imagen, etiqueta, titulo, descripcion, pie);
    contenedorProductos.appendChild(tarjeta);
  });
}

function renderizarTabla(productosTabla) {
  cuerpoTabla.innerHTML = '';

  productosTabla.forEach((producto) => {
    const fila = document.createElement('tr');

    const celdaTitulo = document.createElement('td');
    celdaTitulo.textContent = producto.title;

    const celdaCategoria = document.createElement('td');
    celdaCategoria.textContent = producto.category;

    const celdaValoracion = document.createElement('td');
    celdaValoracion.textContent = `${producto.rating} / 5`;

    const celdaStock = document.createElement('td');
    celdaStock.textContent = `${producto.stock} uds.`;

    const celdaPrecio = document.createElement('td');
    celdaPrecio.textContent = `${Number(producto.price).toFixed(2)} €`;

    fila.append(celdaTitulo, celdaCategoria, celdaValoracion, celdaStock, celdaPrecio);
    cuerpoTabla.appendChild(fila);
  });
}

function aplicarFiltros() {
  const textoBusqueda = inputBuscador.value.toLowerCase().trim();
  const categoriaElegida = selectCategoria.value;

  const resultado = listaProductos.filter((producto) => {
    const coincideTexto = producto.title.toLowerCase().includes(textoBusqueda);
    const coincideCategoria = categoriaElegida === 'todas' || producto.category === categoriaElegida;
    return coincideTexto && coincideCategoria;
  });

  renderizarTarjetas(resultado);
}

inputBuscador.addEventListener('input', aplicarFiltros);
selectCategoria.addEventListener('change', aplicarFiltros);

btnColapsar.addEventListener('click', () => {
  const estaOculto = panelTabla.classList.toggle('oculto');
  btnColapsar.textContent = estaOculto ? 'Mostrar Tabla' : 'Ocultar Tabla';
});

btnTema.addEventListener('click', () => {
  const esOscuro = document.body.classList.toggle('modo-oscuro');
  btnTema.textContent = esOscuro ? 'Modo Claro' : 'Modo Oscuro';
});

btnFuenteMas.addEventListener('click', () => {
  if (tamanoFuenteActual < 20) {
    tamanoFuenteActual += 1;
    document.documentElement.style.fontSize = `${tamanoFuenteActual}px`;
  }
});

btnFuenteMenos.addEventListener('click', () => {
  if (tamanoFuenteActual > 14) {
    tamanoFuenteActual -= 1;
    document.documentElement.style.fontSize = `${tamanoFuenteActual}px`;
  }
});

enlacesNav.forEach((enlace) => {
  enlace.addEventListener('click', () => {
    enlacesNav.forEach((item) => item.classList.remove('activo'));
    enlace.classList.add('activo');
  });
});

formularioProducto.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const nuevoProducto = {
    id: Date.now(),
    title: document.getElementById('campo-titulo').value.trim(),
    category: document.getElementById('campo-categoria').value,
    price: Number(document.getElementById('campo-precio').value),
    rating: 5.0,
    stock: 10,
    description: 'Artículo añadido manualmente desde el catálogo web.',
    thumbnail: './assets/logo.svg'
  };

  listaProductos.unshift(nuevoProducto);
  rellenarCategorias(listaProductos);
  aplicarFiltros();
  renderizarTabla(listaProductos.slice(0, 8));

  mensajeFormulario.textContent = `Producto "${nuevoProducto.title}" añadido al catálogo.`;
  formularioProducto.reset();
});

cargarProductosDesdeAPI();