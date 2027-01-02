---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c75d2de3b2d1226e95e30f10b47ce950a67672fd61b8d2bc9efe1d289b91dbcc
title: Use la aplicación de Tableau para Slack
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/slack_tableau.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/slack_tableau.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2aafacc4e9e8a8ba8bad8d0a2b69d1dad48542542f7e061a7bd4692392f916b4
description: Use the Tableau App for Slack to search, share, and receive notifications.
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Recibir notificaciones, buscar y compartir con la aplicación de Tableau para Slack

La aplicación de Tableau para Slack le permite trabajar y colaborar justo donde trabaja, en Slack. En Tableau 2023.1 o versiones posteriores, puede buscar vistas y libros de trabajo, y acceder fácilmente a su contenido de Tableau favorito y visto recientemente desde la aplicación de Tableau para Slack. La aplicación de Tableau para Slack también le permite ver instantáneas de visualizaciones, con enlaces a su sitio de Tableau para explorarlas en profundidad. Algunas funciones (como compartir y buscar contenido de Tableau desde Slack) aún no están disponibles en Tableau Server. Actualmente, los usuarios de Tableau Server pueden recibir notificaciones.

En Tableau 2021.3 y versiones posteriores, puede recibir notificaciones de Tableau en Slack para alertas basadas en datos, compartir actividad y menciones de comentarios. Si la notificación contiene una vista o un libro al que tiene acceso, la notificación también contendrá una instantánea de ellos.

