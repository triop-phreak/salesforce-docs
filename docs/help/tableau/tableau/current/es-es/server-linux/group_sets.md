---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d42107520fac9954ee009a6571b2776bda3ba9870fe377f61a38eadfe10e388
title: Trabajar con conjuntos de grupos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/group_sets.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/group_sets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d0b878d3c0e3c291e9cd8ee16d863159855cf08232a8de912285fa9ee652c372
description: Create and use group sets to apply granular, group-dependent content permissions.
---
[Saltar al contenido principal](#main-content)

# Trabajar con conjuntos de grupos

A partir de Tableau Server 2024.2, puede crear un contenedor para sus grupos utilizando conjuntos de grupos. Un conjunto de grupos puede contener uno o más grupos y usarse para aplicar reglas más granulares para permisos de contenido que dependen del conjunto de grupos. Al habilitar capacidades basadas en un conjunto de grupos, los usuarios de los grupos que pertenecen al conjunto de grupos deben ser miembros de todos los grupos para que se evalúe la capacidad. De esta manera, los conjuntos de grupos aplican la lógica AND.

**Beneficios de los conjuntos de grupos:**

- Puede mezclar y combinar grupos sincronizados con grupos locales en reglas de permisos para habilitar escenarios de control de acceso más dinámicos.
- Utilice la lógica AND para grupos en reglas de permisos, lo que puede simplificar el control de acceso en algunos escenarios.

**Notas:**

- Las reglas de permisos establecidas por grupos se evalúan después de las reglas de usuarios y grupos. Para obtener más información sobre las reglas, consulte [Evaluar las reglas de permisos](https://help.tableau.com/current/server-linux/es-es/permission_effective.htm#EvaluatePermRules).
- Los conjuntos de grupos solo pueden ser creados por administradores de servidores.
- Los conjuntos de grupos no deben utilizarse como un grupo de grupos.

## Activar conjuntos de grupos

Antes de que se puedan utilizar conjuntos de grupos para permisos, se deben habilitar las configuraciones de conjuntos de grupos.

1. Inicie sesión en Tableau Server como administrador de servidor.
2. Navegue hasta la página Configuración.
3. En la sección Conjuntos de grupos, seleccione la casilla de verificación Permitir conjuntos de grupos.
    
    ![](/tableau/current/es-es/server-linux/es-es/Img/abac_groupset_setting.png)

Después de habilitar los conjuntos de grupos, se muestra una página de Conjuntos de grupos dedicada en el panel de navegación.

## Crear conjuntos de grupos

Para crear un conjunto de grupos, navegue hasta la página Conjuntos de grupos y cree un conjunto de grupos como lo haría con un grupo.

1. Inicie sesión en Tableau Server como administrador de servidor.
2. Navegue a la página Conjuntos de grupos y haga clic en Nuevos conjuntos de grupos.
3. Escriba un nombre para el conjunto de grupos y haga clic en Crear.
    
    ![](/tableau/current/es-es/server-linux/es-es/Img/abac_groupset_create.png)
4. En la tabla Conjuntos de grupos, haga clic en el nombre del conjunto de grupos que acaba de crear y haga clic en Agregar grupos.
5. De la lista de grupos disponibles, seleccione los grupos que desea agregar al conjunto de grupos y haga clic en Agregar.
    
    ![](/tableau/current/es-es/server-linux/es-es/Img/abac_groupset_add_groups.png)

## Establecer permisos en conjuntos de grupos

Para usar conjuntos de grupos, como administrador del sitio, líder de proyecto o propietario de contenido, agregue o edite los permisos del contenido para usar el conjunto de grupos.

Por ejemplo, supongamos que es el propietario del libro de trabajo "Bateadores". Para aplicar permisos según el conjunto de grupos, haga lo siguiente:

1. Vaya al libro de trabajo y seleccione Permisos desde el menú de acciones.
2. En el cuadro de diálogo Permisos, haga clic en Agregar regla de grupo/usuario y haga lo siguiente:
    1. En el cuadro de texto, escriba el nombre del grupo, por ejemplo "Todos los contratistas".
    2. Seleccione las capacidades deseadas en la plantilla.
    3. Haga clic en Guardar.
        
        ![](/tableau/current/es-es/server-linux/es-es/Img/abac_groupset_permissions.png)

Cuando se aplican permisos mediante el modelo de conjunto de grupos, se crean permisos que afectan a los usuarios que pertenecen a _todos_ los grupos del conjunto de grupos.

Por ejemplo, puede restringir el acceso a diferentes vistas del libro de trabajo según la afiliación al grupo regional de un usuario: Supongamos que tiene usuarios que son contratistas, gerentes de contratistas, empleados de tiempo completo y gerentes de tiempo completo que acceden a estas vistas de libros de trabajo.

Grupos que tienen permisos predeterminados para ver el libro de trabajo: Todos, Norte, Sur, Este, Oeste, Tiempo completo y Gerentes.

- Para la vista detallada de la región Norte:
    
    - Los permisos se basan en el conjunto de grupos: Región Norte
    - Grupos en el conjunto de grupos: Tiempo completo, Norte
    
    Resultado: Solo los empleados a tiempo completo y los gerentes a tiempo completo en el norte pueden ver los datos en la vista detallada de Región Norte.
- Para la vista detallada de todas las regiones:
    
    - El conjunto de grupos se llama Gerentes
    - Grupos en el conjunto de grupos: Todos, Gerentes
    
    Resultado: Solo los gerentes de contratistas y los gerentes de tiempo completo pueden ver los datos en la vista detallada de todas las regiones.

Para obtener más información sobre los permisos, consulte [Configurar proyectos, grupos, conjuntos de grupo y permisos para el autoservicio administrado](https://help.tableau.com/current/server-linux/es-es/projects_data_gov.htm).