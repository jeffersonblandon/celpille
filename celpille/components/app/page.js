export default function Home() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-black fixed-top">
        <div className="container">

          <a className="navbar-brand fw-bold" href="#">
            CELPILLE
          </a>

          <button
            className="navbar-toggler"
            data-bs-toggle="collapse"
            data-bs-target="#menu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div id="menu" className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">

              <li className="nav-item">
                <a className="nav-link" href="#inicio">
                  Inicio
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#servicios">
                  Servicios
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#nosotros">
                  Nosotros
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#contacto">
                  Contacto
                </a>
              </li>

            </ul>
          </div>

        </div>
      </nav>

      {/* HERO */}
      <section
        id="inicio"
        className="hero d-flex align-items-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.8),rgba(0,0,0,.8)),url('/images/fondo1.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6">

              <h1 className="display-2 fw-bold text-primary">
                CELPILLE
              </h1>

              <p className="lead">
                Reparación profesional de celulares,
                tablets y dispositivos electrónicos.
              </p>

              <a
                href="#contacto"
                className="btn btn-primary btn-lg me-3"
              >
                Solicitar diagnóstico
              </a>

              <a
                href="#servicios"
                className="btn btn-outline-light btn-lg"
              >
                Ver servicios
              </a>

            </div>

            <div className="col-lg-6 text-center">

              <img
                src="/images/logo.png"
                alt="logo"
                className="img-fluid"
                style={{ maxWidth: "350px" }}
              />

            </div>

          </div>

        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="py-5 bg-dark">

        <div className="container">

          <h2 className="text-center section-title mb-5">
            Nuestros Servicios
          </h2>

          <div className="row g-4">

            {[
              "Cambio de Pantalla",
              "Cambio de Batería",
              "Puerto de Carga",
              "Software",
              "Diagnóstico",
              "Recuperación de Datos",
            ].map((servicio, index) => (
              <div className="col-md-4" key={index}>
                <div className="card bg-black text-white border-primary h-100">
                  <div className="card-body text-center">
                    <i className="bi bi-tools display-3 text-primary"></i>
                    <h4 className="mt-3">{servicio}</h4>
                  </div>
                </div>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* NOSOTROS */}
      <section id="nosotros" className="py-5">

        <div className="container">

          <div className="row">

            <div className="col-md-6">

              <h2 className="section-title">
                Misión
              </h2>

              <p>
                Ofrecer soluciones tecnológicas
                rápidas, seguras y confiables,
                garantizando calidad en cada servicio.
              </p>

            </div>

            <div className="col-md-6">

              <h2 className="section-title">
                Visión
              </h2>

              <p>
                Ser la empresa líder en reparación
                tecnológica de Colombia,
                reconocida por innovación y excelencia.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ESTADÍSTICAS */}
      <section className="bg-primary py-5">

        <div className="container">

          <div className="row text-center">

            <div className="col-md-3">
              <h1>500+</h1>
              <p>Equipos Reparados</p>
            </div>

            <div className="col-md-3">
              <h1>98%</h1>
              <p>Clientes Felices</p>
            </div>

            <div className="col-md-3">
              <h1>24h</h1>
              <p>Tiempo Promedio</p>
            </div>

            <div className="col-md-3">
              <h1>100%</h1>
              <p>Garantía</p>
            </div>

          </div>

        </div>

      </section>

      {/* CONTACTO */}
      <section id="contacto" className="py-5">

        <div className="container">

          <h2 className="text-center section-title mb-5">
            Contáctanos
          </h2>

          <form className="mx-auto" style={{ maxWidth: "700px" }}>

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Nombre"
            />

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Correo"
            />

            <textarea
              className="form-control mb-3"
              rows="5"
              placeholder="Describe tu problema"
            ></textarea>

            <button className="btn btn-primary w-100">
              Enviar
            </button>

          </form>

        </div>

      </section>

      {/* FOOTER */}
 <footer className="bg-black text-center py-4">

  <h4>CELPILLE</h4>

  <p>
    Tecnología • Reparación • Confianza
  </p>

  <small>
    © 2026 Todos los derechos reservados
  </small>

</footer>

<a
  href="https://wa.me/573001234567"
  target="_blank"
  rel="noopener noreferrer"
  className="whatsapp-btn"
>
  <i className="bi bi-whatsapp"></i>
</a>
<a
  href="https://wa.me/573001234567"
  target="_blank"
  className="whatsapp-btn"
>
  <i className="bi bi-whatsapp"></i>
</a>
</>

);
}