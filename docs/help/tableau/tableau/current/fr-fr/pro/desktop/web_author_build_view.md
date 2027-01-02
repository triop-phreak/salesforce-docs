---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5fea24eb9f7d9debe829230164e75ee73314307d84f1e928605c93b0911b6e76
title: Modifier des vues Tableau sur le Web
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/web_author_build_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/web_author_build_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6d5d38181b13c8a3a5a2835441f3ec0b270ad9680200fad7b5b2e77c93a98c7
description: Edit and create Tableau views on the web.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Modifier des vues Tableau sur le Web

Si vous pouvez voir le bouton Modifier lorsque vous consultez une vue dans Tableau Cloud ou Tableau Server, cela signifie que vous pouvez la modifier. Selon votre niveau d’accès et vos autorisations, vous pouvez :

- Modifier un classeur publié existant et ajouter des feuilles de calcul pour les vues, les tableaux de bord et les histoires.
- Créer et modifier un nouveau classeur en fonction d’une source de données publiée.
- Modifiez un classeur existant et ajoutez des feuilles de calcul dans le navigateur, ou en ouvrant le classeur dans Tableau Desktop.
- Connectez-vous à différentes sources de données publiées lors de la modification. Pour plus de détails, consultez [Se connecter à des sources de données publiées lors de la modification sur le Web](https://help.tableau.com/current/pro/desktop/fr-fr/examples_tableauserver.htm#Connect).

Pour plus d’informations sur la création de différents types de graphiques et de vues dans Tableau, consultez [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-fr/design_and_analyze.htm).

**Remarque :** la modification d’une vue sur un appareil mobile, que ce soit avec un navigateur Web mobile ou l’application Tableau Mobile, n’est pas prise en charge. Vous devez utiliser un navigateur Web de bureau.

## Modifier une vue publiée

1. Connectez-vous à un site, puis ouvrez le classeur contenant la vue que vous souhaitez modifier, ou affichez Toutes les vues dans la page Explorer.
2. Ouvrez la vue.
3. Cliquez sur Modifier dans la barre d’outils de la vue.
    
    ![La barre d’outils de la vue.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/web_author_who1.png)
    
    Lorsque vous cliquez sur Modifier, la vue s’ouvre en mode de création Web.
    
    ![La vue ouverte en mode de création Web après sélection de l’option Modifier dans la barre d’outils de la vue.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/web_author_who1b.png)
    
    Vos pouvez maintenant modifier la vue.
    
    **Remarque :** si vous utilisez Tableau Desktop version 2021.2 ou ultérieure, vous pouvez également ouvrir le classeur dans Tableau Desktop et le modifier. Sélectionnez l’icône Modifier dans Desktop ![Une icône d’ordinateur de bureau.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/open_desktop_icon.png) dans la barre d’outils de création pour l’ouvrir, puis publiez le classeur sur le site une fois que vous avez terminé.
    
    Pour savoir comment créer un graphique ou un tableau de bord, consultez l’**Étape 4** dans [Creators : prise en main de la création Web](https://help.tableau.com/current/pro/desktop/fr-fr/getstarted_web_authoring.htm) et [Explorer et analyser les données dans une vue](https://help.tableau.com/current/pro/desktop/fr-fr/data_explore_analyze_interact.htm).
4. Les options d’enregistrement disponibles varient selon les autorisations définies pour vous par votre administrateur de site Tableau.
    
    - Pour fermer la vue sans enregistrer vos modifications, sélectionnez Fichier > Fermer.
    - Pour enregistrer votre travail dans le classeur actuel, sélectionnez Fichier > Publier.
    - Pour enregistrer votre travail en tant que nouveau classeur, sélectionnez Fichier > Publier en tant que. Les utilisateurs de type Creator peuvent sélectionner un emplacement pour enregistrer le classeur, soit dans un projet, soit dans leur espace personnel privé. Les utilisateurs de type Explorer ne peuvent enregistrer que dans l’espace personnel. Pour plus d’informations sur l’espace personnel, consultez [Créer et modifier un contenu privé dans l’espace personnel](https://help.tableau.com/current/pro/desktop/fr-fr/personal_space.htm).
    
    **Remarque :** si vous avez modifié un classeur dans Tableau Desktop et que vous souhaitez publier vos modifications, sélectionnez Serveur > Publier le classeur et sélectionnez Publier. L’emplacement et le nom du classeur seront renseignés dans la boîte de dialogue Publier.

## Créer un nouveau classeur sur le Web à partir d’une source de données publiée

1. Connectez-vous à un site sur Tableau Cloud ou Tableau Server.
2. Ouvrez le projet contenant la source de données que vous souhaitez utiliser, ou affichez Toutes les sources de données.
3. Cliquez sur … à côté de la source de données pour ouvrir le menu Actions, puis cliquez sur Nouveau classeur.
    
    ![Bouton Nouveau classeur](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/web_author_workbook.png)
    
    Un nouveau classeur vide s’ouvre dans l’environnement de création Web Tableau Server.