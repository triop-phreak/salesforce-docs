---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4eab8ece41a7aad3176c5230f886057f4c92e35ef09603523d5b9ffe3501acd0
title: Descripción general de las opciones de seguridad a nivel de fila en Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/rls_options_overview.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/rls_options_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 316bc0d00f3e7218745c0b5528ddb706f94ba3f43c4df9bc04b6572c179f7aa3
description: Overview and comparison of row-level security options in Tableau.
---
[Saltar al contenido principal](#main-content)

# Descripción general de las opciones de seguridad a nivel de fila en Tableau

A veces, desea filtrar datos en función del usuario que los solicita. Por ejemplo:

- Desea que los vendedores regionales vean las cifras de ventas solo para su región.
- Desea que los gerentes de ventas vean estadísticas solo de los vendedores que les informan.
- Desea que los estudiantes vean visualizaciones basadas solo en sus propias calificaciones de prueba.

Un enfoque para filtrar datos de esta manera se llama seguridad a nivel de fila (RLS). Existen varios métodos para lograr la seguridad a nivel de fila tanto dentro como fuera de Tableau, cada uno con sus pros y sus contras.

## Crear un filtro de usuarios y asignar usuarios a valores manualmente

La forma más sencilla de lograr la seguridad a nivel de fila en Tableau es a través de un filtro de usuario en el que asigna manualmente los usuarios a los valores. Por ejemplo, podría asignar manualmente un usuario llamado "Alice" al valor "Este" para que solo vea filas en la fuente de datos donde la columna "Región" es "Este".

Este método resulta práctico, pero requiere mucho mantenimiento, y se debe controlar constantemente la seguridad. Debe hacerse por cada libro de trabajo y deberá actualizar el filtro y volver a publicar la fuente de datos a medida que cambie su base de datos de usuarios. Cuando publica un activo con este tipo de filtro de usuario, debe establecer permisos para que los usuarios no puedan guardarlo o descargarlo y eliminar el filtro, con lo que obtendrían acceso a todos los datos.

Para obtener más información, consulte [Crear un filtro de usuarios y asignar usuarios a los valores manualmente](https://help.tableau.com/current/pro/desktop/es-es/publish_userfilters_create.htm#create-user-filter) en la ayuda de creación web y de Tableau Desktop.

## Crear un filtro de usuario dinámico usando un campo de seguridad en los datos

Con este método, se crea un campo calculado que automatiza el proceso de asignación de usuarios a los valores de los datos. Para ello, los datos subyacentes deben incluir la información de seguridad que desee usar para el filtrado. Por ejemplo, utilizando un campo calculado, la función USERNAME() y una columna "Manager" (gerente) en la fuente de datos, puede determinar si el usuario que solicita la vista es un administrador y ajustar los datos en la vista en consecuencia.

Puesto que el filtrado se define en el nivel de los datos y se automatiza mediante el campo calculado, este método tiende a dar menos errores que la asignación manual de usuarios a valores de datos. Cuando publica un activo con este tipo de filtro de usuario, debe establecer permisos para que los usuarios no puedan guardarlo o descargarlo y eliminar el filtro, con lo que obtendrían acceso a todos los datos.

Para obtener más información, consulte [Crear un filtro dinámico usando un campo de seguridad en los datos](https://help.tableau.com/current/pro/desktop/es-es/publish_userfilters_create.htm#dynamic) en la ayuda de creación web y de Tableau Desktop.

## Usar una directiva de datos

A partir de Tableau 2021.4, cuando Data Management está habilitado en Tableau Server o Tableau Cloud, los usuarios con licencia Creator pueden implementar seguridad a nivel de fila a través de directivas de datos en conexiones virtuales. Como las conexiones virtuales están centralizadas y son reutilizables, puede administrar la seguridad de nivel de fila para cada conexión en un solo lugar, de manera segura, en todo el contenido que usa esa conexión.

A diferencia de las soluciones anteriores para la seguridad a nivel de fila en Tableau, este método no conlleva el mismo riesgo de exponer información si un autor descuida la protección adecuada de los permisos en el libro de trabajo o la fuente de datos, porque la directiva se aplica en el servidor para cada consulta.

La seguridad a nivel de fila a través de directivas de datos de conexión virtual se desarrolló para abordar las deficiencias de otras soluciones de seguridad a nivel de fila. Recomendamos esta solución en la mayoría de situaciones en las que puede aplicarse.

Para obtener más información sobre la seguridad a nivel de fila mediante directivas de datos en conexiones virtuales, consulte [Acerca de las conexiones virtuales y las directivas de datos](https://help.tableau.com/current/server-linux/es-es/dm_vconn_overview.htm).

## Usar la RLS existente en la base de datos

Muchas fuentes de datos tienen mecanismos para RLS incorporados. Si su organización ya ha implementado seguridad a nivel de fila en una fuente de datos, es posible que pueda aprovechar su RLS actual.

No es necesariamente más fácil ni mejor implementar un modelo de RLS incorporado que crearlo según las características de Tableau. Estas técnicas generalmente son útiles cuando una organización ya ha invertido en estas tecnologías y quiere rentabilizar esa inversión, o cuando necesitan aplicar las mismas directivas de seguridad a otros clientes de bases de datos además de Tableau.

La ventaja más importante de usar la Seguridad de nivel de fila incorporada es que permite a los administradores implementar y controlar su directiva de seguridad de datos desde un mismo lugar: las bases de datos.

Para obtener más información, consulte [Seguridad a nivel de fila en la base de datos](https://help.tableau.com/current/server-linux/es-es/rls_datasource.htm).

## Comparación de opciones de seguridad a nivel de fila

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 16%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Opción RLS</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Útil cuando</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pros</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Contras</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Filtro de usuario manual</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Está realizando una prueba de concepto o probando la funcionalidad de filtrado de usuarios</li><li>Está creando un libro de trabajo estático para usar con un grupo inmutable de usuarios</li><li>Comprende el riesgo de seguridad de los datos de tener los permisos configurados incorrectamente</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Simple a pequeña escala</li><li>Mapeo fácil de entender</li><li>Bueno para probar</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Alto mantenimiento</li><li>Se debe actualizar el filtro y volver a publicarlo a medida que cambia la base de usuarios</li><li>Los permisos deben estar asegurados para evitar que los usuarios vean datos sin filtrar</li><li>Debe replicarse en todos los libros de trabajo</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Filtro de usuario dinámico</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>No tiene una licencia de <span class="mc-variable Variables.DM_sku variable">Data Management</span>.</li><li>Los datos contienen información que puede utilizar para filtrarlos</li><li>Comprende el riesgo de seguridad de los datos de tener los permisos configurados incorrectamente</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Relativamente fácil de configurar</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Los permisos deben estar asegurados para evitar que los usuarios vean datos sin filtrar</li><li>Debe replicarse en todos los libros de trabajo y todas las fuentes de datos</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Directiva de datos</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Usted tiene una licencia de <span class="mc-variable Variables.DM_sku variable">Data Management</span></li><li>Los datos contienen información que puede utilizar para filtrarlos</li><li>La facilidad de la seguridad de los datos es una preocupación importante</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Centralizado</li><li>Seguro</li><li>Bajo mantenimiento</li><li>Las responsabilidades de seguridad y análisis se pueden separar</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Se requiere licencia de <span class="mc-variable Variables.DM_sku variable">Data Management</span></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">RLS en la base de datos</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Su base de datos tiene una seguridad RLS existente incorporada en la base de datos</li><li>No está usando extracciones</li></ul></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Puede que ya se haya integrado en la base de datos de su organización</li><li>Las directivas se pueden aplicar a clientes de bases de datos que no sean de Tableau</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><ul><li>Debe usar consultas en tiempo real</li><li>Puede haber limitaciones o requisitos Su equipo de TI puede identificarlos</li></ul></td></tr></tbody></table>

## ¿Qué opción de seguridad a nivel de fila debo usar?

<table style="width: 100%;"><colgroup><col style="width: 45%;"><col style="width: 10%;"><col style="width: 45%;"></colgroup><tbody><tr><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">¿Tiene su organización una solución RLS preferida en la base de datos que funcione para este proyecto?</td><td style="text-align: center;">→ Sí →</td><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">Consulte <a href="https://help.tableau.com/current/server-linux/es-es/rls_datasource.htm" class="xref">Seguridad a nivel de fila en la base de datos</a></td></tr><tr><td><p style="text-align: center;">↓ No ↓<br></p></td><td style="text-align: center;">&nbsp;</td><td>&nbsp;</td></tr><tr><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;"><p>¿Tiene una licencia de <span class="mc-variable Variables.DM_sku variable">Data Management</span>?</p></td><td style="text-align: center;">→ Sí →</td><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">Consulte <a href="https://help.tableau.com/current/server-linux/es-es/dm_vconn_overview.htm" class="xref">Acerca de las conexiones virtuales y las directivas de datos</a></td></tr><tr><td><p style="text-align: center;">↓ No ↓</p></td><td style="text-align: center;">&nbsp;</td><td>&nbsp;</td></tr><tr><td style="background-color: #f5f5f5;">¿Es esta una prueba de concepto, una prueba de filtro de usuario básica o un libro de trabajo estático con usuarios que no cambian?</td><td style="text-align: center;">→ Sí →</td><td style="background-color: #f5f5f5;">Consulte <a href="https://help.tableau.com/current/pro/desktop/es-es/publish_userfilters_create.htm#create-user-filter" target="_blank">Usar un filtro de usuario manual</a></td></tr><tr><td><p style="text-align: center;">↓ No ↓</p></td><td>&nbsp;</td><td>&nbsp;</td></tr><tr><td style="background-color: #f5f5f5;"><p>Consulte <a href="https://help.tableau.com/current/pro/desktop/es-es/publish_userfilters_create.htm#dynamic" target="_blank">Usar un filtro de usuario dinámico</a></p></td><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table>