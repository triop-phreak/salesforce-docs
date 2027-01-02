---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04a732d66fffa2aefe32d83ea759997e43106d0f27a292ef72fb4d94c09eee0b
title: Incrustar vistas en wikis
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/pro/desktop/embed_ex_wiki.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/es-es/embed_ex_wiki.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82adeaa47c02e51ef39c13071994a00b8af49e8dea369f5026c9c3748bac4ecb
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
    
    ![Una página de inicio de sesión de Tableau con campos para nombre de usuario y contraseña.](/tableau/next/es-es/pro/desktop/es-es/Img/embedded14.png)