import React, { useState, useEffect } from 'react';

const categoriasTrabajos = [
  {
    id: 'casas',
    titulo: 'Pintura de Casas y Obras',
    descripcion: 'Terminaciones exteriores e interiores en proyectos residenciales.',
    portada: '/casa.png',
    fotos: [
      {
        src: '/casa.png',
        subtitulo: 'Pintura integral de fachada residencial con revestimiento texturado.',
      },
      {
        src: '/Casa1.jpg',
        subtitulo: 'Hidrolavado y preparación profunda de muros exteriores antes de pintar.',
      },
      {
        src: '/Casa2.jpeg',
        subtitulo: 'Recortes precisos en molduras y detalles arquitectónicos de frente.',
      },
      {
        src: '/Casa3.jpg',
        subtitulo: 'Terminación prolija en aberturas, rejas y marcos exteriores.',
      },
      {
        src: '/Casa4.jpeg',
        subtitulo: 'Fachada terminada y limpieza completa de veredas y espacios exteriores.',
      },
    ],
  },
  {
    id: 'interiores',
    titulo: 'Renovación de Interiores',
    descripcion: 'Prolijidad absoluta y cuidado de los espacios en cada ambiente.',
    portada: '/Interior1.png',
    fotos: [
      {
        src: '/Interior1.png',
        subtitulo: 'Renovación completa de ambientes interiores con terminación impecable.',
      },
      {
        src: '/Interior2.png',
        subtitulo: 'Aplicación con rodillo en nichos, estantes y paredes con terminación uniforme.',
      },
      {
        src: '/Interior3.png',
        subtitulo: 'Terminaciones detalladas junto a aberturas y ventanales interiores.',
      },
      {
        src: '/Interior4.png',
        subtitulo: 'Trabajo en equipo y organización en ambientes amplios y luminosos.',
      },
      {
        src: '/Interior5.png',
        subtitulo: 'Aplicación de pintura gris en paredes y cielorrasos con cobertura pareja.',
      },
    ],
  },
 {
    id: 'impermeabilizacion',
    titulo: 'Impermeabilización',
    descripcion: 'Protección y sellado profesional de techos, muros y medianeras.',
    portada: '/Foto1-Imperm.jpg',
    fotos: [
      {
        src: '/Foto1-Imperm.jpg',
        subtitulo: 'Impermeabilización exterior en fachada y muros.',
      },
      {
        src: '/Foto2-Imperm.jpg',
        subtitulo: 'Sellado y tratamiento en bordes y babetas de terraza.',
      },
      {
        src: '/Foto3-Imperm.jpg',
        subtitulo: 'Aplicación a pincel en sectores de recorte y mampostería.',
      },
      {
        src: '/Foto4-Imperm.jpg',
        subtitulo: 'Impermeabilización de superficie y cubierta en altura.',
      },
      {
        src: '/Foto5-Imperm.jpg',
        subtitulo: 'Terminación en revestimiento de piedra y aberturas.',
      },
    ],
  },
  {
    id: 'tejas',
    titulo: 'Limpieza y Mantenimiento de Tejas y Maderas',
    descripcion: 'Recuperación de cubiertas, tejas, aberturas y superficies de madera.',
    portada: '/limpiezatejas.png',
    fotos: [
      {
  src: '/limpiezatejas.png',
  subtitulo: 'Limpieza y tratamiento de tejas y superficies.',
},
{
  src: '/Foto2-Madera.webp',
  subtitulo: 'Lijado mecánico con lijadora orbital sobre madera.',
},
{
  src: '/Foto3-Madera.jpg',
  subtitulo: 'Hidrolavado a presión en cubierta de tejas.',
},
{
  src: '/Foto4-Madera.jpg',
  subtitulo: 'Lijado manual y preparación de celosías y aberturas.',
},
{
  src: '/Foto5-Madera.jpg',
  subtitulo: 'Terminación final en puerta doble de madera.',
},
    ],
  },
];


