---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4b587f3a4c004004565501b1fed28d823c88011d73b742250082ca160a9d1ae
title: Google Drive
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/examples_googledrive.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/examples_googledrive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5efb3fd06460a336dfc584800d76ba9cc5bee4860c908a9b54c61930e14cd4d2
description: Connect Tableau to Google Drive and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Google Drive

Cet article décrit comment connecter Tableau à Google Drive et configurer la source de données.

**Remarque :**Google Disque prend en charge les fichiers partagés à partir de la version 2023.1.

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- Adresse de courriel et mot de passe Google

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Google Drive. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Dans l’onglet que Tableau ouvre dans votre navigateur par défaut, procédez comme suit :
    
    1. Connectez-vous à Google Drive en utilisant votre courriel ou téléphone, puis sélectionnez Suivant pour entrer votre mot de passe. Si plusieurs comptes sont répertoriés, sélectionnez le compte contenant les données Google Drive auxquelles vous souhaitez accéder, puis entrez le mot de passe, si vous n’êtes pas déjà connecté.
    
    ![Écran de connexion à Google Drive.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/example_googlesheets_signin.png)
    
    3. Sélectionnez Autoriser pour que Tableau Desktop puisse accéder à vos données Google Drive.
    4. Fermez la fenêtre du navigateur lorsque vous y êtes invité.
    5. Sélectionnez un fichier dans la liste ou utilisez la zone de texte pour rechercher un fichier par nom ou URL, puis sélectionnez **Connexion**. Vous pouvez également sélectionner un fichier sous l’onglet Partagé avec moi ou Lecteurs partagés.
        
        ![Connectez les données Google Drive à Tableau.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/connect_to_google_drive.png)
        
        **Remarque :** ce connecteur peut ne pas prendre en charge tous les types de fichiers. Les types de fichiers non pris en charge sont grisés.
2. Sur la page Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de données à déduire à quelle source de données se connecter.
    2. Si votre fichier Google Drive comporte une table, sélectionnez l’onglet Feuille pour démarrer votre analyse.

## À propos des fichiers .ttde et .hhyper

Vous remarquerez peut-être des fichiers .ttde ou .hhyper lorsque vous parcourez le répertoire de votre navigateur. Lorsque vous créez une source de données Tableau qui se connecte à vos données, Tableau crée un fichier .ttde ou .hhyper. Ce fichier, également appelé extrait d’ombre, sert à améliorer la vitesse de chargement de votre source de données dans Tableau Desktop. Si un extrait d’ombre contient des données sous-jacentes et d’autres renseignements similaires à ceux de l’extrait Tableau standard, un extrait d’ombre est par contre enregistré dans un format différent, et ne peut pas être utilisé pour récupérer vos données.

**Remarque** : Les fichiers .tde ne sont plus pris en charge pour les versions Tableau ultérieures à 2024.2. Tous les extraits sont désormais au format .hyper.

## Résoudre les problèmes liés à Google Drive

**Remarque :** la fonctionnalité de mot de passe intégré est désactivée pour Google Drive. Vous pouvez utiliser <username> intégré au lieu.

### Limite de données dans Google Drive

Google Drive prend en charge un nombre limité de cellules (en millions) pour les feuilles de calcul créées ou converties dans Google Sheets. Pour plus d’informations, consultez [Fichiers pouvant être stockés dans Google Drive](https://support.google.com/drive/answer/37603) dans l’aide de Google Drive.

### Connexions à plusieurs comptes

Lorsque vous utilisez la création Web ou la publication sur le Web, vous ne pouvez pas utiliser plusieurs comptes Google Drive, même si vous utilisez différentes connexions. Vous pouvez avoir plusieurs connexions de comptes Google Drive dans Desktop.

### Création Web avec Internet Explorer 11 et Edge

Dans Internet Explorer 11 et Edge, vous ne pouvez pas accéder à un serveur à l’aide d’une connexion non sécurisée (http). Utilisez une connexion sécurisée (https) ou passez à un autre navigateur.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/public/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/public/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.