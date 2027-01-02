---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 31a6e947555f926d374ade7f64f764427d22384303c6fd562c6ead10e5e53359
title: Utiliser des révisions de contenu
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/qs_revision_history.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/qs_revision_history.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ad84af669ed583cd6efd9e37c6d16b97baada19d4f3da2ae968a95fac319565
description: Work with content revisions to view and restore previous versions.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Utiliser des révisions de contenu

Lorsque vous publiez un classeur ou une source de données, une version est enregistrée dans l’historique des révisions de Tableau Server et Tableau Cloud.Vous pouvez rétablir une version antérieure à tout moment.

## Autorisations requises pour l’historique des révisions

Pour accéder à l’historique des révisions, vous devez posséder le rôle sur le site Creator ou Explorer (peut publier), ainsi que des autorisations suivantes, selon le type de contenu : 

- Projet : Afficher et Enregistrer
- Classeurs dans le projet : Afficher, Enregistrer et Télécharger le classeur/Enregistrer sous
- Sources de données dans le projet : Afficher, Enregistrer et Télécharger la source de données

Pour les connexions virtuelles dans le projet, vous devez disposer d’un rôle sur le site Creator et des autorisations Afficher et Remplacer.Consultez « Utiliser une connexion virtuelle » dans l’aide de [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/dm_vconn_use.htm) ou de [Tableau Server](https://help.tableau.com/current/server/fr-ca/dm_vconn_use.htm) pour plus de détails.(Les connexions virtuelles nécessitent la gestion des données.Pour en savoir plus, consultez [À propos de la gestion des données](https://help.tableau.com/current/online/fr-ca/dm_overview.htm).)

## Publier votre contenu

Dans Tableau Desktop, cliquez sur Serveur > Publier le classeur ou Serveur > Publier la source de données.Apportez des modifications au classeur ou à la source de données et continuez la publication sur le même projet, avec le même nom.(Vous devrez confirmer que vous souhaitez écraser le contenu existant.)

Vous pouvez également enregistrer les révisions d’un classeur en modifiant et en enregistrant un classeur dans l’interface de création Web de Tableau Server et Tableau Cloud.

![Chemin de publication du classeur sur Tableau Server.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/revhistory_publish.png)

## Afficher l’historique des révisions

- Cliquez sur le menu Actions (**...**) pour un classeur ou une source de données, puis cliquez sur Historique des révisions.
    
    L’image suivante affiche l’historique des révisions d’un classeur.
    
    ![Une table de l’historique des révisions, comprenant le numéro de révision, le publicateur et la date de publication.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/revhistory_action.png)

## Gérer les révisions

### Afficher l’aperçu d’une révision de classeur

- Dans le menu Actions d’une révision (**..****.**), sélectionnez Prévisualiser.
    
    ![Menu contextuel d’une révision avec l’option de prévisualisation.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/revhistory_preview.png)
    
    Si un aperçu est disponible, il s’ouvre dans un nouvel onglet du navigateur.Pour les classeurs dont vous ne pouvez pas afficher un aperçu sur le serveur, par exemple les connexions de données OAuth, vous pouvez télécharger la révision et l’ouvrir dans Tableau Desktop.

### Télécharger une révision de classeur ou de source de données

1. Dans le menu Actions d’une révision (**..****.**), sélectionnez Télécharger.
    
    ![Menu contextuel d’une révision avec l’option de téléchargement.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/revhistory_download.png)
2. Ouvrez le fichier téléchargé dans Tableau Desktop.

### Ajouter des notes à une révision de classeur ou de source de données

Aidez les autres à comprendre les modifications apportées à un classeur ou à une source de données en ajoutant des notes à une révision.Tout utilisateur pouvant accéder à l’historique des révisions peut ajouter des notes à une révision.Vous n’avez pas besoin d’être le propriétaire du classeur ou de la source de données pour ajouter des notes.

1. Dans le menu Actions d’une révision (**.****.****.**), sélectionnez Mettre à jour les notes.
    
    ![Menu contextuel d’une révision avec l’option de mise à jour des notes.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/revhistory_notes.png)
2. Entrez vos notes sur cette révision.
3. Sélectionnez Mettre à jour.

### Restaurer une révision de classeur

- Dans l’historique des révisions, sélectionnez une révision, puis cliquez sur Restaurer.
    
    ![Option permettant de restaurer une révision précédente du classeur.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/revihistory_restore.png)
    
    La version restaurée devient la version actuelle.
    
    **Remarque :** Si une révision ne peut pas être restaurée directement sur le serveur, téléchargez la révision, ouvrez-la dans Tableau Desktop, puis publiez-la à nouveau.

### Restauration de classeurs nécessitant des informations d’identification de la base de données

Si un classeur utilise une connexion en direct et que vous êtes invité à fournir un nom d’utilisateur et un mot de passe, vous avez la possibilité d’intégrer les informations d’identification pour la connexion.Si le classeur utilise une source de données avec plusieurs connexions, vous devrez peut-être fournir des informations d’identification pour chaque connexion.

Si un classeur utilise des extraits de données avec des actualisations programmées et des données d’identification intégrées, vous devrez modifier la connexion de données et fournir des informations d’identification.

### Restaurer une révision de source de données

Pour diverses raisons (par exemple, parce que les extraits sont souvent associés à des programmations d’actualisation), une révision précédente d’une source de données n’inclura pas l’extrait tel qu’il a été publié à ce moment.Pour restaurer l’extrait, vous pouvez télécharger la révision précédente de la source de données (au format .tdsx), l’ouvrir dans Tableau Desktop et republier l’extrait.

Pour plus d’informations, consultez [Modifications et suppressions de données](#data-changes) sous [Problèmes potentiels liés à l’historique des révisions](#more-notes).

1. Connectez-vous à l’environnement d’édition Web de Tableau Server ou Tableau Cloud, accédez à la source de données et ouvrez son historique des révisions.
2. Dans le menu Actions d’une révision (**...**), cliquez sur Télécharger .
    
    ![Capture d’écran du menu de téléchargement](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/revhistory_download.png)
3. Ouvrez le fichier téléchargé dans Tableau Desktop, puis republiez-le avec le même nom, au même emplacement sur votre site Tableau Server ou Tableau Cloud (en confirmant l’écrasement de la version existante).
    
    La version téléversée devient la version actuelle.

### Supprimer une révision de classeur ou de source de données de l’historique

1. Dans le menu Actions d’une révision (**...**), cliquez sur Supprimer.
    
    La liste d’historiques des révisions se met à jour pour indiquer qu’une révision a été supprimée.
    
    ![Une table de l’historique des révisions pour un classeur nommé « Prévision ».](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/revhistory_deleted.png)

## Problèmes potentiels liés à l’historique des révisions

### Remplacement de contenu portant le même nom

Si un auteur différent publie sur un classeur ou une source de données du même nom, l’auteur le plus récent devient le propriétaire du contenu et peut voir l’intégralité de son historique des révisions.

### Modifications et suppressions de données

- Les classeurs et les sources de données sont téléchargés avec la dernière configuration de leur extrait ou connexion de données.Si le modèle de données ou la connexion de données a changé entre les révisions, il vous faudra peut-être mettre à jour le classeur téléchargé ou la source de données téléchargée.
- Les révisions des classeurs et des sources de données utilisant des fichiers .xls ou .csv sont enregistrées avec un extrait de ces données.
- Les révisions sont enregistrées pour les fichiers .hyper avec une connexion directe.Les révisions ne sont pas enregistrées pour les extraits.
- Lorsque vous supprimez un classeur ou une source de données d’un site, toutes les révisions sont également supprimées.

### Activation et désactivation de l’historique des révisions

Dans Tableau Server, les administrateurs de serveur peuvent désactiver l’historique des révisions pour des sites spécifiques.

Si l’historique des révisions a été activé puis désactivé, les révisions enregistrées sont conservées, et les nouvelles versions écrasent la dernière version.Si l’historique des révisions est ensuite réactivé, la numérotation de version commence à partir de la dernière révision enregistrée.

Si vous êtes un administrateur Tableau Server, consultez [Permettre aux utilisateurs d’activer l’historique des révisions](https://help.tableau.com/current/server/fr-ca/revision_history_maintain.htm "Ouvre l’article connexe dans un nouvel onglet de navigateur") pour en savoir plus sur les paramètres d’historique des révisions.