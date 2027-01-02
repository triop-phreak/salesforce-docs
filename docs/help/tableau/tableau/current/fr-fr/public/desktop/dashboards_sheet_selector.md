---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42d2bef671618d595fcbf6c4f9e99e386e55ea451fef2b432813f64777b9a05a
title: Créer un menu de sélection de feuille pour un tableau de bord
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/dashboards_sheet_selector.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/dashboards_sheet_selector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a5d4032243691776cd3e40cd0f526f7a9b0be618e4a1dab40593e2d28ce9bc1a
description: Create a sheet selection menu using a parameter and calculated field to swap views in a dashboard.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer un menu de sélection de feuille pour un tableau de bord

Vous pouvez utiliser une combinaison de paramètre et de champ calculé pour créer un menu déroulant permettant aux utilisateurs de sélectionner une vue individuelle qui se développe automatiquement pour remplir un tableau de bord.

**Conseil :** pour afficher les feuilles à l’aide de boutons séparés plutôt qu’un seul menu, utilisez plutôt les [boutons Afficher/Masquer](https://help.tableau.com/current/public/desktop/fr-fr/dashboards_create.htm#Show). Il s’agit d’une approche beaucoup plus simple, bien que chaque bouton révèle un objet séparé. Pour quitter un tableau de bord et ouvrir une feuille complètement différente, utilisez des [objets de navigation](https://help.tableau.com/current/public/desktop/fr-fr/dashboards_create.htm#Add).

![Sélectionner une liste déroulante Vue affichant les options Tout, Carte, Graphique à barres et Graphique en courbes.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/CreatingSheetSelector_Main.png)

1. Dans une feuille de calcul individuelle, faites un clic droit sur une zone vide du volet Données à gauche, et sélectionnez **Créer un paramètre**.
    
    ![Créer un paramètre sur une feuille de calcul.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/sheet_selector_parameter.png)
2. Dans la boîte de dialogue Créer un paramètre, suivez la procédure ci-dessous :
    
    - Entrez le nom qui s’affichera au-dessus du menu, par exemple**Sélectionner une vue**.
    - Pour le Type de données, sélectionnez **Chaîne**.
    - Pour les Valeurs autorisées, sélectionnez Liste.
    - Dans Liste de valeurs, saisissez **Tout** dans la première valeur, puis ajoutez des valeurs avec le nom de chaque vue dans le tableau de bord.
        
        ![La boîte de dialogue Modifier le paramètre affichant le champ Nom.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/CreatingSheetSelector_Parameter.png)
3. Cliquez sur **OK**.
4. Dans une feuille, faites un clic droit sur un zone vide du volet Données à gauche, puis sélectionnez **Créer un champ calculé**.
5. Donnez au calcul un nom descriptif, par exemple Afficher la feuille. Dans la zone de texte de la formule, entrez le nom du paramètre que vous avez créé ci-dessus. Cliquez ensuite sur OK.
    
    ![Une boîte de dialogue pour confirmer la validité d’un calcul.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/CreatingSheetSelector_CalcParameter.png)
6. Ouvrez une feuille que vous comptez ajouter à votre tableau de bord, puis faites glisser le nouveau calcul vers l’étagère Filtres. Faites ensuite l’opération suivante dans la boîte de dialogue du filtre :
    
    - Sélectionnez **Liste de valeurs personnalisées**.
    - Entrez **Tout** dans la zone de texte, puis cliquez sur le bouton **Ajouter un élément**.
    - Entrez le nom de la vue actuelle (par exemple « Carte ») dans la zone de texte et cliquez sur le bouton **Ajouter un élément**.
    
    Une fois que vous avez terminé, cliquez sur OK.
    
    ![La boîte de dialogue Filtre affichant l’icône Ajouter un élément pour créer une liste de valeurs personnalisée.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/CreatingSheetSelector_FilterBarChart.png)
7. Répétez l’étape 6 pour chaque feuille que vous prévoyez d’ajouter à votre tableau de bord.
8. Sélectionnez **Tableau de bord** > **Nouveau tableau de bord**.
9. Dans la section Objets en bas à gauche, faites glisser un conteneur de disposition **Vertical** ou Horizontal vers le tableau de bord.
    
    ![Faire glisser des objets sur un tableau de bord.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/sheet_selector_layout_container.png)
10. Faites maintenant glisser chaque feuille vers le conteneur de disposition, identifié par le contour bleu foncé.
    
    ![Faire glisser une feuille de calcul sur le tableau de bord.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/sheet_selector_layout_container_addto.png)
11. Pour afficher le sélecteur de feuilles, dans le menu déroulant en haut d’une vue, choisissez Paramètres > \[nom du nouveau paramètre\].
    
    ![Appliquer un paramètre à un tableau de bord.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/sheet_selector_parameter_apply.png)
12. Pour que les vues sélectionnées remplissent le tableau de bord, procédez comme suit :
    
    - Dans le menu déroulant en haut de chaque vue, assurez-vous que l’option Fixer la largeur n’est _pas_ sélectionnée.
    - Faites un clic droit sur la zone de titre de chaque vue dans le tableau de bord, puis sélectionnez Masquer le titre.

Votre sélecteur de feuille est prêt ! Pour des exemples similaires, consultez [Utiliser des paramètres pour améliorer l’interactivité des vues](https://help.tableau.com/current/public/desktop/fr-fr/changing-views-using-parameters.htm).