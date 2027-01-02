---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 55eb8c1686027032c84fdfc6710e389cf6b2b5c4e7a2eb6c65d6b9ab35bda5b9
title: Crear un histograma
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/buildexamples_histogram.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/buildexamples_histogram.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d08aaeabf35df656318011148f83ad194ca884ccc945f1610150bcfeb861a89f
description: Build a histogram to display the distribution of a continuous measure grouped into bins.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear un histograma

Un histograma es un gráfico que muestra la forma de una distribución. Un histograma parece un gráfico de barras, pero agrupa los valores de una medida continua en rangos o agrupaciones.

Los bloques de diseño básicos para un histograma son los siguientes:

- **Tipo de marca**: Automático
- **Estante Filas**: Medida continua (se agrega por Conteo o Conteo definido)
- **Estante Columnas**: Agrupación (continua o discreta). _**Nota:** Esta agrupación debe crearse a partir de una medida continua del estante de filas. Para obtener más información acerca de cómo crear una agrupación a partir de una medida continua, consulte [Crear agrupaciones a partir de una medida continua](https://help.tableau.com/current/public/desktop/es-es/calculations_bins.htm)._

En Tableau puede crear un histograma usando Mostrarme.

1. Conéctese a la fuente de datos **Muestra - Supertienda** (si es necesario, puede descargarla desde la [página de datos de muestra de Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arrastre Cantidad a Columnas.
3. Haga clic en Mostrarme en la barra de herramientas y luego seleccione el tipo de gráfico de histograma. El tipo de gráfico de histograma solo está disponible en Mostrarme cuando la vista contiene solo una medida y no tiene dimensiones.
    
    ![Menú Mostrarme con un histograma seleccionado.](/tableau/current/es-es/public/desktop/es-es/Img/histogram1.png)
    
    Cuando se hace clic en el icono de histograma en Mostrarme, ocurren tres cosas:
    
    - La vista cambia para mostrar barras verticales con un eje X continuo (1 – 14) y un eje Y continuo (0 – 5000).
    - La medida Cantidad que colocó en el estante Columnas, que se había añadido como SUM, se sustituye por una dimensión continua Cantidad (agrupación). (El color verde en el estante Columnas indica que el campo es continuo).
    - La medida Cantidad se mueve al estante Filas y la agregación cambia de SUM a CNT (conteo).
    
    ![Un histograma que muestra la distribución de cantidad.](/tableau/current/es-es/public/desktop/es-es/Img/histogram3_10.0.png)

La medida Cantidad captura el número de elementos que hay en un pedido concreto. El histograma muestra que unos 4.800 pedidos contenían dos elementos (la segunda barra), unos 2.400 contenían cuatro elementos (la tercera barra), etc. El tamaño del contenedor es 1,77, por lo que las barras no se alinean con las marcas de graduación del eje. (Para ver o cambiar el tamaño de la agrupación, vaya al panel Datos, haga clic con el botón derecho en la agrupación y seleccione Editar...)

![El cuadro de diálogo Editar contenedores que muestra el tamaño del contenedor](/tableau/current/es-es/public/desktop/es-es/Img/histogram_binsize.png)

Avancemos un paso más en esta vista y añadamos Segmento a Color para ver si podemos detectar alguna relación entre el segmento del cliente (consumidor, corporativo u oficina doméstica) y la cantidad de artículos por pedido.

1. Arrastre Segmento a Color.
    
    ![Un histograma apilado que muestra la distribución de cantidad por segmento.](/tableau/current/es-es/public/desktop/es-es/Img/histogram4_10.0.png)
    
    Los colores no muestran una tendencia clara. Vamos a mostrar el porcentaje de cada barra que pertenece a cada segmento.
2. Mantenga presionada la tecla Ctrl y arrastre el campo CNT(Cantidad) del estante Filas al estante Etiqueta.
    
    Mantenga pulsada la tecla Ctrl para copiar el campo en una posición nueva sin borrarlo de la posición original.
3. Haga clic con el botón derecho (Control clic en un Mac) en el campo CNT(cantidad) en la tarjeta Marcas y seleccione Cálculo de tablas rápido > Porcentaje del total.
    
    Ahora, cada sección coloreada de cada barra muestra su porcentaje con respecto a la cantidad total:
    
    ![Un histograma apilado que muestra el recuento de cantidad por segmento y contenedor.](/tableau/current/es-es/public/desktop/es-es/Img/histogram6_10.0.png)
    
    Pero deseamos que el porcentaje se muestre en términos de barras.
4. Vuelva a hacer clic con el botón derecho en el campo CNT(cantidad) en la tarjeta Marcas y seleccione Editar cálculo de tablas.
5. En el cuadro de diálogo Cálculo de tablas, cambie el valor del campo Calcular usando a Celda.
    
    ![Una ventana de cálculo de tabla que demuestra el proceso de cálculo del porcentaje de la cantidad total contada.](/tableau/current/es-es/public/desktop/es-es/Img/histogram7_10.0.png)

Ahora tenemos la vista que queríamos:

![Un histograma apilado que muestra el recuento de cantidades por segmento.](/tableau/current/es-es/public/desktop/es-es/Img/histogram8_10.0.png)

Todavía no hay pruebas de que los porcentajes por segmento de cliente muestren alguna tendencia a medida que el número de elementos de un pedido aumenta.