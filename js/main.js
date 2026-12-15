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
  estadoApi.innerHTML = '<p>Cargando productos desde la API...</p>';
  contenedorProductos.innerHTML = '';

  try {
    const respuesta = await fetch('https://dummyjson.com/products?limit=24');

    if (!respuesta.ok) {
      throw new Error(`Error del servidor: ${respuesta.status}`);
    }

    const datos = await respuesta.json();
    listaProductos = datos.products;

    estadoApi.innerHTML = '';

    rellenarCategorias(listaProductos);
    aplicarFiltros();
    renderizarTabla(listaProductos.slice(0, 8));

  } catch (error) {
    contadorResultados.textContent = '0 productos mostrados';
    estadoApi.innerHTML = `
      <div class="mensaje-error">
        <span>No he podido conectar con la API (${error.message}).</span>
        <button type="button" id="btn-reintentar" class="btn-primario">Reintentar</button>
      </div>
    `;

    const btnReintentar = document.getElementById('btn-reintentar');
    btnReintentar.addEventListener('click', cargarProductosDesdeAPI);
  }
}

function rellenarCategorias(productos) {
  selectCategoria.innerHTML = '<option value="todas">Todas las categorías</option>';
  const categoriasUnicas = [...new Set(productos.map(item => item.category))];

  categoriasUnicas.forEach(categoria => {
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
    contenedorProductos.innerHTML = '<p>No he encontrado productos con ese filtro.</p>';
    return;
  }

  productosFiltrados.forEach(producto => {
    const tarjeta = document.createElement('article');
    tarjeta.className = 'tarjeta-producto';

    tarjeta.innerHTML = `
      <img src="${producto.thumbnail}" alt="Imagen de ${producto.title}" loading="lazy">
      <span class="etiqueta-categoria">${producto.category}</span>
      <h3>${producto.title}</h3>
      <p class="descripcion-corta">${producto.description.slice(0, 85)}...</p>
      <div class="pie-tarjeta">
        <span>⭐ ${producto.rating}</span>
        <span class="precio-producto">${producto.price} €</span>
      </div>
    `;

    contenedorProductos.appendChild(tarjeta);
  });
}

function renderizarTabla(productosTabla) {
  cuerpoTabla.innerHTML = '';

  productosTabla.forEach(producto => {
    const fila = document.createElement('tr');
    fila.innerHTML = `
      <td>${producto.title}</td>
      <td>${producto.category}</td>
      <td>${producto.rating} / 5</td>
      <td>${producto.stock} uds.</td>
      <td>${producto.price} €</td>
    `;
    cuerpoTabla.appendChild(fila);
  });
}

function aplicarFiltros() {
  const textoBusqueda = inputBuscador.value.toLowerCase().trim();
  const categoriaElegida = selectCategoria.value;

  const resultado = listaProductos.filter(producto => {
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
  btnColapsar.setAttribute('aria-expanded', String(!estaOculto));
  btnColapsar.textContent = estaOculto ? 'Mostrar Tabla' : 'Ocultar Tabla';
});

btnTema.addEventListener('click', () => {
  const esOscuro = document.body.classList.toggle('modo-oscuro');
  btnTema.setAttribute('aria-pressed', String(esOscuro));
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

enlacesNav.forEach(enlace => {
  enlace.addEventListener('click', () => {
    enlacesNav.forEach(item => item.classList.remove('activo'));
    enlace.classList.add('activo');
  });
});

const camposFormulario = formularioProducto.querySelectorAll('input, select');

camposFormulario.forEach(campo => {
  campo.addEventListener('blur', () => {
    campo.classList.add('tocado');
  });
});

formularioProducto.addEventListener('submit', (evento) => {
  evento.preventDefault();

  camposFormulario.forEach(campo => campo.classList.add('tocado'));

  if (!formularioProducto.checkValidity()) {
    mensajeFormulario.style.color = '#C62828';
    mensajeFormulario.textContent = 'Revisa los campos marcados en rojo antes de enviar.';
    return;
  }

  const nuevoProducto = {
    id: Date.now(),
    title: document.getElementById('campo-titulo').value.trim(),
    category: document.getElementById('campo-categoria').value,
    price: Number(document.getElementById('campo-precio').value).toFixed(2),
    rating: 5.0,
    stock: 10,
    description: 'Producto que he añadido desde el formulario de la web.',
    thumbnail: './assets/logo.svg'
  };

  listaProductos.unshift(nuevoProducto);
  rellenarCategorias(listaProductos);
  aplicarFiltros();
  renderizarTabla(listaProductos.slice(0, 8));

  mensajeFormulario.style.color = '#2E7D32';
  mensajeFormulario.textContent = `He añadido "${nuevoProducto.title}" correctamente a la lista.`;

  formularioProducto.reset();
  camposFormulario.forEach(campo => campo.classList.remove('tocado'));
});

cargarProductosDesdeAPI();