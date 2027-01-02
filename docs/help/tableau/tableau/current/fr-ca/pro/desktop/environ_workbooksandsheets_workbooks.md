---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 621c18e75f13cb85b8c10afcd68f9081eadd7cac1f66a2e08d0abd3d0bd06e8e
title: Créer ou ouvrir des classeurs
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/environ_workbooksandsheets_workbooks.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/environ_workbooksandsheets_workbooks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e33509b1b079f962b7e6e487cc4286deafc59962c9c23e14a8784a4c2d1d6f83
description: Create, open, and manage Tableau workbooks, including published workbooks.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer ou ouvrir des classeurs

Un classeur comporte une ou plusieurs feuilles, qui peuvent être des feuilles de calcul, des tableaux de bord ou des histoires. Vous pouvez utiliser des classeurs pour organiser, enregistrer, partager et publier vos résultats.

- [Créer ou ouvrir un classeur](#open-workbook-windows)
- [Ouvrir un classeur avec connexion de données non prise en charge sur le Mac](#open-workbook-mac)
- [Ouvrir un classeur publié depuis le serveur](#open-from-server) localement

## Créer ou ouvrir un classeur

Lorsque vous ouvrez Tableau, un nouveau classeur vierge s’ouvre automatiquement.

**Pour créer un nouveau classeur**, sélectionnez Fichier \> Nouveau

**Pour ouvrir un classeur existant**, cliquez sur l’image miniature du classeur sur la page de démarrage.

Vous pouvez ouvrir plusieurs classeurs en même temps. Chaque classeur s’affiche dans sa propre fenêtre.

**Remarque :** lorsque vous ouvrez plusieurs classeurs dans Tableau Desktop sur Mac, plusieurs instances de l’application sont créées, chacune ayant sa propre icône sur le Dock. Cela diffère du comportement traditionnel des applications sur Mac, qui consiste à ouvrir une seule instance de l’application pour tous les documents ouverts.

## Ouvrir un classeur avec connexion de données non prise en charge sur le Mac

Lorsque vous utilisez Tableau Desktop sur le Mac, il peut arriver que vous souhaitiez ouvrir un classeur Windows contenant des sources de données non prises en charge dans Tableau Desktop sur le Mac. Dans ce cas, procédez comme suit :

1. Dans Tableau Desktop sur Windows, enregistrez le classeur en tant qu’extrait. Pour créer et enregistrer un extrait, sélectionnez une source de données dans le menu Données, puis sélectionnez Extraire les données.

![Chemin d’extraction des données sur Mac OS.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/extract_data_macQSG.png)

3. Ouvrez l’extrait (.hyper) que vous avez enregistré dans Tableau Desktop sur votre Mac.

## Ouvrir un classeur publié depuis le serveur

Si vous disposez de l’autorisation Télécharger/Enregistrer une copie pour un classeur publié, vous pouvez utiliser Tableau Desktop pour ouvrir le classeur à partir du serveur. Lorsque vous ouvrez un classeur depuis le serveur et que vous y apportez des modifications, vous pouvez l’enregistrer sur votre ordinateur ou, si vous possédez l’autorisation Modifier, vous pouvez enregistrer les modifications directement sur le serveur.

**Pour ouvrir un classeur depuis le serveur**

1. Sélectionnez Serveur > Ouvrir un classeur.
    
    ![Un menu déroulant avec des options pour se déconnecter, ouvrir un classeur, publier un classeur, créer un filtre utilisateur et accéder à Tableau Public.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/open1.png)
2. Si vous n’êtes pas déjà connecté à Tableau Server ou Tableau Cloud, faites-le à l’invite.
    
    Si vous n’êtes pas sûr de savoir comment vous connecter au serveur que vous utilisez, consultez [Se connecter à Tableau Server ou Tableau Cloud depuis Tableau Desktop](https://help.tableau.com/current/pro/desktop/fr-ca/sign_in_server.htm).
3. Dans la boîte de dialogue Ouvrir le classeur dans Tableau Server, sélectionnez le classeur à ouvrir, puis cliquez sur Ouvrir.
    
    **Conseil :** Vous pouvez utiliser la liste déroulante Trouver ou la zone de recherche pour rechercher le classeur souhaité ou y accéder. Sinon, recherchez tous les classeurs sur le site ou effectuez une recherche par balises, publicateur, projet ou classeurs publiés.