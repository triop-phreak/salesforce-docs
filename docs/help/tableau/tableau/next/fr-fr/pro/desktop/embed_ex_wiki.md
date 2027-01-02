---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b786a0ac63b0fbb1de794b60adce3112af1093f0116b0b6af8cf5f2f795bad51
title: Intégrer des vues dans des wikis
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/pro/desktop/embed_ex_wiki.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-fr/embed_ex_wiki.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb175793caf8917e86ed186f01c83b844bda18d4a271674aa90006705e4d0677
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
    
    ![Une page de connexion Tableau avec des champs pour le nom d’utilisateur et le mot de passe.](/tableau/next/fr-fr/pro/desktop/fr-fr/Img/embedded14.png)