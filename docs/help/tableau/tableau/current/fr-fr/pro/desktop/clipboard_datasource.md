---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f70d319303c404bc6bcc7009cb20dce9ff93e70eef2695600d8a2008987cdbb6
title: Créer une source de données et ajouter une nouvelle connexion avec les données du Presse-papiers
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/clipboard_datasource.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/clipboard_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd49dc9caeb9a0c93bb745b344204073c2017cf18fe310750c11b7b50c99f094
description: Copy and paste data directly into Tableau to create a data source for quick analysis.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer une source de données et ajouter une nouvelle connexion avec les données du Presse-papiers

Vous souhaitez parfois extraire des données à partir d’une source extérieure pour effectuer une analyse rapide. Plutôt que de créer une source de données entière puis de vous connecter à Tableau, vous pouvez copier et coller les données directement dans votre classeur. Tableau crée automatiquement une source de données que vous pouvez commencer à analyser.

Lorsque vous collez des données sur la page Source de données, Tableau crée une nouvelle connexion dans la source de données existante.

Lorsque vous collez des données sur la feuille, Tableau crée une nouvelle source de données que vous commencez à analyser. Lorsque vous collez les données sous forme de source de données, la source de données est enregistrée en tant que fichier texte sur votre référentiel Tableau lorsque vous enregistrez le classeur.

Vous pouvez copier et coller des données depuis diverses applications bureautiques, y compris Microsoft Excel et Microsoft Word. Vous pouvez également copier et coller des tables HTML à partir de pages Web. Les tables copiées sous forme de valeurs séparées par des virgules ou délimitées par des tabulations peuvent être collées dans Tableau.

Remarque : les applications n’utilisent pas toutes ces formats lors de la copie.

1. Sélectionnez les données désirées et copiez-les dans le Presse-papiers.
2. Ouvrez Tableau Desktop et effectuez l’une des opérations suivantes :
    
    1. Dans la page Source de données, sélectionnez Données > Coller les données en tant que connexion ou Coller des données en tant que source de données.
        
        ![Le menu déroulant Données affichant les options de menu Coller les données en tant que connexion et Coller les données en tant que source de données.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/clipboard_datasource_datasourcepage.png)
    2. Sur la feuille, sélectionnez Données > Coller pour coller les données en tant que source de données.
        
        ![Le menu déroulant Données affichant l’option de menu Coller.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/clipboard_datasource2.png)
3. Sélectionnez Fichier > Enregistrer pour enregistrer la source de données.
    
    Lorsque vous enregistrez le classeur, la source de données devient une partie de la source de données existante ou est ajoutée à votre référentiel, selon la méthode que vous choisissez. Si vous collez les données sous forme de source de données, la source de données est enregistrée avec le classeur lorsque vous enregistrez ce dernier sous forme de classeur complet (.twbx).
    
    ![L’icône et la boîte de dialogue Données du Presse-papiers enregistrées.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/clipboard_datasource6.png)