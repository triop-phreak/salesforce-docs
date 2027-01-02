---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad62318b236c9a409365acba4581c891753228d78bfa96339bb40f8ae455e6f1
title: Definición de valores únicos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/buildmanual_multidimensional_uniquevalues.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/buildmanual_multidimensional_uniquevalues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9426285d6270b8f0d3f1764469be7194f937b3fec85463b980cf8129f6aa74a6
description: Understand how Tableau distinguishes duplicate member names in cube data sources by qualification.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Definición de valores únicos

**Nota:** Lo siguiente solo se aplica a determinadas fuentes de datos multidimensionales (cubos).

Algunas veces, cuando está creando vistas en Tableau, un campo tendrá varios miembros con el mismo nombre. Por ejemplo, puede tener una vista que muestre la el promedio de ganancia por mes durante varios años. El mes de febrero aparece varias veces (una vez por cada año).

![El mes de febrero aparece dos veces en un gráfico de líneas (una vez por cada año).](/tableau/current/es-es/pro/desktop/es-es/Img/wwd_uniquevalues1.png)

Aunque el nombre, febrero, se repite, cada instancia de febrero puede considerarse similar o única. Si las considera similares, aparecerán en la misma columna si decidió mover el campo Año al estante Color. Sin embargo si las considera únicas, se las tratará como dos valores diferentes.

![Dos gráficos de líneas, uno con líneas superpuestas y valores de mes no únicos, otro con líneas separadas y valores de mes únicos.](/tableau/current/es-es/pro/desktop/es-es/Img/unique_values3.png)

Generalmente es aceptable considerar similares nombres repetidos dentro de campos de fecha y tiempo (como en el ejemplo anterior), pero si hay nombres repetidos en el campo Customer Name, no querrá considerar a los dos clientes la misma persona.

Para definir cómo desea que Tableau determine si los valores repetidos son únicos, haga clic con el botón derecho (Control+clic en un Mac) en la dimensión, en el panel Datos, y seleccione una de las siguientes opciones en el menú contextual Valores únicos:

- Por clave: cada miembro se considera único según la clave dada por el administrador del sistema cuando se configuró la base de datos. Los miembros con el mismo nombre pero claves diferentes se tratan como valores únicos.
- Por nombre: cada miembro se considera único según el nombre de miembro. Los miembros con el mismo nombre (independientemente de sus claves) se tratan como si fueran el mismo.

De manera predeterminada, los valores únicos de fecha y tiempo están determinados por el nombre y todos los demás valores, por la clave.