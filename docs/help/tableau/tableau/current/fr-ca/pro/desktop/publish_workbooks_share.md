---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 422c5ab29a7aa8af1d4c41a9c7a6e477751bd204ed2aa8bf72d72d9905d8b4bf
title: Procédure simple de publication d’un classeur
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/publish_workbooks_share.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/publish_workbooks_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bae12cb29e95ab4c80476e3449161bbdf1baf4bc52a87b24aeeec89274e01741
description: Simple steps to publish a workbook to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Procédure simple de publication d’un classeur

Lorsque vous souhaitez partager un classeur avec vos collègues, vous pouvez le publier sur Tableau Server ou Tableau Cloud quelques clics simples. D’autres personnes peuvent alors le visualiser, interagir avec lui et même le modifier si leurs autorisations serveur le permettent.

Avant de publier votre classeur, vérifiez les points suivants :

- Nom du serveur et mode de connexion. Si votre entreprise utilise Tableau Cloud, vous pouvez cliquer sur le lien Connexion rapide.
- Toute recommandation de publication que votre administrateur Tableau peut proposer, par exemple le nom du projet sur lequel publier.

## Publier votre classeur

1. Avec le classeur ouvert dans Tableau Desktop, cliquez sur le bouton Partager dans la barre d’outils.
    
    ![Icône Partager - Cliquez pour partager votre classeur sur le serveur.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/share_button.png)
    
    Si vous n’êtes pas déjà connecté à Tableau Server ou Tableau Cloud, connectez-vous. Si vous n’avez pas encore de site, vous pouvez en créer un sur Tableau Cloud.
2. Dans la boîte de dialogue Publier le classeur, sélectionnez le projet sur lequel publier.
3. Nommez le classeur selon que vous en créez un nouveau ou que vous publiez sur un classeur existant.
4. Dans Sources de données, sélectionnez Modifier. Pour Authentification, sélectionnez Accorder un accès d’actualisation ou Intégrer le mot de passe.
    
    Pour certaines connexions de données, une seule option d’authentification s’affiche. Si Aucun s’affiche, laissez-le tel quel.
    
    ![](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/publish-workbook-manage-datasources.png)
5. Cliquez sur Publier.
    
    S’il s’agit de votre première publication d’un classeur, vous pouvez effectuer un test sur le serveur et corriger tous les défauts avant d’informer les autres utilisateurs que le classeur est disponible.

Pour plus d’informations, consultez ces rubriques :

- [Procédure complète de publication d’un classeur](https://help.tableau.com/current/pro/desktop/fr-ca/publish_workbooks_howto.htm)
- [Publier une source de données](https://help.tableau.com/current/pro/desktop/fr-ca/publish_datasources.htm)
- [Définir les informations d’identification pour accéder à vos données publiées](https://help.tableau.com/current/pro/desktop/fr-ca/publishing_sharing_authentication.htm)

## Informer les autres utilisateurs que le classeur est disponible sur le serveur

1. Assurez-vous que vos collègues peuvent accéder au site et au projet sur lesquels vous avez publié.
2. Envoyez-leur [un lien direct vers votre classeur](https://help.tableau.com/current/pro/desktop/fr-ca/shareworkbooks.htm).
3. Une fois qu’ils se sont connectés, le classeur s’ouvre à des fins de visualisation, d’interaction ou de modification.