{
    id: 'piletas',
    titulo: 'Pintura de Piletas',
    descripcion: 'Preparación de superficie y recubrimiento especializado para piscinas.',
    portada: '/Pileta1.jpg',
    fotos: [
      {
        src: '/Pileta1.jpg',
        subtitulo: 'Pintura integral de piscina con terminación azul uniforme y bordes prolijos.',
      },
      {
        src: '/Pileta2.jpg',
        subtitulo: 'Piscina renovada con pintura de alta resistencia al agua y el sol.',
      },
      {
        src: '/Pileta3.jpg',
        subtitulo: 'Acabado parejo en paredes, piso y escalera revestida.',
      },
      {
        src: '/Pileta4.jpg',
        subtitulo: 'Renovación completa de pileta de fibra / material con recubrimiento específico.',
      },
      {
        src: '/Pileta5.jpg',
        subtitulo: 'Terminación final en piscina bajo pérgola con excelente cobertura.',
      },
    ],
  },

export default function Trabajos() {
  const [categoriaActiva, setCategoriaActiva] = useState(null);
  const [indiceFoto, setIndiceFoto] = useState(0);

  const abrirGaleria = (categoria) => {
    setCategoriaActiva(categoria);
    setIndiceFoto(0);
  };

  const cerrarGaleria = () => {
    setCategoriaActiva(null);
    setIndiceFoto(0);
  };

  const fotoAnterior = (e) => {
    e.stopPropagation();
    if (!categoriaActiva) return;
    setIndiceFoto((prev) =>
      prev === 0 ? categoriaActiva.fotos.length - 1 : prev - 1
    );
  };

  const fotoSiguiente = (e) => {
    e.stopPropagation();
    if (!categoriaActiva) return;
    setIndiceFoto((prev) =>
      prev === categoriaActiva.fotos.length - 1 ? 0 : prev + 1
    );
  };

  // Navegación con teclado (flechas izquierda/derecha y Escape)
  useEffect(() => {
    if (!categoriaActiva) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') cerrarGaleria();
      if (e.key === 'ArrowLeft') {
        setIndiceFoto((prev) =>
          prev === 0 ? categoriaActiva.fotos.length - 1 : prev - 1
        );
      }
      if (e.key === 'ArrowRight') {
        setIndiceFoto((prev) =>
          prev === categoriaActiva.fotos.length - 1 ? 0 : prev + 1
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [categoriaActiva]);

  return (
    <section id="trabajos" className="gallery-section">
      <div className="section-header" style={{ marginBottom: '3rem' }}>
        <span className="section-tag">Galería</span>
        <h2>Trabajos Realizados</h2>
        <p>Tocá cada categoría para recorrer fotos reales de nuestras obras y acabados.</p>
      </div>

      <div className="gallery-grid">
        {categoriasTrabajos.map((cat) => (
          <div
            key={cat.id}
            className="gallery-card work-category-card"
            onClick={() => abrirGaleria(cat)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && abrirGaleria(cat)}
          >
            <div className="gallery-image-container work-image-wrapper">
              <img src={cat.portada} alt={cat.titulo} className="gallery-img" />
              <span className="work-photo-badge">
                📷 {cat.fotos.length} {cat.fotos.length === 1 ? 'foto' : 'fotos'}
              </span>
            </div>
            <div className="gallery-info">
              <h3>{cat.titulo}</h3>
              <p>{cat.descripcion}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox con flechas de navegación */}
      {categoriaActiva && (
        <div className="team-lightbox" onClick={cerrarGaleria}>
          <div
            className="team-lightbox-content work-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="team-lightbox-close"
              onClick={cerrarGaleria}
              aria-label="Cerrar galería"
            >
              ✕
            </button>

            <div className="work-slider-stage">
              {categoriaActiva.fotos.length > 1 && (
                <button
                  type="button"
                  className="work-nav-arrow work-nav-prev"
                  onClick={fotoAnterior}
                  aria-label="Foto anterior"
                >
                  ‹
                </button>
              )}

              <img
                src={categoriaActiva.fotos[indiceFoto].src}
                alt={categoriaActiva.titulo}
              />

              {categoriaActiva.fotos.length > 1 && (
                <button
                  type="button"
                  className="work-nav-arrow work-nav-next"
                  onClick={fotoSiguiente}
                  aria-label="Foto siguiente"
                >
                  ›
                </button>
              )}
            </div>

            <div className="team-lightbox-caption work-lightbox-footer">
              <div>
                <h3>{categoriaActiva.titulo}</h3>
                <p>{categoriaActiva.fotos[indiceFoto].subtitulo}</p>
              </div>
              <span className="work-counter">
                {indiceFoto + 1} / {categoriaActiva.fotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}