Los administradores pueden conectar su sitio de Tableau a un espacio de trabajo de Slack para habilitar la aplicación de Tableau para Slack en toda su organización. Para obtener más información, consulte Integrar tableau con un espacio de trabajo de Slack en la ayuda de [Tableau Cloud](https://help.tableau.com/current/online/es-es/slack_admin.htm) o [Tableau Server](https://help.tableau.com/current/server/es-es/slack_admin.htm).

Después de que su administrador de Tableau conecte su sitio de Tableau a un espacio de trabajo de Slack:

1. Agregue la aplicación de Tableau para Slack.
2. Seleccione **Conectar a Tableau**.
3. Inicie sesión en su sitio de Tableau.
4. Autorice la aplicación seleccionando **Permitir**.

**Nota:** Para obtener información sobre privacidad, consulte la [Política de privacidad](https://www.salesforce.com/company/privacy).

## Buscar, compartir y acceder a los contenidos más recientes y favoritos de Slack

Desde la pestaña **Inicio** de la aplicación de Tableau para Slack, puede buscar vistas y libros de trabajo en su sitio de Tableau Cloud.

Una vez que haya encontrado el contenido de Tableau que está buscando, seleccione el nombre del contenido de Tableau para abrirlo directamente en Tableau o seleccione Compartir para enviar el contenido a un canal individual o de Slack. También puede escribir un mensaje personalizado para brindar contexto sobre el contenido de Tableau que está compartiendo.

![La ventana emergente Buscar en la aplicación de Tableau para Slack que muestra los resultados de dos libros de trabajo de Tableau.](/tableau/current/es-es/pro/desktop/es-es/Img/slack_search.png)

Seleccione **Compartir con instantánea** para incluir una vista previa (despliegue de enlace de Slack) del contenido de Tableau en su mensaje. Puede compartir una instantánea si el contenido de Tableau no contiene filtros que restrinjan el acceso a los datos (por ejemplo, seguridad a nivel de fila). La instantánea es visible para todas las personas con las que la comparte contenido, independientemente de su nivel de acceso.

![Un enlace de Tableau que se compartió en Slack, incluido el enlace desplegado con una imagen de vista previa del libro de trabajo y los detalles del libro de trabajo.](/tableau/current/es-es/pro/desktop/es-es/Img/slack_unfurl.png)

Además, sin salir de Slack, puede acceder al contenido de Tableau visto recientemente y a sus favoritos de Tableau. Desde la pestaña **Inicio** de la aplicación de Tableau para Slack, verá las cinco vistas o libros de trabajo de Tableau que visitó más recientemente. También puede acceder a cinco de sus vistas o libros de trabajo favoritos de Tableau.

Seleccione el nombre de la vista o libro de trabajo de Tableau para abrirlo directamente en Tableau, o seleccione el menú Más acciones (...) para compartir contenido de Tableau favorito o visto recientemente.

## Recibir notificaciones de Tableau en Slack

#### Comentarios

Reciba una notificación cuando le @mencionen en un comentario para que la conversación continúe. Para obtener más información, consulte [Comentar en vistas](https://help.tableau.com/current/pro/desktop/es-es/comment.htm).

![Una notificación de Slack que muestra que otro usuario lo mencionó en un comentario en Tableau.](/tableau/current/es-es/pro/desktop/es-es/Img/slack_mention.png)

#### Compartir

Vea cuándo un compañero de equipo le envía un activo de Tableau, como vistas, libros de trabajo y mucho más. Para obtener más información sobre cómo compartir contenido, consulte [Compartir contenido web](https://help.tableau.com/current/pro/desktop/es-es/shareworkbooks.htm).

![Una vista previa de Slack de un libro de trabajo de Tableau que se ha compartido con usted](/tableau/current/es-es/pro/desktop/es-es/Img/slack_share.png)

#### Alertas basadas en datos

Puede especificar un umbral para sus datos y recibir una alerta cuando se alcance. Para obtener más información, consulte [Enviar alertas basadas en datos desde Tableau Cloud o Tableau Server](https://help.tableau.com/current/pro/desktop/es-es/data_alerts.htm).

![Una notificación de Slack sobre un dashboard de Tableau que alcanzó un umbral definido ](/tableau/current/es-es/pro/desktop/es-es/Img/slack_dda.png)

## Administrar notificaciones de Tableau para Slack

El administrador de su sitio de Tableau puede habilitar o deshabilitar todas las notificaciones en el sitio. El administrador de Tableau y el administrador del espacio de trabajo de Slack integran su sitio de Tableau con Slack y controlan si los usuarios del sitio pueden recibir notificaciones. Si está habilitado y el administrador del sitio de Tableau permite las notificaciones, todos los usuarios del sitio pueden recibir notificaciones en Slack a través de la aplicación de Tableau para Slack. A veces, las preferencias de notificación no están disponibles porque el sitio tiene otras configuraciones configuradas que afectan las notificaciones.

Para controlar qué notificaciones aparecen en su espacio de trabajo de Slack, o para deshabilitar las notificaciones de Slack, en la parte superior de una página, haga clic en su imagen de perfil o iniciales y luego seleccione **Configuración de mi cuenta**.

![El menú Configuración de mi cuenta en Tableau](/tableau/current/es-es/pro/desktop/es-es/Img/useracct_menus_acct.png)

En Notificaciones, seleccione o anule la selección de **Slack** para comentarios, contenido compartido y alertas de datos.

![Preferencias de notificación de Slack, incluidas las menciones de comentarios, compartir y alertas de datos](/tableau/current/es-es/pro/desktop/es-es/Img/slack_notifysettings.png)

Seleccione Guardar cambios.

Para obtener más información, consulte **Modificar la configuración de notificaciones** en [Administrar la configuración de su cuenta](https://help.tableau.com/current/pro/desktop/es-es/useracct.htm).

## Obtener respuestas fiables conectando Slackbot al Protocolo de contexto de modelo (MCP) de Tableau

Después de conectar el Protocolo de contexto de modelo de Tableau (MCP) y Slackbot, puede preguntarle a Slackbot sobre sus datos en un lenguaje sencillo. El MCP de Tableau se basa en su contexto y datos, por lo que puede administrar su sitio de Tableau y hacer preguntas de seguimiento con Slackbot en mensajes de Slack, lienzos de Slack o cualquier otra herramienta conectada a Slackbot a través de MCP. Para obtener más información sobre el MCP de Tableau, consulte la [documentación del MCP de Tableau en GitHub](https://tableau.github.io/tableau-mcp/).

1. [Integrar Tableau con un espacio de trabajo de Slack](https://help.tableau.com/current/online/es-es/slack_admin.htm). Si Tableau y Slack ya están integrados, es posible que su administrador de Tableau deba [desconectar su sitio de Tableau de Slack](https://help.tableau.com/current/server/es-es/slack_admin.htm#disconnect-a-tableau-site-from-slack) y vuelva a conectarse para obtener las últimas actualizaciones.
2. [Agregar la aplicación de Tableau para Slack](https://slack.com/help/articles/202035138-Add-apps-to-your-Slack-workspace). Es posible que necesite un administrador de Slack para este paso.
3. Abra Slack y luego abra una conversación con Slackbot.
4. Haga clic en el botón Aplicaciones (conector) para confirmar que el MCP de Tableau está conectado.
5. Haga una pregunta a Slackbot sobre sus datos utilizando un lenguaje conversacional.

Una vez configurado el MCP de Tableau, intente hacer una pregunta a Slackbot, por ejemplo, “¿A qué fuentes de datos tiene acceso?” o “¿Qué información se puede generar a partir de mis datos de Tableau?”.

También puede crear habilidades que especifiquen los flujos de trabajo específicos de su empresa o las prácticas recomendadas para usar Tableau. Por ejemplo, cree una habilidad de Slackbot que genere un informe semanal agregando información de vistas, fuentes de datos y métricas de Tableau Pulse. Para obtener más información, consulte [Cómo usar Slackbot](https://slack.com/help/articles/202026038-How-to-use-Slackbot).

Para [usar el MCP de Tableau con Slackbot en varios sitios de Tableau](https://tableau.github.io/tableau-mcp/docs/configuration/mcp-config/authentication/oauth#hosted-tableau-mcp):

1. Desconecte Slack de su sitio de Tableau.
2. Inicie sesión en otro sitio de Tableau en Slack.
3. Vuelva a conectarse en Slackbot.