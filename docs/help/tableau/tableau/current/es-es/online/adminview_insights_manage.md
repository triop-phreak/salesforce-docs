---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 428eabd2b3d7e31fbdf5c37f07ffcf15e6afc2f795c7afb22ed5a0d750075dfc
title: Administrar Información de administración
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/adminview_insights_manage.md
canonical_url: https://help.tableau.com/current/online/es-es/adminview_insights_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e67ae1c3b886a22b70d70562787e442686705c146eb8d9db3cb1608eece7fcd7
description: Manage the Admin Insights project, including access, data freshness, and updates to the Starter workbook.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Administrar Información de administración

Información de administración es un proyecto de Tableau Cloud que se rellena previamente con dos fuentes de datos procesadas al detalle y libros de trabajo predefinidos con los datos de su sitio. Con los recursos proporcionados en el proyecto de Información de administración, puede crear vistas personalizadas para responder a preguntas comunes que puede tener acerca de su sitio.

## Información de administración y Vistas administrativas

El proyecto de Información de administración y las vistas administrativas predefinidas (a las que se puede acceder desde la página de estado de Tableau Cloud) son herramientas valiosas para realizar un seguimiento del estado y la actividad de su sitio de Tableau Online. Una herramienta no sustituye a la otra.

Para determinar qué herramienta usar, tenga en cuenta lo siguiente:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Información de administración</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Vistas administrativas</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Tráfico del sitio, adopción y alcance</li><li>Roles de usuario y actividad de inicio de sesión</li><li>Actividad relativa a la publicación</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><ul><li>Actividad general del sitio, rendimiento del sitio y uso de espacio en disco</li><li>Rendimiento de la extracción</li><li>Tráfico de Tableau Bridge y actividad relativa a la extracción</li><li>Solución de problemas</li></ul></td></tr></tbody></table>

## Elementos incluidos en el proyecto Información de administración

El proyecto Información de administración se compone de lo siguiente:

