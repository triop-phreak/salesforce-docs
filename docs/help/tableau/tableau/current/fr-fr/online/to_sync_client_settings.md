---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e0850377739457720b5a8ff818399b34cf70b136e67cd24606666645ebbb93ae
title: Mettre à jour les informations de connexion Bridge
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_sync_client_settings.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_sync_client_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9bede3e81906463fd2ed3e8744a0ff4b06b74d5891a0e53694653a8d93e03fc0
description: Update connection information for Tableau Bridge data sources.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Mettre à jour les informations de connexion Bridge

Cette rubrique décrit comment un propriétaire de source de données peut mettre à jour les informations de connexion d’une source de données qui se connecte aux données de réseau privé.

**Remarque :** pour plus d’informations sur les informations de connexion pour les connexions virtuelles, consultez [Créer une connexion virtuelle](https://help.tableau.com/current/online/fr-fr/dm_vconn_create_conn.htm).

## Intégrer ou mettre à jour des informations d’identification de la base de données

Pour que les requêtes en direct et les actualisations programmées s’exécutent comme prévu, les sources de données requérant une authentification utilisateur doivent utiliser les informations d’identification de base de données intégrées avec la source de données.

Vous pouvez intégrer les informations d’identification de base de données pour votre source de données de l’une des deux façons suivantes : 1) au moment de la publication depuis Tableau Desktop ou 2) après la publication depuis l’onglet Connexion de la source de données dans Tableau Cloud. La procédure ci-dessous décrit comment intégrer les informations d’identification pour la base de données sur Tableau Cloud. Pour plus d’informations sur l’intégration des informations d’identification pour la base de données dans Tableau Desktop, consultez [Définir les informations d’identification pour accéder à vos données publiées](https://help.tableau.com/current/pro/desktop/fr-fr/publishing_sharing_authentication.htm).

1. Connectez-vous à Tableau Cloud et accédez à votre source de données.
2. Dans le volet Source de données, cliquez sur l’onglet Connexions.
3. Cochez la case en regard de la connexion, cliquez sur le menu Actions, puis sélectionnez Modifier la connexion.
4. Dans la boîte de dialogue Modifier la connexion, entrez les informations d’identification pour la base de données requises pour accéder aux données, puis cliquez sur Enregistrer.

### Intégrer ou mettre à jour les informations d’identification de la base de données pour les anciennes programmations Bridge

Si vous utilisez les **anciennes programmations Bridge** pour actualiser vos sources de données, vous devez intégrer les informations d’identification pour la base de données dans les informations de connexion du client Bridge. Cette tâche doit être effectuée même si vous avez intégré les informations d’identification pour la base de données au moment de la publication sur Tableau Desktop.

1. Ouvrez la barre d’état système Windows et cliquez sur l’icône Bridge pour ouvrir le client.
2. Pointez sur la source de données et cliquez sur l’icône **Modifier** (![](/tableau/current/fr-fr/online/fr-fr/Img/to_sync_edit_icon.png)) qui apparaît.
3. Dans la boîte de dialogue, entrez les informations d’identification pour la base de données requises pour accéder aux données, puis cliquez sur **Enregistrer**.

## Modifier le chemin d’accès du fichier pour une source de données

Dans certains cas, vous devrez peut-être mettre à jour l’emplacement du fichier auquel le client fait référence dans les cas suivants :

- **L’emplacement du fichier source a changé**
- **La source de données a été publiée depuis un lecteur mappé :** si un client utilisé pour effectuer dune actualisation s’exécute en mode Service et que la source de données a été publiée depuis un lecteur mappé, le chemin d’accès du fichier référencé par le client doit être mis à jour de manière à utiliser le chemin d’accès UNC complet. Le compte de services Windows sous lequel le client s’exécute doit également avoir un accès à l’emplacement du chemin d’accès UNC du fichier. Tableau recommande vivement que les clients s’exécutant en mode Application référencent également le chemin d’accès UNC pour leurs sources de données basées sur des fichiers.

Si vous utilisez des programmations d’actualisation Bridge, vous pouvez modifier le chemin du fichier de source de données pour utiliser le chemin UNC (Universal Naming Convention) complet en procédant comme suit :

1. Téléchargez la source de données depuis Tableau Cloud.
2. Lancez Tableau Desktop.
3. Ouvrez le classeur ou la source de données publiée.
4. Accédez à l’onglet Sources de données..
5. Cliquez avec le bouton droit sur le nom de la source de données, puis sélectionnez Modifier la connexion.
6. Dans la fenêtre du navigateur de fichiers et dans le champ Chemin d’accès au fichier, saisissez le chemin UNC du fichier. Par exemple: \\\\nom\_serveur\\datasource.xls.
7. Sélectionnez Serveur > Publier la source de données et publiez la source de données.

Vous pouvez vérifier que le chemin UNC est reconnu pour la source de données dans Tableau Desktop, en cliquant avec le bouton droit sur la source de données et en sélectionnant Propriétés.

### Modifier le chemin d’accès du fichier pour une (ancienne) programmation

Si vous avez utilisé l’**ancienne programmation Bridge** pour l’actualisation, l’emplacement du fichier est enregistré avec la source de données.

Vous pouvez utiliser la procédure suivante ci-dessous pour modifier le chemin d’accès sur le fichier de la source de données.

1. Ouvrez la barre d’état système Windows et cliquez sur l’icône Bridge pour ouvrir le client.
2. Pointez sur la source de données et cliquez sur l’icône **Modifier** (![](/tableau/current/fr-fr/online/fr-fr/Img/to_sync_edit_icon.png)) qui apparaît.
    
    ![Données de la bibliothèque avec icônes de modification et de calendrier.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_client_editpath.png)
3. Dans la boîte de dialogue, entrez les informations d’emplacement du chemin d’accès, puis cliquez sur Enregistrer.
    
    ![Une boîte de dialogue comportant un champ de saisie du chemin d’accès du fichier et des options d’enregistrement ou d’annulation.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_client_filepath.png)

## Utiliser des fichiers .tdc pour les connexions génériques JDBC ou ODBC

Les étapes décrites ci-dessous expliquent comment faire en sorte que les personnalisations des connexions JDBC ou ODBC génériques activées via un fichier Tableau Datasource Customization (TDC) soient également utilisées par Bridge.

Étape 1 : Personnaliser la connexion générique JDBC ou ODBC

Si vous n’êtes pas déjà familiarisé avec le type de personnalisations que vous pouvez apporter à vos connexions JDBC et ODBC et la méthode de création d’un fichier TDC, consultez [Personnaliser et régler une connexion](https://help.tableau.com/current/pro/desktop/fr-fr/connect_customize.htm) dans l’aide de Tableau.

Étape 2 : Enregistrer le fichier TDC dans Mon dossier Tableau Bridge

Pour que Bridge utilise les personnalisations spécifiées pour les connexions ODBC ou JDBC génériques, vous devez enregistrer le fichier TDC à l’emplacement spécifié par la procédure ci-dessous. Pour actualiser les connexions JDBC ou ODBC via les pools Bridge, vous devez effectuer cette étape pour tous les clients du pool.

1. Sur l’ordinateur sur lequel le client est installé, accédez au dossier Sources de données dans Mon dossier Tableau Bridge.
    
    L’emplacement par défaut du dossier est
    
    - Windows : `C:\Users\myuser\Documents\My Tableau Bridge Repository\Datasources`
    - Linux : `/root/Documents/My_Tableau_Bridge_Repository/Datasources/`
2. Placez le fichier TDC (.tdc) dans le dossier Datasources.
3. Quittez le client puis redémarrez-le pour que les modifications prennent effet. Le mode de redémarrage du client varie selon que le client s’exécute en mode Application ou Service.
    
    - En mode Application, dans le menu du client, sélectionnez Quitter.
    - En mode Service, dans le menu déroulant Mode, sélectionnez Application, puis, dans le menu du client, sélectionnez Quitter.
4. Répétez les étapes 1 à 3 pour tous les clients du pool.

**Remarques :**

- Pour plus d’informations sur la création et la personnalisation d’un fichier TDC, consultez la rubrique d’aide de Tableau Desktop [Personnalisation et optimisation d’une connexion.](https://help.tableau.com/current/pro/desktop/fr-fr/connect_customize.htm)
- Une fois que vous avez enregistré le fichier TDC à l’emplacement requis, les personnalisations sont appliquées à toutes les connexions JDBC ou ODBC génériques pour les mêmes données sous-jacentes.
- Pour vérifier que le fichier TDC est bien utilisé, vous pouvez consulter les fichiers journaux du client (par exemple, C:\\Users\\jsmith\\Documents\\Mon dossier Tableau Bridge\\Logs) en recherchant l’une des entrées de journal suivantes :
    
    - `Found matching TDC`
    - `Applying customization for genericjdbc` ou `Applying customization for genericodbc`

## Modifier le type de connexion

Une source de données peut utiliser l’un des deux types de connexion : en direct ou extrait. Le type de connexion détermine la fréquence à laquelle le contenu peut être mis à jour pour refléter les modifications apportées aux données sous-jacentes. Selon les données auxquelles elles sont connectées, certaines sources de données peuvent utiliser des connexions en direct ou à des extraits, mais d’autres sources de données ne peuvent avoir que des connexions à des extraits. Pour plus de détails, voir [Connectivité avec Bridge](https://help.tableau.com/current/online/fr-fr/to_sync_local_data.htm).

Pour modifier le type de connexion d’une source de données intégrée d’un classeur, consultez [Modification de la source de données](https://help.tableau.com/v0.0/online/en-us/to_bridge_eds.htm#editing-the-data-source).

## Réparer les connexions

Il peut arriver occasionnellement qu’une ou plusieurs connexions cessent de fonctionner normalement pour une raison quelconque. Dans ce cas, une alerte s’affiche dans le client et fournit généralement des informations qui vous orientent vers la cause du problème. Toutefois, si l’alerte ne peut fournir aucune information de dépannage et que votre client s’exécute en mode Service, vous pouvez utiliser l’option Réparer pour essayer de réinitialiser les connexions.

1. Ouvrez la barre d’état système Windows et faites un clic droit sur l’icône Bridge.
2. Dans le menu déroulant, sélectionnez Réparer. L’option arrête et redémarre le service, ce qui peut suffire à résoudre le problème.