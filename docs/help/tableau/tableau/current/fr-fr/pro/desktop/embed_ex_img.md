---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5129076455f354562e7c40153cd1effcddcbaf8a0ddef0c9634b7057e3f72ee3
title: Intégrer des images de vues Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/embed_ex_img.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/embed_ex_img.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7da581bde50ff687ffd0e58383079e45396a3ad3808cdfdc42cfbc6d83bc729e
description: Embed a non-interactive image of a Tableau Server view into a webpage.
products:
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Intégrer des images de vues Tableau Server

En plus d’intégrer une vue dans une balise `<script>` ou `<iframe>`, vous pouvez intégrer la vue en tant qu’image. Lorsque vous intégrez une image, la vue n’est pas interactive. Toutefois, elle est mise à jour lors de chaque rechargement intégral de la page et affiche alors les données les plus récentes.

**Remarque :** cette approche ne fonctionne que si l’utilisateur accédant à l’image intégrée dispose d’une session de navigateur Web active avec Tableau Server et s’il est connecté à l’aide d’Active Directory.

1. Accédez à la page dans laquelle vous souhaitez intégrer l’image.
2. Modifiez la page et ajoutez une balise `<img>` où la source est l’URL que vous obtenez lorsque vous cliquez sur Partager dans une vue, puis sur Copier le lien. Par exemple :
    
    <img src="http://tableauserver/views/Date-Time/DateCalcs.png" 
    width="900" height="700">