---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e0327838d777db73790fcbd62fe111554724880c6c2707ed1db515c8fb333cf
title: Funciones y responsabilidades de medición
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_tableau_admin_roles_responsibilities.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_tableau_admin_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 247699a1775f619f40f0cac13725c2f3b755d2b282bb406fdc2f1761cd1630e0
description: Blueprint guidance on assigning measurement and monitoring responsibilities to admin roles.
---
[Saltar al contenido principal](#main-content)

# Funciones y responsabilidades de medición

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

Durante la etapa de planeamiento inicial, se definieron y asignaron [Roles y responsabilidades del equipo del proyecto de Tableau](https://help.tableau.com/current/blueprint/es-es/bp_project_team_roles_responsibilities.htm). Según el tamaño de la organización y la implementación, diferentes equipos pueden ser responsables de las tareas de supervisión y medición.

Como mínimo, debe contar con un administrador de Tableau Server o un administrador de sitio de Tableau Cloud. Si, en su organización, están comenzando a utilizar Tableau o el tamaño de la implementación es muy pequeño, una única persona puede asumir las responsabilidades de supervisión y medición. Esto se aplica también a las actividades destinadas a ejecutar las tareas diarias de organización de contenido, permisos, y administración de grupos y usuarios. En las implementaciones de mayor tamaño, estos roles suelen centrarse en la plataforma técnica y la supervisión de la aplicación de Tableau Server o Tableau Cloud únicamente. Para obtener más información, consulte [Funciones y responsabilidades de supervisión](https://help.tableau.com/current/blueprint/es-es/bp_administrative_roles_responsibilities.htm).

Cuando comience a ampliar la implementación de Tableau, será necesario delegar ciertas responsabilidades. Estas incluyen, por ejemplo, la medición del uso del contenido, la participación de los usuarios y la adopción de otros usuarios que entiendan mejor las metas del negocio, las métricas clave, los comportamientos y el tráfico previstos en sus respectivas áreas. Los roles de administrador de sitio de Tableau y líder de proyecto tienen responsabilidades administrativas con distintos alcances. Los administradores de sitio tienen responsabilidades a nivel del sitio de Tableau Server o el sitio de Tableau Cloud. Las responsabilidades de los líderes de proyecto son a nivel del proyecto.

<table class="table--plain"><thead><tr><th><p>Función en Tableau</p></th><th><p>Responsabilidades de medición</p></th></tr></thead><tbody><tr><td><p>Administrador del sitio de Tableau</p></td><td><p>Cuando en los sitios es necesario aislar un subconjunto de usuarios, grupos y contenido en Tableau Server, los administradores de sitio de Tableau Server utilizan las vistas de administración predeterminadas y personalizadas a nivel del sitio para realizar ciertas tareas. Estas incluyen medir el contenido y el tráfico de la fuente de datos, el tamaño y el rendimiento del contenido, el estado del trabajo, la participación directa e indirecta de los usuarios, y otros comportamientos, como la frecuencia de inicio de sesión y los días transcurridos desde el último inicio de sesión.</p><p>En Tableau Cloud, el rol de administrador superior es el de administrador del sitio. Los administradores de sitio de Tableau Cloud utilizan las vistas de administración predeterminadas a nivel del sitio y de Información de administración de Tableau Cloud con el propósito de medir el contenido y el tráfico a la fuente de datos, el tamaño y el rendimiento del contenido, el estado del trabajo, la participación directa e indirecta de los usuarios, y otros comportamientos, como la frecuencia de inicio de sesión y los días desde el último inicio de sesión.</p></td></tr><tr><td>Jefe del proyecto</td><td>La configuración de líder de proyecto permite que varios usuarios accedan a un proyecto, los proyectos secundarios, y todos los libros de trabajo y las fuentes de datos de esos proyectos. No es necesario que el líder de proyecto sea propietario del proyecto o administrador. Los líderes de proyecto usarán el contenido creado a partir de Tableau Server Insights o Tableau Cloud Insights para medir el uso del contenido y la participación de los usuarios en sus respectivos proyectos.</td></tr></tbody></table>