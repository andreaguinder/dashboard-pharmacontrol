# 🧪 PharmaControl — Módulo de Operaciones e Inventario Clínico

**PharmaControl** es un dashboard web moderno, responsivo y de alto rendimiento diseñado para la gestión operativa, control de stock y auditoría de inventario en farmacias y centros clínicos. El proyecto fue desarrollado poniendo el foco en la manipulación precisa de datos en tiempo real, una arquitectura desacoplada mediante Custom Hooks, y una interfaz de usuario avanzada adaptada a flujos de trabajo intensivos tanto en escritorio como en dispositivos móviles.

🚀 **Despliegue en vivo:** [Ver proyecto en Vercel](https://dashboard-pharmacontrol.vercel.app/)

---

## 🛠️ Tecnologías Utilizadas

El proyecto fue construido utilizando un stack moderno de desarrollo frontend para garantizar rendimiento, tipado seguro y una gestión de estado predecible:

* **React 18** — Librería base para la construcción de la interfaz basada en componentes funcionales.
* **TypeScript** — Tipado estático fuerte para prevenir errores en tiempo de desarrollo, modelar entidades clínicas complejas (Productos, Estadísticas, Categorías) y asegurar contratos de datos limpios.
* **Vite** — Herramienta de empaquetado y entorno de desarrollo ultra rápido.
* **Tailwind CSS** — Framework de diseño utilitario para construir una interfaz limpia, responsiva y con soporte nativo para modos oscuro/claro (Dark/Light Mode) mediante variables dinámicas.
* **Lucide React** — Set de iconografía vectorial, minimalista y responsivo adaptado a interfaces de control y analítica de datos.
* **Recharts** — Librería de gráficos composicionables basada en componentes de React, utilizada para la visualización de analíticas y tendencias operativas.

---

## 🔌 Origen de los Datos

La aplicación utiliza una estrategia de persistencia y simulación de datos en memoria para garantizar un entorno de pruebas robusto:

* **Mock Data Estructurado:** A través de un set de datos detallado (`productsMock.ts`), el sistema modela un inventario inicial variado e intercalado con 12 productos reales distribuidos en 4 categorías estratégicas (*Medicamentos, Dermocosmética, Higiene y Cuidado, Bienestar y Suplementos*).
* **Cálculo de Estados:** El sistema procesa dinámicamente indicadores de negocio clave. Por ejemplo, evalúa de forma automática si un fármaco está "Vencido" contrastando su fecha de caducidad en formato de cadena con la fecha actual del cliente, o si requiere alerta de "Stock Bajo" comparando las existencias actuales contra el umbral mínimo parametrizado individualmente.

---

## 📐 Arquitectura y Modularización

El proyecto sigue una estructura arquitectónica estricta orientada a la separación de responsabilidades, aislando por completo la lógica de negocio de la capa de presentación visual:

```text
src/
├── components/          # Componentes modulares y reutilizables de la interfaz
│   ├── common/          # Componentes globales transversales (ConfirmationModal, ThemeToggle)
│   └── features/        # Bloques operativos mayores del dashboard
│       ├── AddProduct/  # Formulario controlado de inserción con tipado estricto
│       ├── Dashboard/   # Panel superior de tarjetas de métricas consolidadas
│       ├── Inventory/   # Tabla CRUD principal con edición en línea e interfaces adaptativas
│       └── Sales/       # Módulo estadístico y gráfico de tendencias con Recharts
├── data/                # Datos semilla para la inicialización del sistema (productsMock.ts, salesMock.ts)
├── hooks/               # Capa del Cerebro Operativo (Lógica de Negocio)
│   └── usePharmacy.ts   # Custom Hook centralizador del estado, mutaciones y cálculos del inventario
├── types/               # Definición de Interfaces, uniones y tipos estrictos de TypeScript (pharmacy.ts)
├── App.tsx              # Orquestador visual del Layout y punto de consumo del Custom Hook
├── index.css            # Configuración base de Tailwind, tipografías y tokens de diseño
└── main.tsx             # Punto de entrada de la aplicación en el DOM
```

## ⚡ Gracias por leer

## ¿Te gustaría colaborar o tenés un desafío laboral?

¡Me encantaría conectar con vos! Estoy abierta a nuevas oportunidades, proyectos desafiantes o simplemente charlar sobre tecnología.

* **Email:** [andreabelen.guinder@gmail.com](mailto:andreabelen.guinder@gmail.com)
* **LinkedIn:** [https://www.linkedin.com/in/andrea-guinder/](https://www.linkedin.com/in/andrea-guinder/)
* **Portfolio:** [https://andreaguinder.com/](https://andreaguinder.com/)