---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c62e8570af9e3ce6996b2820a770b23a01ff80250f57e4a379b7a4b51695b39a
title: Utiliser une connexion virtuelle
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/dm_vconn_use.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/dm_vconn_use.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 81c6d4c81491012cf2e4a67c6576777290db231c429053d33834041a958d175a
description: Connect to, edit, and manage revisions of a published virtual connection.
products:
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Utiliser une connexion virtuelle

Une fois qu’une connexion virtuelle est publiée et que les autorisations sont définies, les utilisateurs peuvent se connecter aux données de la même manière qu’ils accèdent à toutes les données dans Tableau. Lorsque vous devez modifier une connexion virtuelle ou la stratégie de données dans la connexion, par exemple, lorsque le schéma sous-jacent change, il vous suffit d’ouvrir la connexion dans l’éditeur de connexion virtuelle, d’apporter vos modifications et d’enregistrer ou de publier les mises à jour. Vous pouvez également remplacer une source de données existante dans un classeur par une connexion virtuelle.

## Se connecter à une connexion virtuelle

Pour la création Web dans Tableau Cloud ou Tableau Server :

1. Dans la page Accueil ou Explorer, cliquez sur Nouveau.
2. Sélectionnez le type de contenu que vous souhaitez créer : classeur, flux ou source de données publiée.
3. Dans le menu déroulant Se connecter aux données > Sur ce site > Type de contenu, sélectionnez Connexions virtuelles.
4. Sélectionnez le nom de la connexion et cliquez sur Connexion.

Pour Tableau Desktop et Tableau Prep :

1. Dans le volet Connexion, sous Rechercher des données, cliquez sur Tableau Server.
2. Saisissez le nom du serveur et cliquez sur Connexion ou cliquez sur Tableau Cloud.
3. Entrez l’information demandée.
4. Dans la boîte de dialogue Rechercher des données, dans le menu déroulant Type de contenu, sélectionnez Connexions virtuelles.
5. Sélectionnez le nom de la connexion et cliquez sur Connexion.

**Remarque :** il n’est pas nécessaire de saisir les identifiants lorsque vous vous connectez à l’aide d’une connexion virtuelle. Les identifiants pour accéder aux données sont intégrés dans la connexion.

## Modifier une connexion virtuelle ou une stratégie de données

Lors de la modification d’une connexion virtuelle publiée, la connexion reste disponible pour les utilisateurs dans son état publié actuel. Pour plus d’informations, consultez [Publier une connexion virtuelle et définir des autorisations](https://help.tableau.com/current/server-linux/fr-ca/dm_vconn_publish_save.htm).

Pour modifier une connexion, accédez-y depuis la page Explorer. Notez que, même si les identifiants pour la base de données sont intégrés dans la connexion, seuls les utilisateurs disposant de ces identifiants peuvent apporter des modifications à une connexion virtuelle.

1. Dans le menu déroulant, sélectionnez Toutes les connexions virtuelles, puis sélectionnez la connexion que vous souhaitez modifier.
2. Cliquez sur Modifier la connexion virtuelle.
3. Saisissez l’information demandée pour vous connecter. Pour modifier une connexion, vous devez entrer les identifiants requis pour accéder aux données.
4. Cliquez sur Connexion.
5. Dans l’éditeur de connexion virtuelle, apportez vos modifications, puis enregistrez un brouillon ou publiez la connexion.

### Répondre aux changements de schéma sous-jacents

Lorsque le schéma sous-jacent d’une connexion virtuelle change (par exemple, une table est ajoutée ou supprimée, ou une colonne est ajoutée ou renommée), vous devez modifier la connexion virtuelle de manière à refléter les modifications apportées au schéma, puis republier la connexion. (Si la connexion comporte des extraits, n’oubliez pas d’actualiser les extraits.) De cette façon, vous pouvez ajouter ou modifier les tables, les colonnes et les stratégies dans la connexion avant que les nouvelles données ne soient exposées à tous les utilisateurs.

## Travailler avec l’historique des révisions de la connexion virtuelle

Lorsque vous publiez une connexion virtuelle, une version est enregistrée dans l’historique des révisions pour Tableau Cloud ou Tableau Server. Vous pouvez rétablir une version antérieure à tout moment.

Pour accéder à l’historique des révisions, vous devez disposer d’un rôle de site Creator et des autorisations Afficher et Remplacer.

Pour voir l’historique des révisions de la connexion virtuelle, cliquez sur le menu des actions (. . .) de la connexion virtuelle, puis cliquez sur Historique des révisions.

![Le menu des actions avec l’historique des révisions mis en surbrillance](/tableau/current/fr-ca/server-linux/fr-ca/Img/dm_vconn_rev_hist_menu.png)

### Restaurer ou supprimer une révision de connexion virtuelle

Pour restaurer une révision de connexion virtuelle, sélectionnez une révision, puis cliquez sur Ouvrir. Vous êtes ensuite invité à supprimer la version existante de la connexion. Lorsque vous cliquez sur Supprimer et continuer, la révision que vous avez sélectionnée devient la version actuelle de la connexion.

![La boîte de dialogue « Ouvrir la révision » avec « Abandonner et continuer » en surbrillance.](/tableau/current/fr-ca/server-linux/fr-ca/Img/dm_vconn_rev_hist_replace.png)

Pour supprimer une révision, à partir du menu des actions de la révision (. . .), cliquez sur Supprimer.

![Le menu d’actions d’une révision avec « Supprimer… » en surbrillance.](/tableau/current/fr-ca/server-linux/fr-ca/Img/dm_vconn_rev_hist_del.png)

## Remplacer une source de données existante dans un classeur par une connexion virtuelle

Pour la création Web dans Tableau Cloud ou Tableau Server :

1. Téléchargez le classeur. Pour plus d’information, consultez [Télécharger des vues et des classeurs.](https://help.tableau.com/current/pro/desktop/fr-ca/export.htm) dans l’Aide de Tableau Desktop.
2. Dans Tableau Desktop, ouvrez le classeur et remplacez sa source de données existante par une connexion virtuelle. Pour plus d’information, consultez [Remplacer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_replace.htm) dans l’Aide de Tableau Desktop.
3. Dans Tableau Desktop, téleversez le classeur sur votre site Tableau Cloud ou Tableau Server. Pour plus d’information, consultez [Téléversez des classeurs sur un site Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/upload.htm) dans l’Aide de Tableau Desktop.
4. Dans Tableau Cloud ou Tableau Server, cliquez sur Publier pour enregistrer vos modifications sur le serveur.

Pour Tableau Desktop :

1. Ouvrez le classeur et remplacez sa source de données existante par une connexion virtuelle. Pour plus d’information, consultez [Remplacer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_replace.htm) dans l’Aide de Tableau Desktop.
2. Republiez le classeur. Pour plus d’information, consultez [Procédure simple de publication d’un classeur](https://help.tableau.com/current/pro/desktop/fr-ca/publish_workbooks_share.htm) dans l’Aide de Tableau Desktop.

## Qui peut le faire?

Pour utiliser une connexion virtuelle, vous devez être un administrateur de serveur, un Administrateur de site - Creator ou un utilisateur Creator.

Pour modifier une connexion virtuelle ou une stratégie de données, vous devez

- avoir des informations d’identification à la base de données à laquelle la connexion virtuelle se connecte, et
- être un administrateur de serveur ou de site, ou avoir le rôle Creator.

Pour migrer du contenu existant afin d’utiliser une connexion virtuelle, vous devez

- être un administrateur de serveur ou de site, ou
- être un utilisateur Creator qui est également le propriétaire de la source de données.