---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 653a3e69efe9a4cad137e2e321bf226ff18275430a5caff27a917c9a899ae15e
title: Intégrer des vues dans des wikis
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/embed_ex_wiki.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/embed_ex_wiki.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e2bc578aec8226901c1a7778f1402bf94d29c74c2dcf3998c120590178582c9
description: Embed a Tableau view into a wiki page using an iframe tag.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Intégrer des vues dans des wikis

Vous pouvez facilement intégrer une vue dans un wiki ou une autre page Web. Pour ce faire, il vous suffit d’insérer la vue dans une balise `<iframe>`.

1. Accédez à la page wiki dans laquelle vous souhaitez intégrer une vue.
2. Modifiez la page et ajoutez un `<iframe>` où la source est l’URL que vous obtenez lorsque vous cliquez sur Partager dans une vue, puis cliquez sur Copier le lien. Par exemple :
    
    <iframe src="http://myserver/views/Date-Time/DateCalcs?:embed=yes&:toolbar=no" 
    width="800" height="600"></iframe>
3. Enregistrez vos modifications.
    
    Si vous utilisez Tableau Server et que celui-ci et le wiki sont configurés pour utiliser Active Directory de manière à authentifier automatiquement les utilisateurs, ces derniers verront immédiatement la vue. Sinon, les utilisateurs seront invités à s’authentifier sur le serveur avant de pouvoir voir la vue.
    
    ![Une page de connexion Tableau avec des champs pour le nom d’utilisateur et le mot de passe.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/embedded14.png)