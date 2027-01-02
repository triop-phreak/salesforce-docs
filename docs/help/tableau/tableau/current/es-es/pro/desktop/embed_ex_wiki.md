---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5909a6a0370ae96ef7a531d2e3c74ca1a6874f33baa981ccde3f8f8c38b15bec
title: Incrustar vistas en wikis
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/embed_ex_wiki.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/embed_ex_wiki.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7b8dd58727ce143aa1ebe8890e83008617682b765034907b89a82098e0ab18d
description: Embed a Tableau view into a wiki page using an iframe tag.
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Incrustar vistas en wikis

Puede incrustar fácilmente una vista en un wiki u otra página Web simplemente al colocar la vista dentro de una categoría `<iframe>`.

1. Navegue a la página wiki en la que desea incrustar una vista.
2. Edite la página y añada una `<iframe>` en la que el origen sea la URL que obtiene al hacer clic en Compartir en una vista y, a continuación, en Copiar enlace. Por ejemplo:
    
    <iframe src="http://myserver/views/Date-Time/DateCalcs?:embed=yes&:toolbar=no" 
    width="800" height="600"></iframe>
3. Guarde los cambios.
    
    Si utiliza Tableau Server y tanto este como la wiki están configurados para utilizar Active Directory para autenticar a los usuarios de forma automática, estos verán la vista inmediatamente. En caso contrario, se les pedirá que inicien sesión para poder ver la vista.
    
    ![Una página de inicio de sesión de Tableau con campos para nombre de usuario y contraseña.](/tableau/current/es-es/pro/desktop/es-es/Img/embedded14.png)