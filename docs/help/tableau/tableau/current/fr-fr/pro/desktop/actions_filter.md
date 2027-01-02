---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: acdce58da89acd1a055bb0d637b22de655853cb5ffdb32022b9d57606b897aa9
title: Actions de filtre
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/actions_filter.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/actions_filter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd073fc900031e81ad7b221724a7171d5d1c10cc30f6e49186f0fb67cd0e3de7
description: Configure filter actions to pass data values from a source sheet to related target sheets.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Actions de filtre

Les actions de filtre permettent d’envoyer des informations entre différentes feuilles de calcul. En général, une action de filtre envoie des informations d’un repère sélectionné à une autre feuille contenant des informations associées. Derrière les coulisses, les actions de filtre envoient les valeurs de données des champs source appropriés en tant que filtres à la feuille de cible.

Prenons l’exemple d’une vue affichant le prix de vente de maisons. Lorsque vous sélectionnez une maison particulière, une action de filtre peut afficher toutes les maisons comparables dans une vue différente en fonction du prix de vente et de la superficie en mètres carrés.

**Visionnez une vidéo pour voir des exemples d’actions issus du monde réel. Les actions de filtre sont traitées au repère 2:20.** L’interface utilisateur de la vidéo est obsolète et aucun classeur n’est téléchargeable, mais le contenu est toujours pertinent.

## Créer ou modifier une action de filtre

1. Effectuez l’une des opérations suivantes :
    
    - Sur une feuille de calcul, sélectionnez Feuille de calcul \> Actions.
    - Dans un tableau de bord, sélectionnez Tableau de bord > Actions.
        
        Dans le menu déroulant d’une feuille de tableau de bord, vous pouvez aussi sélectionner Utiliser en tant que filtre. Dans la boîte de dialogue Actions, « generated » apparaît dans les noms par défaut des actions créées de cette façon.
        
        ![Un menu avec des options permettant d’utiliser un graphique en tant que filtre.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/filter_actions1.png)
2. Dans la boîte de dialogue Actions, cliquez sur Ajouter une action, puis sélectionnez Filtrer. Sinon, sélectionnez une action existante et choisissez Modifier.
    
    ![Fenêtre Actions avec des options pour ajouter, modifier ou supprimer des actions dans une feuille. Le menu Ajouter des actions est développé et l’option Filtrer est sélectionnée.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/filteraction1.png)
3. Indiquez un nom pour l’action.
    
    ![Partie de la boîte de dialogue Ajouter une action de filtre avec le nom du filtre.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/filteraction2.png)
    
    **Conseil :** si vous envisagez d’ouvrir une action depuis un menu d’infobulle, utilisez un nom descriptif afin que les utilisateurs comprennent le but de l’action. Dans le menu à droite de la zone Nom, vous pouvez [insérer des variables issues des valeurs des champs sélectionnés](https://help.tableau.com/current/pro/desktop/fr-fr/actions_fieldvalues_names.htm).
4. Sélectionnez une feuille source ou une source de données. Si vous sélectionnez une source de données ou un tableau de bord, vous pouvez sélectionner les feuilles associées à partir desquelles vous souhaitez ouvrir l’action.
    
    ![Partie de la boîte de dialogue Ajouter une action de filtre avec mise en surbrillance des options Feuilles source.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/filteraction3.png)
5. Spécifiez le mode d’exécution des actions :
    
    - Au survol : s’exécute lorsque vous survolez des repères dans la vue.
    - À la sélection : s’exécute lorsque vous cliquez sur des repères dans la vue. Pour éviter d’exécuter l’action lorsque plusieurs repères sont sélectionnés, choisissez également Une seule sélection.
    - Sur le menu : s’exécute lorsque vous faites un clic droit (Windows) ou un Ctrl+clic (macOS) sur un repère de la vue, puis cliquez sur une option dans le menu d’infobulle.
6. Sélectionnez une feuille cible. Si vous sélectionnez un tableau de bord, vous pouvez sélectionner une ou plusieurs feuilles à l’intérieur.
    
    ![Section Feuilles cible de la boîte de dialogue Ajouter une action de filtre.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/filteraction5.png)
7. Spécifiez l’action à entreprendre lorsque la sélection est effacée dans la vue :
    
    - **Laisser le filtre** : continue d’afficher les résultats filtrés sur les feuilles cibles. (En mode de création Web, l’étiquette est Conserver les valeurs filtrées.)
    - **Afficher toutes les valeurs** : modifie le filtre afin d’inclure toutes les valeurs.
    - **Exclure toutes les valeurs** : modifie le filtre afin d’exclure toutes les valeurs. Cette option est utile lors de la création de tableaux de bord qui affichent uniquement certaines feuilles si une valeur d’une autre feuille est sélectionnée.
8. Spécifiez les données que vous souhaitez afficher sur les feuilles cible. Vous pouvez appliquer un filtre sur Tous les champs ou sur Champs sélectionnés.
9. Si vous avez choisi Champs sélectionnés, cliquez sur un menu déroulant dans la colonne Champ source, puis sélectionnez un champ. Sélectionnez ensuite une source de données cible et un champ.
    
    ![Une table avec des colonnes pour un champ source, une source de données cible et un champ cible. Une cellule vide de la table est mise en surbrillance avec le texte « Cliquer pour ajouter ».](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/filteraction_web.png)
    
    **Remarque** : les actions de filtre qui dépendent d’une [fonction utilisateur](https://help.tableau.com/current/pro/desktop/fr-fr/functions_functions_user.htm), telle que USERNAME(), ne fonctionnent pas car la [sécurité au niveau des lignes](https://help.tableau.com/current/pro/desktop/fr-fr/publish_userfilters.htm) limite l’accès aux données.

## Comprendre les champs cible disponibles

Dans la boîte de dialogue du filtre Ajouter un filtre, les champs disponibles dans la liste déroulante Champ cible sont limités au type de données du champ source. Par exemple, si vous sélectionnez un champ de texte pour la source, seuls les champs de texte sont disponibles comme cibles.

Si vous êtes connecté à une base de données relationnelle, vous pouvez ajouter des liens de feuilles sur différentes sources de données, même si les noms de champs ne sont pas strictement identiques. Par exemple, si une source de données comporte un champ Latitude et qu’une autre comporte un champ Lat, vous pouvez associer les champs à l’aide des listes déroulantes figurant dans cette boîte de dialogue Ajouter un filtre. Lorsque vous utilisez une source de données multidimensionnelle, la feuille de destination doit utiliser la même source de données que la feuille source, et les champs source et cible doivent correspondre. (Dans Tableau, les cubes sont uniquement pris en charge dans Windows.)