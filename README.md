# OptiFan IC 411 - Consola de Confiabilidad y Dimensionamiento de Ventiladores

**OptiFan IC 411** es una consola de software web premium diseñada para ingenieros de fiabilidad rotativa y manufactura aditiva. La plataforma automatiza el dimensionamiento paramétrico, modelado termodinámico y la especificación de fabricación en impresión 3D de ventiladores mecánicos centrífugos para motores asincrónicos trifásicos de baja tensión (método de refrigeración estándar **IC 411**).

La herramienta responde estrictamente a la normativa internacional **IEC 60034-6 / IEC 60072-1 / NEMA MG-1** y es compatible con las principales marcas del mercado, incluyendo **Altium, WEG, Siemens, ABB, Leroy-Somer, y US Motors**.

---

## 📐 Fundamento Físico e Ingeniería Rotativa

El ventilador del motor rotativo asincrónico es el principal disipador de las pérdidas térmicas generadas en el estator (efecto Joule $P_{cu1}$ y pérdidas en el hierro $P_{fe}$). En el método de refrigeración **IC 411** (refrigeración externa, autoventilada), el ventilador está acoplado mecánicamente al eje principal.

### 1. Velocidad de Rotación y Caudal
La velocidad nominal de rotación del rotor ($n$) está determinada por la frecuencia de la red ($f = 50\text{ Hz}$ nominal), el deslizamiento asincrónico ($s \approx 3\%$) y el número de polos ($P$):

$$n = \frac{120 \cdot f}{P} \cdot (1 - s)$$

- **3000 RPM (2 Polos)**: Alta velocidad tangencial. Diseñado con **$N = 6$ álabes** cortos para mitigar el ruido por efecto de sirena acústica limitando las pérdidas aerodinámicas por fricción según **IEC 60034-9**.
- **1500 RPM (4 Polos)**: Configuración estándar con **$N = 8$ álabes** equilibrados.
- **1000 RPM (6 Polos)**: Baja velocidad lineal. Requiere una corona ensanchada y alta cantidad de **$N = 12$ álabes** para compensar la menor velocidad tangencial y generar la presión estática requerida para forzar el aire a lo largo de las aletas de la carcasa.

### 2. Velocidad de Punta del Álabe ($v_t$) y Cargas Centrífugas
La velocidad lineal en la punta exterior del ventilador es crítica para evaluar la integridad mecánica estructural de la pieza impresa en 3D:

$$v_t = \frac{\pi \cdot D_{ext} \cdot n}{60 \cdot 1000} \text{ [m/s]}$$

Las fuerzas centrífugas tangenciales escalan cuadráticamente con $v_t$. 
- Si $v_t \ge 30\text{ m/s}$ se requiere obligatoriamente termoplásticos compuestos como **ASA reforzado con Fibra de Carbono (ASA-CF)** para prevenir la flexión elástica destructiva de los álabes en carga continua.

### 3. Modelo Térmico Arrhenius (Degradación de Bobinado)
Una refrigeración deficiente incrementa la temperatura en el devanado estatórico. Según la ecuación cinética de Arrhenius, la velocidad de degradación dieléctrica del aislante de los conductores (Clase F o H) es exponencial. Empíricamente, **por cada $10^\circ\text{C}$ de sobretemperatura nominal, la vida útil restante del motor se reduce a la mitad**:

$$\text{Vida Útil Remanente} = 2^{-\left(\frac{\Delta T}{10}\right)}$$

---

## 🛠️ Especificación de Manufactura en Impresión 3D

La consola cuenta con un **Asesor de Manufactura** integrado y un **Plano Interactivo** que permite alternar a la vista de materiales, donde se detallan las directrices de impresión 3D:

- **Ejes de Precisión**: Tolerancia de acoplamiento universal normalizada **j6** (carcasas ≤ 200, diámetros ≤ 50 mm) y **m6** (carcasas > 200, diámetros > 50 mm) según **IEC 60072-1**. Ajuste exacto para chavetero estándar.
- **Geometría de Álabes**: Perfil curvo cónico aerodinámico estilizado (tipo turbina Francis con álabes rectos en corte transversal) dibujado con curvas de Bézier cuadráticas para una reproducción física realista.
- **Configuración de Slicing recomendada**:
  - **Patrón de Relleno**: Giroide 3D (Gyroid) tridimensional para repartir los esfuerzos isotrópicamente.
  - **Densidad de Infill**: $\ge 50\%$ para PETG y $\ge 70\%$ para ASA-CF.
  - **Perímetros**: Mínimo 6 perímetros sólidos de pared en la maza central para tolerar la compresión y torsión del apriete del eje.
  - **Orientación**: Impresión plana sobre la plataforma caliente para evitar esfuerzos de cortadura entre capas bajo giro.

---

## 🚀 Guía de Uso Local de la Consola

Al ser una aplicación web de una sola página desarrollada 100% en tecnologías nativas estandarizadas (HTML5, CSS3, Javascript Puro), la ejecución es instantánea y portátil:

1. **Abrir el sistema**: Haz doble click sobre el archivo [index.html](file:///c:/Users/AE03277/OneDrive%20-%20YPF/Documents/10.%20Aplicaciones/Apps%20Gemini%20plus%20Antigravity/Especificaci%C3%B3n%20ventilador%20de%20motor/index.html) para ejecutarlo en cualquier navegador web moderno.
2. **Dimensionamiento**:
   - Selecciona el tamaño de la **Carcasa IEC** en el primer menú desplegable (del 63 al 315).
   - Selecciona la **Velocidad Nominal** requerida (3000, 1500 o 1000 RPM).
   - El plano SVG CAD se redibujará con las cotas exactas, el número de álabes correspondiente y el cajetín de firmas dinámico de YPF.
3. **Alternancia de Especificaciones**: Presiona el botón `[Ver Especificación de Material]` en la parte superior del plano para ver las llamadas CAD y parámetros térmicos de impresión directamente superpuestos sobre el dibujo técnico. Presiona `[Ver Cotas Técnicas]` para regresar a la vista de cotas métricas.
4. **Simulación de Fiabilidad**: Desplaza el control deslizante de sobretemperatura en el panel derecho para simular en tiempo real la curva de degradación de Arrhenius y leer las advertencias de criticidad.
5. **Exportaciones**:
   - Presiona `[SVG]` en el plano para exportar el vector CAD listo para importar en software como SolidWorks o AutoCAD.
   - Presiona `[JSON]` o `[CSV]` en la tabla inferior para exportar la matriz de inspección de ingeniería en formato de hoja de cálculo.
   - Presiona `[Imprimir Reporte]` para abrir la ventana de impresión física de tu sistema, la cual está pre-estilizada en blanco y negro de alto contraste como una ficha formal técnica de YPF S.A.
