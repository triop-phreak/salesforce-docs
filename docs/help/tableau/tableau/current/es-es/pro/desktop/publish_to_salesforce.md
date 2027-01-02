---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f58da7c1ad32c492f7da285dfc23d04b6c8c0ef9060ebdd7b7c034bf721904b9
title: Publicar vistas en Salesforce
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/publish_to_salesforce.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/publish_to_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc849e9cc87711a427d5bb14fc4102c11bbca0905d54240b05c872ea62d9e18c
description: Publish Tableau views to a Salesforce CRM Analytics app or Lightning page.
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Publicar vistas en Salesforce

Traiga sus vistas de Tableau Server o Tableau Cloud directamente a su ecosistema de Salesforce mediante la publicación de vistas en una aplicación CRM Analytics o en una página de Salesforce Lightning.

Para obtener más información, consulte [Publicar contenido de Tableau en CRM Analytics](https://help.salesforce.com/s/articleView?id=sf.bi_publish_tableau_online.htm&language=en_US&type=5) en la Ayuda de Salesforce.

## Requisitos previos

Consulte una lista completa de [requisitos previos](https://help.salesforce.com/s/articleView?id=sf.bi_tableauviews_setup_prereq.htm&type=5) en la Ayuda de Salesforce, incluidas las licencias requeridas, la configuración de la cuenta y los permisos.

## Publicar una vista en Salesforce

Seleccione una o más vistas, incluidos dashboards, hojas e historias. Luego, elija un destino de una lista de aplicaciones de CRM Analytics a las que tenga acceso para editar o administrar.

1. Seleccione la vista que quiere publicar en Salesforce.

**Nota**: Puede seleccionar un máximo de 25 vistas a la vez para publicar en Salesforce.

3. En Acciones, seleccione Publicar en Salesforce.
4. Seleccione las credenciales de Salesforce que desea utilizar para la publicación.
5. Seleccione la aplicación de destino en la que quiera publicar. Solo puede ver las aplicaciones que puede editar o administrar con el usuario de Salesforce que inició sesión.
  
![Cuadro de diálogo Publicar en Salesforce que muestra la lista de aplicaciones entre las que puede elegir.](/tableau/current/es-es/pro/desktop/es-es/Img/publish-to-salesforce-dialog.png)  
9. Haga clic en Publicar.

## ¿Quién puede ver la vista publicada en Salesforce?

Cuando publica una vista en Salesforce, cualquier persona con acceso a la aplicación CRM Analytics seleccionada o a la página Lightning puede ver que el contenido existe. Sin embargo, solo aquellos que iniciaron sesión con los permisos existentes de Tableau pueden ver la vista.