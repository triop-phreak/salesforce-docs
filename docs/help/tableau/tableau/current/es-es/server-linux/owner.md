---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da321ef54f4a1dce4301ef2b8a5c4c0798e14dbbc5e1efdbb6770127cd5f4005
title: Administrar la propiedad del contenido
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/owner.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/owner.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ffae558d9cc5443bd0e452da9ef70dc9f13c0c5da7241c4ec142a26c1f904b4d
description: Manage and change content ownership for data sources, workbooks, flows, and projects.
---
[Saltar al contenido principal](#main-content)

# Administrar la propiedad del contenido

Al publicar una fuente de datos, libro de trabajo o flujo en Tableau Server o al crear un proyecto, se convierte en su _propietario_. Un propietario de contenido, un líder de proyecto con un rol en el sitio adecuado o un administrador pueden cambiar la propiedad de un activo de contenido. Una vez reasignada la propiedad, el propietario original no tiene ninguna conexión especial con el elemento de contenido y su capacidad de acceder a él queda determinada por los permisos que tenga en el proyecto o en el elemento en cuestión.

## Cambio o concesión de propiedad por tipo de contenido

La posibilidad de modificar una propiedad o de que se le conceda una depende de los permisos que tenga y de su relación con el recurso de contenido, como se describe en la tabla siguiente.

**Nota:** El acceso completo de líder de proyecto solo está disponible con algunos roles en el sitio. Para obtener información, consulte [Administración a nivel de proyecto](https://help.tableau.com/current/server-linux/es-es/projects.htm#project-admin).

<table class="simple-table"><colgroup><col style="width: 30%;" title="1"><col style="width: 30%;" title="2"><col style="width: 40%;" title="2"></colgroup><tbody><tr><td><b>Tipo de recurso de contenido</b></td><td><b>Quién puede cambiar la propiedad</b></td><td><b>Quién puede obtener la propiedad</b></td></tr><tr><td><p><strong>Proyectos de nivel superior</strong></p></td><td><ul><li>Administrador de servidor<sup>1</sup></li><li>Administrador de sitio</li></ul></td><td><ul><li>Administrador de servidor</li><li>Administrador del sitio</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li>Explorer (puede publicar)</li></ul></td></tr><tr><td><p><strong>Proyectos secundarios (anidados)</strong></p></td><td><ul><li>Administrador de servidor</li><li>Administrador del sitio</li><li>Propietario del proyecto</li></ul></td><td><p>Cualquier administrador o propietario, <i>excepto</i> <span class="mc-variable Variables.sku-explorer variable">Explorer</span> y <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p></td></tr><tr><td><strong>Libros de trabajo y fuentes de datos</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Administrador de servidor</li><li>Administrador del sitio</li><li>Propietario de un libro de trabajo o de una fuente de datos</li><li>Líder del proyecto o propietario del proyecto que contiene el elemento</li></ul></td><td><ul><li>Administrador de servidor</li><li>Administrador del sitio</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li>Explorer (puede publicar)</li></ul></td></tr><tr><td><strong>Métricas</strong> (La funcionalidad heredada Métricas se retiró de Tableau Cloud en febrero de 2024 y Tableau Server en la versión 2024.2. Para obtener más información, consulte <a href="https://help.tableau.com/current/online/es-es/metrics_create.htm">Crear y solucionar problemas de métricas (Retirado)</a>.)</td><td><ul><li>Administrador de servidor</li><li>Administrador del sitio</li><li>Propietario de la métrica</li><li>Líder del proyecto o propietario del proyecto que contiene el elemento</li></ul></td><td><p>Cualquier administrador o usuario del sitio, <i>excepto</i> <span class="mc-variable Variables.sku-explorer variable">Explorer</span> y <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p></td></tr><tr><td><strong>Flujos</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Administrador de servidor</li><li>Administrador del sitio</li><li>Propietario del flujo (2025.2 y posteriores)</li></ul></td><td><ul><li><p>Administrador de servidor</p></li><li><p>Administrador del sitio</p></li><li><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></li></ul><p class="note"><b>Nota</b>: En la versión 2025.1 y anteriores, los administradores del sitio y del servidor solo pueden cambiar el propietario a sí mismos.</p></td></tr><tr><td><strong>Funciones de datos</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Administrador de servidor</li><li>Administrador del sitio</li><li>Función de datos Propietario</li><li>Líder del proyecto o propietario del proyecto que contiene el elemento</li></ul></td><td><p>Cualquier administrador o usuario del sitio, excepto <span class="mc-variable Variables.sku-explorer variable">Explorer</span> y <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p></td></tr><tr><td><strong>Colecciones</strong></td><td><ul><li>Administrador de servidor</li><li>Administrador del sitio</li><li>Propietario de la colección</li></ul></td><td><ul><li>Administrador de servidor</li><li>Administrador del sitio</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li><span class="mc-variable Variables.sku-explorer variable">Explorer</span></li><li><span class="mc-variable Variables.siterole-basic variable">Viewer</span></li></ul></td></tr><tr><td><strong>Conexiones virtuales</strong><sup>2</sup></td><td><ul><li>Administrador de servidor</li><li>Administrador del sitio</li><li>Propietario de la conexión virtual</li></ul></td><td><ul><li>Administrador de servidor</li><li>Administrador del sitio</li><li>Creator</li></ul></td></tr></tbody></table>

1 El rol en el sitio Administrador de servidor solo se aplica a Tableau Server, no a Tableau Cloud.

2 Las conexiones virtuales requieren Data Management. Consulte [Acerca de Data Management](https://help.tableau.com/current/server-linux/es-es/dm_overview.htm) para obtener más detalles. Tenga en cuenta que para editar una conexión virtual, debe tener las credenciales de base de datos.

## Consideraciones a la hora de cambiar la propiedad del contenido

- Antes de eliminar un usuario de Tableau Server, debe asegurarse de que no tenga la propiedad de ningún recurso de contenido.
    - En el caso de que tenga, deberá reasignar la propiedad de dichos recursos antes de eliminar el usuario. Si no lo hace, su rol en el sitio se establecerá en Sin licencia, pero no se eliminará, por lo que solo un administrador podrá llevar a cabo ciertas acciones en ese contenido. Reasigne la propiedad de los libros de trabajo o las fuentes de datos con credenciales integradas antes de establecer el rol en el sitio del usuario como Sin licencia o eliminar el usuario.
    - Si modifica la propiedad de un libro de trabajo, fuente de datos o flujo que incluye credenciales insertadas estas credenciales se eliminarán al conectarse a datos subyacentes, y deberá volver a autenticarse para conectarse.
    
    **Nota:** Esto no se aplica a las credenciales insertadas que utilizan una cadena de claves administrada. En esos casos, las credenciales se conservan incluso después del cambio de propiedad.
    
    Las conexiones a las fuentes de datos publicadas se autentican mediante el propietario del flujo original y se autorizan en función de sus permisos. El nuevo propietario necesitaría los permisos de lectura y escritura necesarios para esa fuente de datos. De lo contrario, se produciría un error en el flujo al intentar conectarse a la fuente de datos o escribir en ella.
    
    - Es posible que la propiedad de las fuentes de datos de entrada o salida a un flujo también deba transferirse al nuevo propietario o que sea necesario actualizar sus permisos a la fuente de datos.
    - Puede actualizar las credenciales insertadas mediante la edición de la información de conexión en Tableau Server. Para obtener más información, consulte [Editar conexiones](https://help.tableau.com/current/server-linux/es-es/connections_modify.htm). Para los flujos, puede abrir y editar el flujo en la creación web de Tableau Prep y volver a publicar el flujo con las nuevas credenciales.
- Solo puede transferir la propiedad de los flujos publicados. No puede cambiar la propiedad en borradores de flujos.
- Si no tiene bloqueado ningún permiso en los proyectos, asegúrese de que los usuarios a los que asigne la propiedad del contenido conozcan las instrucciones de los permisos o asegúrese de tener en cuenta los permisos cuando modifique la propiedad. En cuanto a los proyectos desbloqueados, los propietarios de contenido pueden establecer permisos en su contenido de forma predeterminada. Para obtener más información consulte [Permisos](https://help.tableau.com/current/server-linux/es-es/permissions.htm#LockProject).
- Si bien es posible cambiar el propietario de una métrica a un usuario con un rol en el sitio de Viewer o Explorer, no se recomienda, ya que al hacerlo se suspenderá la actualización de la métrica. Se requiere un rol en el sitio de Creator o Explorer (puede publicar) para actualizar, sobrescribir o eliminar una métrica.

## Cambiar el propietario de un recurso de contenido

1. Inicie sesión en el entorno web de Tableau Server y, en el menú de navegación, seleccione Explorar.
2. Vaya al contenido que desea asignar a otra persona.
    - Si desea reasignar varios recursos del mismo tipo de contenido (por ejemplo, varios libros de trabajo), seleccione el tipo de contenido desde el menú desplegable.
    - Si desea reasignar varios elementos del mismo proyecto, navegue hasta el proyecto.
        
        Si no sabe dónde encontrar un proyecto secundario, muestre los filtros y seleccione Mostrar todos los proyectos.
    - Si desea volver a asignar varios elementos de contenido con el mismo propietario, busque el usuario en la página Usuarios.
3. Seleccione los elementos que desea etiquetar y elija Acciones > **Cambiar propietario**.
    
    El resto de los comandos de menú que aparecen dependen del tipo de contenido.
    
    ![](/tableau/current/es-es/server-linux/es-es/Img/owner_wkbks_change.png)
4. Escriba el nombre de un usuario o seleccione un usuario de la lista.
    
    ![Un formulario para cambiar el propietario de los libros de trabajo y flujos seleccionados.](/tableau/current/es-es/server-linux/es-es/Img/owner_change_256.png)
5. Seleccione **Cambiar propietario**.