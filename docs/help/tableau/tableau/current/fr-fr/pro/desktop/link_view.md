---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0399e60b61e7f4d11ac2b8679e83b152f491a7a5446d1e1a6af2a6c922f25bfb
title: Créer un lien vers le fichier PNG, PDF ou CSV d’une vue
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/link_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/link_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19506d659ef13dfdf1731580052d4425e4b532c1463d81bdbe532edda733de75
description: Link to PNG, PDF, or CSV versions of a view for sites that don't support embedding.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Créer un lien vers le fichier PNG, PDF ou CSV d’une vue

**Remarque :** pour télécharger dans ces formats plutôt que de créer un lien, consultez [Télécharger des vues et des classeurs](https://help.tableau.com/current/pro/desktop/fr-fr/export.htm) ou, si vous utilisez Tableau Desktop, consultez [Exporter des vues](https://help.tableau.com/current/pro/desktop/fr-fr/save_export_image.htm) et [Exporter des données](https://help.tableau.com/current/pro/desktop/fr-fr/save_export_data.htm).

Si vous travaillez avec un site Web ou une application ne prenant pas en charge les [vues Tableau intégrées interactives](https://help.tableau.com/current/pro/desktop/fr-fr/embed.htm), vous pouvez créer un lien vers les versions PNG ou PDF de ces vues.

Si vous êtes familier avec les scripts, vous pouvez également utiliser des liens pour convertir automatiquement plusieurs vues en des fichiers PNG, PDF ou même CSV. Les fichiers résultants peuvent être partagés avec des personnes n’ayant pas de compte Tableau Cloud ou Tableau Server, intégrés dans des présentations ou archivés pour référence future.

Lorsque vous créez un lien vers l’un de ces formats, ils chargent toujours les données les plus récentes disponibles sur le serveur. Gardez à l’esprit que les fichiers CSV des tableaux de bord n’ont un lien qu’avec une seule feuille, celle dont le titre vient en premier dans l’ordre alphabétique.

1. Avec l’aide d’un propriétaire de contenu ou d’un administrateur de site Tableau, vérifiez que votre public dispose d’une [autorisation pour accéder au contenu](https://help.tableau.com/current/online/fr-fr/permissions.htm). (Si vous utilisez un script pour traiter plusieurs fichiers, il vous faut seulement l’accès.)
    - Pour des liens vers des fichiers PNG et PDF, les utilisateurs ont besoin de l’autorisation Télécharger l’image/le PDF.
    - Pour des liens vers des fichiers CSV, les utilisateurs ont besoin de l’autorisation Télécharger les données résumées.
2. Remplacez la fin de l’URL du navigateur d’une vue par l’extension de fichier appropriée.
    
    Par exemple, modifiez `http://<servername>/#/views/<workbook>/sheet**?:iid=7**` en `http://<servername>/#/views/<workbook>/sheet**.png**`
3. Pour filtrer une vue, ajoutez un point d’interrogation après l’extension de fichier, suivie des [paramètres d’URL](https://help.tableau.com/current/pro/desktop/fr-fr/embed_structure.htm#Adding) qui reflètent la structure des données de la vue.
    
    Par exemple, modifiez `http://<servername>/#/views/<workbook>/sheet.png` en `http://<servername>/#/views/<workbook>/sheet.png**?Region=South&Department=Sales**`