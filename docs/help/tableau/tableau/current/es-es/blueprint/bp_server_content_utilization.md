---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 81bcb6d482dceaedf8b375957bb47e3d745f7ed69a108b1930640a27b4a76c1a
title: Uso del contenido de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_server_content_utilization.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_server_content_utilization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f70ec309f6a09707cc007bacd06b517a7e3d2ec2b499a7f989f37ac09c65c40
description: Blueprint guidance on interpreting content utilization beyond traffic to views for business decisions.
---
[Saltar al contenido principal](#main-content)

# Uso del contenido de Tableau

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

El uso hace referencia al uso eficaz de las visualizaciones de datos para tomar decisiones de negocios. Pero no es posible obtener el panorama completo solo con Tráfico a vistas. Cuando vea estos datos, explórelos en el contexto del tamaño de la audiencia esperado que se documentó en la pestaña Casos de uso del [planeador de Tableau Blueprint](https://mkt.tableau.com/TableauBlueprintPlanner_es-ES.xlsx). Las implementaciones de Tableau Server utilizan el repositorio de Tableau Server para [crear vistas personalizadas](https://help.tableau.com/current/server/es-es/adminview_postgres.htm) con [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights). Los administradores de sitios de Tableau Cloud tienen acceso a fuentes de datos seleccionadas, llamadas [Información de administración](https://help.tableau.com/current/online/es-es/adminview_insights.htm).

Por ejemplo, si una fuente de datos publicada tiene una audiencia de 500 usuarios que deberían usarla al menos una vez cada día, en el dashboard Tráfico a vistas se deberían mostrar aproximadamente 10 000 vistas en un mes (20 días hábiles multiplicado por 500 usuarios). Sin embargo, si 250 personas ven el dashboard 2 veces cada día, entonces tiene una participación del 50 %. Este es un indicador que le permite comprender si la información es relevante, si hay una brecha de habilidades o si la mitad de la audiencia no está al tanto de que un dashboard que facilitará su trabajo existe.

Los creadores de contenido individual pueden revisar la utilización de su contenido publicado en Tableau Server en la descripción emergente con minigráficos. Para hacerlo, sitúe el cursor del mouse sobre la miniatura del libro de trabajo o seleccione “¿Quién ha visto esta vista?” en el menú. En Tableau Cloud, puede saber quién accedió a una visualización mediante la fuente de datos TS Events de Información de administración. Si desea obtener más información acerca de Información de administración de Tableau Cloud, consulte [Explore las fuentes de datos](https://help.tableau.com/current/online/es-es/adminview_insights.htm#explore-the-data-sources).

![Una descripción emergente que muestra la utilización del contenido.](/tableau/current/es-es/blueprint/es-es/Img/bp_server_content_utilization_272x170.png) ![La opción del menú Quién ha visto esta vista para ver la utilización del contenido.](/tableau/current/es-es/blueprint/es-es/Img/bp_server_content_utilization_1_257x164.png)

Uso del contenido

1. Dentro de un sitio o un proyecto, ¿cuál es el tráfico de la vista? Cada mes: comprender la tendencia de uso de un sitio y un proyecto lo ayudará a entender el crecimiento. Además, le permitirá identificar si es posible educar a los usuarios sobre el contenido disponible mediante actividades adicionales de la comunidad. A continuación, puede ver que el tráfico del proyecto, representado en color rojo, se redujo drásticamente, mientras que los colores restantes en la parte inferior son estables. Utilice TS Events (Eventos de Tableau Server) tanto en Tableau Server Insights como en Información de administración de Tableau Cloud.

![Un gráfico de líneas muestra el tráfico de visitas por proyecto durante seis meses.](/tableau/current/es-es/blueprint/es-es/Img/bp_server_content_utilization_2.png)

1. ¿Cuál es el tráfico de la vista en los últimos 180 días frente a los últimos 30 días? Cada mes: debe revisar y archivar las vistas con tráfico bajo, según el umbral de actividad durante un período. Si el contenido se publica, pero los usuarios no acceden a este, consume recursos del sistema y posiblemente hace más difícil para los usuarios encontrar contenido más relevante. En el ejemplo a continuación, solo se accedió a tres dashboards (color naranja) en los últimos 30 días. Utilice TS Content en Tableau Server Insights. Nota: Información de administración de Tableau Cloud incluye 90 días de datos. En el caso de Tableau Cloud, puede medir las vistas a las que accedieron los usuarios en los últimos 90 días frente a 30 días a través de TS Events.

![Un gráfico de barras horizontales muestra el número de visitas en los últimos 180 y 30 días.](/tableau/current/es-es/blueprint/es-es/Img/bp_server_content_utilization_3.png)

1. ¿Cuál es el tamaño de la audiencia de un libro de trabajo en relación con los eventos de acceso? Cada mes: al identificar los casos de uso para el contenido nuevo, debe estimar el tamaño de la audiencia para un libro de trabajo específico. Al comparar el conteo definido de consumidores con el número de eventos de acceso, puede comprender el impacto del contenido. Deberá revisar el contenido en la parte inferior izquierda (audiencia baja/tráfico bajo) y eliminarlo si ya no es útil. Utilice TS Events (Eventos de Tableau Server) tanto en Tableau Server Insights como en Información de administración de Tableau Cloud.

![Un gráfico de burbujas que visualiza la relación entre la audiencia y las vistas.](/tableau/current/es-es/blueprint/es-es/Img/bp_server_content_utilization_4_318x255.png)

1. ¿Cuál es el tamaño de la audiencia de una fuente de datos en relación con los eventos de acceso? Cada mes: de modo similar al ejemplo anterior, al identificar los casos de uso para el contenido nuevo, debe estimar el tamaño de la audiencia para una fuente de datos específica. Al comparar el conteo definido de consumidores con el número de eventos de acceso, puede comprender el impacto del contenido. Deberá revisar el contenido en la parte inferior izquierda (audiencia baja/tráfico bajo) y eliminarlo si ya no es útil. Utilice TS Events (Eventos de Tableau Server) tanto en Tableau Server Insights como en Información de administración de Tableau Cloud.

![Un gráfico de burbujas representa visualmente la conexión entre la audiencia y el acceso a la fuente de datos.](/tableau/current/es-es/blueprint/es-es/Img/bp_server_content_utilization_5_304x284.png)

1. ¿Quién crea o es propietario del contenido? Cada mes: los usuarios que crean y comparten contenido ponen en práctica la visión de análisis moderno de la empresa. Para comprender qué usuarios publican contenido en Tableau, revise los propietarios de los proyectos, los libros de trabajo y las fuentes de datos certificadas y no certificadas. Utilice TS Users (Usuarios de Tableau Server) tanto en Tableau Server Insights como en Información de administración de Tableau Cloud.

![Un gráfico de barras muestra el recuento de proyectos propios, libros de trabajo, fuentes de datos certificadas y fuentes de datos de cada usuario.](/tableau/current/es-es/blueprint/es-es/Img/bp_server_content_utilization_6.png)