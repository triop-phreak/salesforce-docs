---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06daa3e7f615a6581c8ae9a3b0d47f65e57efde937330b3731bcc5056c48c5bb
title: Archivo JSON
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/examples_json.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/examples_json.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 43712a122d2504b53a24a87bc08d12bc149a8404c9fbdfa2f71ac59f8563b6a8
description: Connect Tableau to a local JSON file, select schema levels, and set up the data source.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Archivo JSON

En este artículo se describe cómo conectar Tableau a un archivo JSON local y cómo configurar la fuente de datos.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Archivo de JSON. A continuación, siga estos pasos:
    
    1. Seleccione el archivo al que quiere conectarse y seleccione Abrir.
    2. En el cuadro de diálogo Seleccionar nivel de esquema, seleccione los niveles de esquema que quiera visualizar y analizar en Tableau y, luego, seleccione Aceptar. Para obtener más información, consulte [Seleccionar niveles de esquema](#select-schema-level).
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. Seleccione la pestaña de la hoja para iniciar el análisis.

### Ejemplo de fuente de datos de un archivo JSON

A continuación se muestra un ejemplo de un archivo JSON que funciona como fuente de datos, donde se usa Tableau Desktop en un equipo Windows:

![Ejemplo de un archivo JSON como una fuente de datos.](/tableau/current/es-es/public/desktop/es-es/Img/example_json.png)

## Seleccionar niveles de esquema

Cuando conecta Tableau a un archivo JSON, Tableau analiza los datos de las primeras 10 000 filas del archivo JSON y deduce el esquema a partir de ese proceso. Tableau aplana los datos usando este esquema deducido. Los niveles de esquema del archivo JSON aparecen en el cuadro de diálogo Seleccionar nivel de esquema. En Tableau Desktop, si su archivo JSON tiene más de 10 000 filas, puede usar la opción "Analizar todo el documento" para crear un esquema.

**Nota:** La opción "Analizar todo el documento" se muestra solo para archivos JSON con más de 10 000 filas. Esta opción no está disponible en la versión web.

Los niveles de esquema que seleccione en este cuadro de diálogo determinan qué dimensiones y medidas estarán disponibles para que pueda verlos y analizarlos en Tableau. También determinan qué datos se publican.

**Nota:** Cuando publica un libro de trabajo en la web, las actualizaciones de esquema no estarán disponibles para la versión web de la visualización y pueden causar errores si la visualización se actualiza posteriormente.

Si selecciona un nivel de esquema secundario, también se selecciona el nivel principal.

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td>Por ejemplo, aquí puede ver un fragmento de un archivo JSON:</td><td>El archivo JSON&nbsp;genera estos niveles de esquema:</td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/json-snippet.png" alt="Fragmento de código JSON que muestra un cuestionario con preguntas sobre deportes y matemáticas."></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/json-select-schema-level.png" alt="Cuadro de diálogo Seleccionar niveles de esquema con diez niveles de esquema seleccionados."></td></tr></tbody></table>

### Detectar campos nuevos

En ocasiones, existen más campos en las filas que no se analizaron para crear el esquema deducido. Si observa que un campo que necesita no aparece en Esquema, puede realizar una de estas acciones:

- Analizar el documento JSON completo. El análisis puede tardar bastante en llevarse a cabo.
- Seleccionar niveles de esquema del esquema que se muestra y después seleccionar Aceptar. Tableau lee todo el documento y, si se detectan más campos, se mostrarán en el cuadro de diálogo Seleccionar nivel de esquema.

Siempre que Tableau detecta que hay campos nuevos disponibles (por ejemplo, durante una actualización de extractos o cuando Tableau crea un extracto después de seleccionar los niveles de esquema), aparecerá un icono informativo junto al nombre del archivo o una notificación en el cuadro de diálogo Seleccionar nivel de esquema que indicarán que se han encontrado campos nuevos.

## Cambiar los niveles de esquema

Puede cambiar los niveles de esquema que haya seleccionado yendo a la página de la fuente de datos y seleccionando Datos > \[nombre de archivo JSON\] > Seleccionar nivel de esquema. También puede situar el cursor del ratón por encima del nombre del archivo en el lienzo y seleccionar el menú desplegable > Seleccionar nivel de esquema.

## Unir archivos JSON

Puede unir datos JSON. Para unir un archivo JSON, este debe tener una extensión .json, .txt o .log. Para obtener más información sobre las uniones, consulte [Unir los datos](https://help.tableau.com/current/public/desktop/es-es/union.htm).

Al unir archivos JSON, el esquema se deduce de las primeras 10 000 filas de cada archivo de la unión.

Puede cambiar los niveles de esquema después de unir los archivos. Para obtener más información, consulte [Cambiar los niveles de esquema](#Change).

## Cómo se organizan las carpetas de dimensiones para los archivos JSON jerárquicos

Una vez seleccionada la pestaña de la hoja, en el apartado Dimensiones del panel Datos se muestran los niveles de esquema seleccionados del archivo JSON. Cada carpeta se corresponde con el nivel de esquema que haya seleccionado, y los atributos asociados con ese nivel de esquema se enumeran como elementos secundarios de la carpeta correspondiente.

Por ejemplo, en la siguiente imagen, Dirección es una dimensión de la carpeta Empresas en el nivel de esquema. Categorías también es un nivel de esquema, pero al tratarse de una lista de valores (y no de una jerarquía de datos), no necesita su propia carpeta, sino que se agrupa en una carpeta principal. Tenga en cuenta que los niveles de esquema del cuadro de diálogo Seleccionar nivel de esquema no se asignan directamente a la estructura de carpetas del panel Datos. Las carpetas del panel Datos se agrupan por objeto para que pueda acceder fácilmente a los campos y disponer de contexto sobre la procedencia de los campos.

![Panel Datos con una lista de carpetas y la carpeta Empresas expandida para mostrar las dimensiones de esa carpeta.](/tableau/current/es-es/public/desktop/es-es/Img/json_folder_ex_155x330.png)

Para cada documento se genera un índice único que se almacena en la representación aplanada de los datos. También se genera un índice para cada nivel del esquema.

Por ejemplo, en la imagen superior, además de para la entrada Índice de documento (generado), también se han generado índices para todos los niveles de esquema Atributo y Horas.

## Por qué se calculan medidas en los archivos JSON jerárquicos

Cuando se aplana un archivo JSON jerárquico, es posible que se dupliquen los datos. Para mantener la consistencia de las medidas con los niveles de esquema, Tableau crea cálculos de nivel de detalle (LOD) para representar con precisión los datos en el nivel de esquema. Las medidas originales se encuentran en la carpeta Medidas de fuente y, aunque puede usarlas, le recomendamos que utilice las medidas calculadas.

En el panel Datos, las medidas calculadas se etiquetan como Número de <nombre de medida> por <nombre principal>.

![Una lista de medidas en la carpeta de medidas de origen.](/tableau/current/es-es/public/desktop/es-es/Img/json_measures_ex_211x192.png)

Para ver el cálculo LOD de un indicador, siga estos pasos:

1. Seleccione la medida.
2. Seleccione la flecha desplegable y, después, seleccione Editar.

En el siguiente ejemplo se muestra el cálculo LOD para Ingresos por documento. La fórmula selecciona el volumen máximo de ingresos de cada valor de índice de documento.

![Cuadro de diálogo de cálculo de nivel de detalle con fórmula de ingresos por documento.](/tableau/current/es-es/public/desktop/es-es/Img/json-lod-calc.png)

Al usar cálculos LOD puede seleccionar varios niveles de esquema y confiar en que no se cuentan varias veces los indicadores.

## Consejos para trabajar con datos JSON

Estos consejos le ayudarán a trabajar con datos JSON en Tableau.

- No supere el límite de 10 x 10 matrices anidadas.
    
    Un número elevado de matrices anidadas crea muchas filas. Por ejemplo, 10x10 matrices anidadas generan 10 000 millones de filas. Cuando se supera el número de filas que Tableau puede cargar, se muestra un error. En este caso, utilice el cuadro de diálogo Seleccionar nivel de esquema para reducir el número de niveles de esquema seleccionados.
- Una fuente de datos que contenga más de 100 niveles de objetos JSON puede requerir un tiempo de carga prolongado.
    
    Un alto número de niveles crea muchas columnas, lo que puede requerir un tiempo de procesamiento prolongado. Como ejemplo, con 100 niveles pueden ser necesarios más de dos minutos para cargar los datos. Se recomienda reducir el número de niveles de esquema a solo los niveles que necesita para el análisis.
- Un objeto JSON no puede superar los 128 MB.
    
    Si una matriz de nivel superior de un objeto supera los 128 MB, deberá convertirla a un archivo en el que se defina un objeto JSON por línea.
- No se admite la opción de pivote.

## Acerca de los archivos .ttde y .hyper

Cuando navegue por el directorio de su equipo, verá que hay archivos .ttde o .hyper. Al crear una fuente de datos de Tableau que se conecta a sus datos, Tableau crea un archivo .ttde o .hyper. Este archivo, también denominado "extracción de respaldo", se utiliza para mejorar la velocidad a la que se carga la fuente de datos en Tableau Desktop. Aunque las extracciones de respaldo contienen datos subyacentes y otros datos similares al extracto estándar de Tableau, se guardan con otro formato y no se pueden utilizar para recuperar los datos.

**Nota**: Los archivos .tde ya no son compatibles con las versiones de Tableau posteriores a la 2024.2. Todas las extracciones están ahora en formato .hyper.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/public/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/public/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.