- **Fuentes de datos de Información de administración**: Eventos de TS, Usuarios de TS, Grupos, Contenido del sitio, Tiempos de carga de visualizaciones, Rendimiento laboral, Permisos, Suscripciones y Tokens. Puede usar estas fuentes de datos para crear nuevas fuentes de datos si necesita alimentar los datos con cálculos predeterminados u otros datos de su organización. Para obtener más información acerca de las fuentes de datos, consulte [Utilizar Información de administración para crear vistas personalizadas](https://help.tableau.com/current/online/es-es/adminview_insights.htm#datasources).
- **Inicio de Información de administración:** un libro de trabajo predefinido que contiene dashboards basados en las fuentes de datos de Información de administración. Estos dashboards tienen la finalidad de servir como plantillas sobre las que crear más dashboards y vistas que profundicen más y aborden las preguntas que pueda tener sobre la implementación de su sitio u organización. Para obtener más información acerca de los dashboards, consulte [Explorar el libro de trabajo predefinido](https://help.tableau.com/current/online/es-es/adminview_insights.htm#dashboards).
- **Cuenta del sistema de Tableau:** la cuenta del sistema de Tableau actualiza las fuentes de datos del proyecto Información de administración. Si bien los eventos llevados a cabo por esta cuenta no están visibles en las fuentes de datos, la cuenta del sistema de Tableau aparece como la propietaria del contenido de Información de administración de forma predeterminada. Esta cuenta existe para proporcionar datos de Información de administración a su proyecto de Información de administración.

**Nota:** El proyecto Información de administración no debe moverse de su ubicación predeterminada en la página Explorar. Mover el proyecto detendrá las actualizaciones de la fuente de datos de Tableau. Si ha movido el proyecto, haga una copia de seguridad de los cambios o el contenido que haya publicado y elimine el proyecto Información de administración para restaurar la funcionalidad. Al día siguiente se creará un nuevo proyecto de Información de administración.

### Acerca de la actualidad de los datos

Las fuentes de datos de Información de administración contienen los datos de los últimos 90 días de manera predeterminada, o 365 días con Advanced Management. Para obtener más información, consulte [Acerca de Tableau Advanced Management en Tableau Cloud](https://help.tableau.com/current/online/es-es/itm_intro.htm). Las fuentes de datos se pueden actualizar una vez al día o a la semana. Para especificar la frecuencia de actualización de las fuentes de datos de Información de administración, vaya a Configuración y, en la pestaña General, desplácese hasta **Frecuencia de actualización de Información de administración**.

Dado que Inicio de Información de administración se basa en estas fuentes de datos, los dashboards del libro de trabajo siempre muestran la información actualizada. Tableau actualiza periódicamente el libro de trabajo. Para obtener más información, consulte [Obtener actualizaciones de Inicio de Información de administración](#updates), más adelante en este tema.

## Compartir el acceso a Información de administración

El contenido de Información de administración solo es visible inicialmente para los administradores del sitio. Considere ampliar el acceso a otros usuarios del sitio en su organización para que puedan crear, dirigir y obtener una visión única de sus necesidades y flujos de trabajo y, en última instancia, ayudarles a gestionar su contenido de forma más eficaz. Para obtener más información sobre la ampliación de los permisos del proyecto a usuarios no administradores de sitio, consulte [Permisos](https://help.tableau.com/current/online/es-es/permissions.htm#projectpermissions).

## Mover o cambiar el nombre de Inicio de Información de administración

Tableau recomienda que mueva el libro de trabajo prediseñado, Inicio de Información de administración, a otro proyecto o que cambie su nombre. Así se asegura de que los cambios se mantienen y no se sobrescriben con las actualizaciones periódicas que Tableau realiza en el libro de trabajo prediseñado.

Para obtener más información, consulte [Obtener actualizaciones de Inicio de Información de administración](#updates).

### Obtener actualizaciones de Inicio de Información de administración

Tableau actualiza periódicamente Inicio de Información de administración. Las actualizaciones se aplican automáticamente al libro de trabajo Inicio de Información de administración en el proyecto Información de administración. Las actualizaciones se resumen en el libro de trabajo de notas de la versión que también está disponible en el proyecto de Información de administración. Las actualizaciones pueden incluir nuevos campos o descripciones de campos, nuevas vistas, actualizaciones de las vistas existentes y mucho más.

Para asegurarse de que recibe las últimas actualizaciones de Inicio de Información de administración y de que ninguno de los cambios que realiza en el libro de trabajo se sobrescribe, siga los pasos que se describen a continuación.

**Paso 1: prepárese para las actualizaciones**

Para preservar los cambios que haga en el libro de trabajo y evitar que Tableau los sobrescriba, se recomienda realizar una de las siguientes tareas:

- Mover el libro de trabajo a un proyecto diferente
- Renombrar el libro de trabajo

Para disfrutar tanto de los cambios que haga como de las mejoras que Tableau vaya introduciendo en el libro de trabajo, deberá repetir una de las tareas anteriores después de cada actualización por parte de Tableau.

**Paso 2: busque actualizaciones**

Como parte de su proceso de actualización, Tableau recrea y luego añade Inicio de Información de administración a su proyecto Información de administración.

Si ha trasladado o cambiado el nombre del libro de trabajo, se añade un _nuevo_ "Inicio de Información de administración" a su proyecto Información de administración. Puede verificar el nuevo libro de trabajo en el historial de revisiones por su fecha de modificación o de publicación.

**Paso 3: utilice el historial de revisiones para deshacer los cambios (opcional)**

Si no pudo mover o cambiar el nombre del libro de trabajo antes de que Tableau reemplazara Inicio de Información de administración, o si no le interesa la actualización, puede utilizar el historial de revisiones para revertir los cambios. Para obtener más información sobre el historial de revisiones, consulte [Trabajar con revisiones de contenido](https://help.tableau.com/current/pro/desktop/es-es/qs_revision_history.htm) en la Ayuda del usuario de Tableau.

**Paso 4: cree manualmente o traslade los cambios al Inicio de Información de administración más reciente**

Para que sus cambios se reflejen en el mismo libro de trabajo donde Tableau realiza cambios, debe seguir el procedimiento siguiente.

1. En la última versión del libro de trabajo Inicio de Información de administración puede realizar una de estas dos acciones, o ambas:
    
    - En la versión más reciente del libro de trabajo, realice manualmente los cambios que hizo en su versión del libro.
    - Exporte la hoja de su versión del libro de trabajo y guárdela en la última versión del libro de trabajo. Para obtener más información sobre la exportación de hojas, consulte [Exportar e importar hojas entre libros de trabajo](https://help.tableau.com/current/pro/desktop/es-es/copy_b_wkbks.htm#export-and-import-sheets-between-workbooks) en la Ayuda para usuarios de Tableau.
2. Trasladar o cambiar el nombre del último libro de trabajo de nuevo, para que cualquier nueva actualización que Tableau realice en Inicio de Información de administración no sobrescriba sus cambios.

## Consejos para la gestión de Información de administración

Aunque el proyecto de Información de administración funciona como cualquier otro proyecto de su sitio, Tableau recomienda tener en cuenta lo siguiente durante la administración del proyecto:

- **Mueva Inicio de Información de administración a una ubicación diferente.** Si planea hacer actualizaciones en Inicio de Información de administración, Tableau recomienda que 1) mueva el libro de trabajo a un proyecto diferente, o 2) cambie el nombre del libro de trabajo. Realizar una de estas acciones garantiza que los cambios se mantengan y no se sobrescriban con las actualizaciones periódicas que Tableau realiza automáticamente en el libro de trabajo. Para obtener más información, consulte [Obtener actualizaciones de Inicio de Información de administración](#updates).
- **Tenga cuidado al mover las fuentes de datos.** Si mueve las fuentes de datos de Información de administración fuera del proyecto de Información de administración, Tableau no podrá actualizarlas. Tableau también actualiza periódicamente las fuentes de datos. Para asegurarse de que se actualizan y los cambios se preservan, mantenga las fuentes de datos Permisos datos Eventos de TS, Usuarios de TS, Grupos, Contenido del sitio, Tiempos de carga de visualización, Rendimiento del trabajo, Permisos, Suscripciones y Tokens dentro del proyecto de Información de administración.
- **Designe otros usuarios para el proyecto, incluidos usuarios que no sean administradores, para que creen contenido y accedan a él.** Por ejemplo, puede permitir a un usuario crear nuevas vistas basadas en las fuentes de datos Permisos datos Eventos de TS, Usuarios de TS, Grupos, Contenido del sitio, Tiempos de carga de la visualización, Rendimiento del trabajo, Permisos, suscripciones y Tokens. Para obtener más información sobre el cambio de los permisos del proyecto, consulte [Configurar permisos](https://help.tableau.com/current/online/es-es/permissions.htm#setpermissions).