---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bcb406bca955535f91f1e1a6ddb9d7a3a26af18d0dc00c9ab7a0b1acc904c66b
title: Utilisateur non valide (SharePoint ou C#)
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/trusted_auth_trouble_invaliduser.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/trusted_auth_trouble_invaliduser.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4dc2bac8a15ccf1a6327725d383c8d3b22ec98796aaf8196d18ae8592c29064d
description: Resolve the Invalid User error in SharePoint or C# trusted authentication.
---
[Passer au contenu principal](#main-content)

# Utilisateur non valide (SharePoint ou C#)

Vous pouvez rencontrer cette erreur si vous avez configuré Tableau Server pour l’authentification de confiance.

L’exemple de code pour le fichier .dll SharePoint référence la requête GET suivante :

SPContext.Current.Web.CurrentUser.Name

La requête ci-dessus renvoie le nom d’affichage de l’utilisateur Windows Active Directory actuel. Si vous souhaitez utiliser l’identifiant de connexion, vous devez modifier le code comme suit :

SPContext.Current.Web.CurrentUser.LoginName

Après avoir effectué la modification, recompilez le fichier .dll SharePoint.