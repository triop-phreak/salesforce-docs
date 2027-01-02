---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5e1659da3f7dd1cb46104c95b4d40a7d630e9cc4bf0d39633d76f6c7e5b3dad
title: Comentar en vistas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/comment.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/comment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a7dab837584b071e5e1ae1b1a380cd67b3019db2d0227b9c5e82587fd3c6401
description: Add comments on views and @mention other users to share data discoveries.
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Comentar en vistas

Los comentarios le permiten compartir una conversación sobre descubrimientos de datos con otros usuarios de Tableau Server o Tableau Cloud.

**Consejo:** para conservar los comentarios al volver a publicar un libro de trabajo, asegúrese de utilizar los mismos nombres de libro de trabajo y de vista.

## Añadir comentarios

1. En la barra de herramientas situada encima de una vista, haga clic en el botón Comentarios.
    
    ![Barra de herramientas con el cursor sobre el icono para agregar o ver comentarios.](/tableau/current/es-es/pro/desktop/es-es/Img/comment_toolbar_highlight.png)
2. En el panel Comentarios de la derecha, escriba sus comentarios.
3. Si desea notificar a otras personas sobre el comentario, incluya una @mención. La búsqueda de @mención muestra un máximo de diez usuarios, en orden alfabético. Si tiene problemas para localizar a alguien, intente buscar un nombre de usuario en lugar de un nombre para mostrar, como jjohnson en lugar de Jane Johnson.
    
    ![Campo para agregar el nombre de una persona a mencionar en un comentario.](/tableau/current/es-es/pro/desktop/es-es/Img/comment_mention.png)
4. Si ha filtrado la vista, haga clic en el icono de instantánea ![Icono de instantánea de comentario representado por un gráfico de barras con un clip en la esquina.](/tableau/current/es-es/pro/desktop/es-es/Img/comment_snapshot_icon.png) para compartir una imagen interactiva que resalte los datos que está describiendo.
    
    **Nota:** El icono de instantánea no aparece si la vista está [filtrada por un usuario](https://help.tableau.com/current/pro/desktop/es-es/publish_userfilters.htm), de modo que se protegen los datos seguros.
5. Haga clic en Publicar.
    
    ![Vista de panel de un hilo de comentarios entre dos usuarios sobre puntos de datos en un gráfico de barras.](/tableau/current/es-es/pro/desktop/es-es/Img/comments_pane.png)
6. Para filtrar una vista y ver una instantánea de datos en detalle, sitúe el cursor sobre la imagen en miniatura y haga clic en Ver.
    
    ![Vista de panel de una instantánea de comentario sobre un gráfico de barras.](/tableau/current/es-es/pro/desktop/es-es/Img/comments_pane_view_snapshot.png)
    
    La persona que ha mencionado recibirá una notificación sobre su comentario. Las notificaciones pueden llegar por correo electrónico, en el centro de notificaciones de la aplicación de Tableau o en la aplicación Tableau para Slack si el sitio está conectado a un espacio de trabajo de Slack. Para obtener más información, consulte [Administrar la configuración de su cuenta](https://help.tableau.com/current/pro/desktop/es-es/useracct.htm "#change-notification-settings") y [Recibir notificaciones, buscar y compartir con la aplicación de Tableau para Slack](https://help.tableau.com/current/pro/desktop/es-es/slack_tableau.htm).

## Eliminar comentarios

Si un comentario es innecesario o inexacto, puede eliminarlo rápidamente. Basta con hacer clic en la X de la esquina superior derecha.

![Comentario con el icono X para eliminar el comentario resaltado.](/tableau/current/es-es/pro/desktop/es-es/Img/comment_delete.png)

Puede eliminar un comentario si lo creó, es el propietario de contenido, un líder de proyecto con un rol en el sitio adecuado o un administrador. Para obtener información sobre los roles en el sitio necesarios para el acceso completo de líder de proyecto, consulte [Administración de nivel de proyecto](https://help.tableau.com/current/online/es-es/projects.htm#project-admin "El enlace abre el artículo en una nueva pestaña del navegador.") en la ayuda de Tableau Cloud.