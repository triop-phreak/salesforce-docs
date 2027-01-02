---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 867bc788e7c3c8b386582519a26d10bf50972f90dd33a42b2a7b9bb216e9b6bc
title: Fechas fiscales
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/dates_fiscal.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/dates_fiscal.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3239efc1aa149ee1710ecdfa287eccef5c04f772d7bc4c62571b0bed690a8de3
description: Display dates using fiscal-year equivalents by setting a fiscal year start month on the data source.
products:
  - Tableau Desktop
  - Tableau Public
---
[Saltar al contenido principal](#main-content)

# Fechas fiscales

En algunas situaciones, se debe expresar un campo de fecha en términos del año fiscal de una organización. Los años de calendario abarcan desde el 1 de enero hasta el 31 de diciembre, pero el año fiscal de una organización puede comenzar en un mes diferente. Por ejemplo, el año fiscal de una empresa podría ir desde el 1 de junio hasta el 31 de mayo. En esos casos, es adecuado mostrar algunos valores de datos en una vista usando equivalentes fiscales (Año fiscal, Trimestre fiscal y Número de semana fiscal) en lugar de sus equivalentes de calendario.

Para definir el mes de inicio del año fiscal de una fuente de datos, siga estos pasos:

1. Haga clic con el botón derecho en la fuente de datos (Control clic en un Mac) en el panel Datos para abrir el cuadro de diálogo Propiedades de fecha.
2. Configure el campo Inicio del año fiscal en el mes correspondiente.

Establezca el mes de inicio de cada año fiscal por cada dimensión de fecha por separado. En el panel Datos, haga clic con el botón derecho en una dimensión de fecha (Ctrl+clic en un Mac) y seleccione Propiedades predeterminadas > Inicio del año fiscal.

Si un nivel dado de una dimensión de fecha se ve afectado por el uso del calendario fiscal depende de cada caso.

<table class="table--plain"><thead><tr><th>Nivel de fecha</th><th>Convertido a fiscal</th></tr></thead><tbody><tr><td>Año</td><td>Refleja el año fiscal. Por ejemplo, si <span class="uicontrol">Inicio del año fiscal</span> está configurado en abril, el año para la fecha 1 de junio de 2004 se mostrará como AF 2005.</td></tr><tr><td>Trimestre</td><td><p>El trimestre refleja el trimestre fiscal. Por ejemplo, si <span class="uicontrol">Inicio del año fiscal</span> está configurado en abril, el trimestre para la fecha 1 de junio de 2004 será el primer trimestre.</p></td></tr><tr><td>Mes</td><td>No hay cambio en el comportamiento. El mes calendario es el mismo que el mes fiscal.</td></tr><tr><td>Día</td><td>No hay cambio en el comportamiento. El día calendario es el mismo que el día fiscal.</td></tr><tr><td>Hora</td><td>No hay cambio en el comportamiento. La hora calendario es la misma que la hora fiscal.</td></tr><tr><td>Minuto</td><td>No hay cambio en el comportamiento. El minuto calendario es el mismo que el minuto fiscal.</td></tr><tr><td>Segundo</td><td>No hay cambio en el comportamiento. El segundo calendario es el mismo que el segundo fiscal.</td></tr><tr><td>Número de semana</td><td><p>El número de semana refleja el número de semana fiscal. Por ejemplo, si <span class="uicontrol">Inicio del año fiscal</span> está configurado en abril, el número de semana para la fecha 1 de abril de 2004 será 1.</p></td></tr><tr><td>Día de semana</td><td>No hay cambio en el comportamiento. El día de semana calendario es el mismo que el día de semana fiscal.</td></tr><tr><td>MM/AAAA</td><td>No hay cambio en el comportamiento. Este formato de fecha siempre muestra fechas calendario, incluso cuando se ha asignado un año fiscal.</td></tr><tr><td>M/D/A</td><td>Este formato de fecha siempre muestra fechas calendario, incluso cuando se ha asignado un año fiscal.</td></tr></tbody></table>

Los únicos niveles de fecha que indican explícitamente que el calendario fiscal está en uso son los niveles de Año y Trimestre. Específicamente, los años y trimestres fiscales se muestran con el prefijo AF. Sin embargo, esto no se aplica a los meses fiscales o los números de semana, que no se muestran con marcas fiscales especiales.

Las designaciones de año fiscal para cualquier dimensión de fecha dada se aplican a todas las instancias del campo en la hoja de trabajo de Tableau. Las fechas fiscales solo pueden aplicarse a dimensiones en una fuente de datos relacional.

El formato de año fiscal se aplica a todos los formatos de fecha que incluyen un año o un año y un trimestre. En particular, si aplica un formato de fecha personalizado y solo usa los marcadores de espacio “y” y “q”, entonces `FY` se antepondrá a cada año.

## Niveles de fecha

Cuando la fecha de una dimensión usa un calendario fiscal, solo las siguientes partes y truncamientos de la fecha presentes en la vista reflejarán el calendario fiscal:

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td><b>Parte o truncado de fecha</b></td><td><b>Al usar un calendario fiscal</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Parte de la fecha de año</td><td>Si <span class="uicontrol">Inicio de año fiscal</span> se establece en “abril”, el año para la fecha 1 de junio de 2004 se mostrará como “AF 2005”.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Parte de la fecha de trimestre</td><td>Si <span class="uicontrol">Inicio de año fiscal</span> se establece en “abril”, el trimestre para la fecha 1 de junio de 2004 será el primer trimestre.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Parte de la fecha de número de semana</td><td>Si <span class="uicontrol">Inicio de año fiscal</span> se establece en “abril”, el número de semana para la fecha 1 de abril de 2004 será “1”.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Truncado de la fecha de año</td><td>Si <span class="uicontrol">Inicio de año fiscal</span> se establece en “mayo”, la fecha “1 de junio de 2004” se convertirá en el “1 de mayo de 2004”.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Truncado de la fecha de trimestre</td><td>Si <span class="uicontrol">Inicio de año fiscal</span> se establece en “julio”, la fecha “1 de junio de 2004” se convertirá en el “1 de abril de 2004”.</td></tr></tbody></table>