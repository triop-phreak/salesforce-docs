---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a925295eeb90ef162136347943c77e2ba5868784df3b0185c136ed29ab9b374
title: Optimizar el rendimiento del flujo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/prep/prep_optimize_performance.md
canonical_url: https://help.tableau.com/current/prep/es-es/prep_optimize_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e5df0871b6d8d4538cd950af5711e145223e38b8600652fa52ba262450b7baf6
description: Add, refresh, replace, and union data in the input step of a Tableau Prep flow.
products:
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Optimizar el rendimiento del flujo

Para obtener el mejor rendimiento de Tableau Prep Builder y Tableau Prep Conductor, puede optimizar cómo se envían las consultas a sus fuentes de datos subyacentes y estructurar sus flujos para minimizar el procesamiento innecesario de datos.

## Usar la configuración de rendimiento para la optimización de consultas

_Compatible con Tableau Prep Builder y Tableau Server versión 2026.3 y posteriores_

Tableau Prep incluye opciones de configuración de optimización de consultas y compaginación diseñadas para maximizar la cantidad de datos enviados a la base de datos al procesar un flujo, lo que mantiene el procesamiento dentro de los conectores de datos nativos y reduce la cantidad de datos transferidos localmente al motor Hyper.

Para configurar los ajustes de rendimiento de su flujo:

1. En Tableau Prep Builder, abra el flujo que desea optimizar.
2. En la barra de herramientas, haga clic en Ayuda > Configuración y rendimiento > Configuración de rendimiento.
3. En el cuadro de diálogo Configuración de rendimiento, seleccione entre las siguientes opciones:
    
    - Activar todas las funcionalidades de optimización (recomendado): Habilitado de forma predeterminada.Esta opción aplica automáticamente todos los valores recomendados.
    - Personalizar las funcionalidades de optimización: Seleccione esta opción para ajustar manualmente los comportamientos de optimización individuales:
        
        - Permitir federar tablas dentro de la misma conexión de base de datos: Controla la reutilización de la conexión.Cuando está habilitada, Tableau Prep intenta enviar a la base de datos consultas que hacen referencia a varias tablas de la misma conexión de base de datos.Enviar la consulta a la base de datos evita materializar las tablas en Hyper.
        - No forzar la intercalación binaria al unir campos de cadena que tengan ambos intercalaciones binarias: Evita que Tableau Prep convierta innecesariamente las cláusulas de unión a una intercalación binaria cuando ambos lados comparten la intercalación binaria.Preservar la intercalación nativa mantiene los índices de la base de datos de origen y evita forzar la materialización de datos en Hyper.
    
    ![Cuadro de diálogo Configuración de rendimiento de Tableau Prep.](/tableau/current/es-es/prep/es-es/Img/prep_performance_settings.png)

### Cuándo ajustar la configuración de rendimiento

- **Consultas complejas**: Si una consulta es extremadamente compleja (por ejemplo, uniones de columnas intermedias y anulaciones de dinamización que multiplican significativamente el recuento de filas antes de una dinamización final), enviar la ejecución a la base de datos de origen puede tener un peor rendimiento que ejecutarla en Hyper.En estos casos, seleccione Personalizar las funcionalidades de optimización y desactive Permitir federar tablas dentro de la misma conexión de base de datos.
- **Controladores heredados y errores de unión de columnas**: Si un controlador ODBC más antiguo notifica incorrectamente una compaginación binaria cuando las compaginaciones de los campos difieren en realidad, las operaciones de unión de columnas pueden fallar cuando la compaginación binaria forzada está desactivada.Si encuentra errores de unión de columnas en campos de cadena, personalice su configuración o actualice los controladores ODBC de su base de datos.

## Prácticas recomendadas para el procesamiento rápido de flujos

Además de configurar los ajustes de rendimiento de las consultas, siga estas prácticas recomendadas para asegurarse de que sus flujos se ejecuten de manera eficiente.

### Optimizar el paso de entrada al principio

- **Eliminar columnas al principio**: Desactive la casilla de verificación junto a los campos no utilizados directamente en el paso Entrada para excluirlos.Eliminar los campos innecesarios al principio evita que Tableau Prep consuma memoria y capacidad de procesamiento más adelante.
- **Filtrar filas pronto**: Aplique filtros directamente en el paso de entrada en lugar de esperar a un paso de limpieza.Esto evita que entren filas adicionales en la canalización de procesamiento.
- **Usar filtros de fecha relativa**: Aplique filtros de fecha relativa (como “Últimos 12 meses”) directamente en las tablas de entrada cuando no se requieran datos históricos.

### Administrar el muestreo de datos durante la creación

- **Limitar las filas de vista previa**: Utilice el muestreo de datos en el paso Entrada al diseñar flujos para mantener la velocidad interactiva sin experimentar retrasos.
- **Comprender los límites de muestra**: La muestra predeterminada tiene un límite de 1 millón de filas, pero disminuye a medida que aumenta el recuento de columnas.Al eliminar los campos no utilizados, el tamaño de la muestra es mayor y más representativo.

### Optimizar la creación interactiva y las frecuencias de actualización

- **Pausar actualizaciones interactivas**: Haga clic en el botón Pausa en la barra de herramientas para congelar las actualizaciones de la cuadrícula de datos interactiva al realizar ediciones estructurales en flujos grandes.
- **Usar la actualización incremental**: Configure una actualización incremental en sus salidas para que Tableau Prep procese solo filas nuevas o actualizadas durante las ejecuciones programadas en lugar de volver a cargar conjuntos de datos completos.

### Seleccionar formatos de salida rápidos

- **Exportar a extracciones de Hyper**: Al exportar datos a archivos, seleccione el formato de extracción de Tableau Hyper (.hyper) en lugar de .csv.Los archivos Hyper se procesan y escriben exponencialmente más rápido que los archivos de texto.