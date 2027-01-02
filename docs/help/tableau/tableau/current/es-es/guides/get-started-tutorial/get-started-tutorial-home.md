---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ad36e0692b1119abcf4231e3ab742c553c1d3a1ddefe084a01fda70935c2d2b
title: "Tutorial: Introducción a Tableau Desktop"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/guides/get-started-tutorial/get-started-tutorial-home.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-home.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3b02d2dbc9aa0722acb168b51a80ef6accccf2b327b5ebee2867a92cef3d124
description: Overview of the Get Started with Tableau Desktop tutorial and its story.
---
[Saltar al contenido principal](#main-content)

# Tutorial: Introducción a Tableau Desktop

##### Obtenga información sobre cómo conectarse a datos, crear visualizaciones de datos, presentar sus hallazgos y compartir información.

En este tutorial se describen las características y las funciones de Tableau Desktop. A medida que trabaje con este tutorial, creará varias visualizaciones en un libro de trabajo de Tableau. Los pasos que realizará y el libro de trabajo con el que trabajará están basados en una historia sobre un empleado que trabaja en la oficina central de una gran cadena de comercios al por menor. La historia se desarrolla a medida que este empleado se va planteando preguntas sobre el negocio y su rendimiento.

Aprenderá a conectarse a datos en Tableau Desktop; a crear, presentar y compartir vistas útiles; y a aplicar características principales durante el proceso. Reserve entre una y tres horas para completar los pasos.

## Esta es la historia…

Imagine que es un empleado de una gran cadena de comercios al por menor. Su jefa acaba de recibir el informe de ventas trimestral y ha observado que las ventas parecen ir mejor solo en algunos productos y las ganancias en ciertas áreas no van tan bien como se esperaba. Su jefa está interesada en los resultados: su trabajo es analizar el total de ventas y la rentabilidad para ver si puede determinar lo que impulsa estos números.

Le ha pedido que identifique áreas de mejora y que presente sus hallazgos al equipo. El equipo puede explorar los resultados y tomar medidas para mejorar las ventas y la rentabilidad de las líneas de productos de la empresa.

Usará Tableau Desktop para crear una vista sencilla de los datos de producto, asignar ventas de producto y rentabilidad por región, crear un dashboard de sus hallazgos y, a continuación, crear una historia para presentarla. Después, compartirá sus hallazgos en la web para que los miembros remotos del equipo puedan echarles un vistazo.

Expanda las secciones **Más información** para obtener información previa y ejemplos. Pruébelo:

Más información: Conexión a datos

La primera vez, siga los pasos con la fuente de datos Muestra - Supertienda. (Le mostraremos cómo hacerlo). Después de conocer las funciones básicas de Tableau Desktop, pruebe estos pasos con sus propios datos.

Si necesita descargar el conjunto de datos Supertienda, puede acceder a él desde la página de [datos de muestra de Tableau Public](https://public.tableau.com/app/learn/sample-data).

<table class="table-list"><thead><tr><th><h2 is="heading-item" :level="2" id="pasos">Pasos</h2></th><th></th></tr></thead><tbody><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-connect.htm" class="xref">Paso&nbsp;1: conectarse a los datos</a></h5><div class="mobile-hide">Conozca todo lo que necesita sobre la página de inicio y cómo conectarse a los datos.</div></td><td class="table-list__link"><p><a href="https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-connect.htm" class="link">IR AL PASO</a></p></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-drag.htm" class="xref">Paso 2: Arrastrar y soltar para echar un primer vistazo</a></h5><div class="mobile-hide">Familiarícese con el área de trabajo de Tableau, conozca el lenguaje de Tableau y empiece a examinar los datos.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-drag.htm" class="link">IR AL PASO</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-focus.htm" class="xref">Paso 3: Centrarse en los resultados</a></h5><div class="mobile-hide">Profundice en sus preguntas y utilice otras herramientas para refinar sus vistas y obtener información útil sobre los datos.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-focus.htm" class="link">IR AL PASO</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-explore.htm" class="xref">Paso 4: Explorar los datos geográficamente</a></h5><div class="mobile-hide">Aprenda a trazar los datos en un mapa para ver si puede detectar alguna tendencia.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-explore.htm" class="link">IR AL PASO</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-drilldown.htm" class="xref">Paso 5: Desglosar los detalles</a></h5><div class="mobile-hide">Desglose los detalles de los datos y aprenda a crear un filtro Superior.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-drilldown.htm" class="link">IR AL PASO</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-build.htm" class="xref">Paso 6: Crear un dashboard para mostrar información</a></h5><div class="mobile-hide">Aprenda a crear un dashboard y darle formato para mostrar las visualizaciones que ha creado.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-build.htm" class="link">IR AL PASO</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-story.htm" class="xref">Paso 7: Crear una historia para presentarla</a></h5><div class="mobile-hide">Aprenda a crear una historia y darle formato para presentar sus hallazgos.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-story.htm" class="link">IR AL PASO</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-share.htm" class="xref">Paso 8: Compartir hallazgos</a></h5><div class="mobile-hide">Comparta sus hallazgos con la organización en Tableau Server o Tableau Cloud, o compártalos con el resto del mundo en Tableau Public.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-share.htm" class="link">IR AL PASO</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-next.htm" class="xref">Biblioteca de aprendizaje</a></h5><div class="mobile-hide">Ahora que es un experto en datos, siga aprendiendo con estos recursos adicionales.</div></td><td class="table-list__link"><p><a href="https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-next.htm" class="link">IR A LA BIBLIOTECA</a></p></td></tr></tbody></table>