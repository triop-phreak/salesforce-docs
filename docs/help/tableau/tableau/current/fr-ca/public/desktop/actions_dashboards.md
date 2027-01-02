---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 968cc645d4fa1000b4212f0fb0ad4d4dc758c30ef61d61caf565e23ecc99a57a
title: Actions et tableaux de bord
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/actions_dashboards.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/actions_dashboards.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17c1f2d943b7a23f594347e65d9f9e6f8d31c2053540b65dacd84c65098583e9
description: Configure dashboard actions to filter views, navigate sheets, and embed web pages from user interactions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Actions et tableaux de bord

En effet, un tableau de bord pouvant contenir plusieurs vues, une seule action de filtre ou de mise en surbrillance peut avoir un impact important. Les tableaux de bord peuvent également contenir des objets Page Web, que vous pouvez cibler avec des actions d’URL interactives.

## Utiliser une seule vue pour filtrer d’autres vues dans un tableau de bord

Imaginez un tableau de bord contenant trois vues traitant de rentabilité : une carte, un graphique à barres et une table de noms de clients. Vous pouvez utiliser une action de filtre pour faire en sorte que l’une des vues de votre tableau de bord, par exemple la carte, contrôle l’action de filtre. Lorsque vos utilisateurs sélectionnent une région sur la carte, les données des autres vues sont filtrées de manière à ce qu’elles se rapportent uniquement à cette région.

1. Sur le tableau de bord, sélectionnez la vue à utiliser comme filtre.
2. Dans le menu de raccourci de la vue, sélectionnez Utiliser comme filtre. Vous pouvez effectuer la même action en cliquant sur l’icône Utiliser comme filtre ![Une icône de filtre.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/action_dashboards3.png).

![Dans Tableau, une carte du nord-est des États-Unis sur laquelle des régions codées par couleur s’affichent en bleu et en orange, avec une option permettant de les utiliser comme filtre.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/action_dashboards4.png)

Vous pouvez également utiliser des actions de filtre pour filtrer les données sur un tableau de bord lorsque les données proviennent de plusieurs sources de données. Pour plus d’informations, consultez [Filtrage dans plusieurs sources de données à l’aide d’un paramètre](http://kb.tableau.com/articles/howto/filter-multiple-data-sources-using-parameter?lang=fr-ca) dans la Base de connaissances de Tableau.

Pour plus d’informations sur les actions de filtre, consultez [Actions de filtre](https://help.tableau.com/current/public/desktop/fr-ca/actions_filter.htm).

## Utiliser plusieurs vues pour filtrer d’autres vues dans un tableau de bord

De la même manière que vous pouvez utiliser une seule vue pour filtrer d’autres vues dans un tableau de bord, vous pouvez également utiliser plusieurs vues en tant que filtre. L’astuce consiste non seulement à utiliser ces vues comme des filtres, mais aussi à éviter qu’elles ne soient elles-mêmes filtrées.

1. Créez ou ouvrez un tableau de bord contenant au moins trois vues.
    
    ![Une carte des États-Unis affiche le profit total par région, tandis qu’une table énumère les 25 principaux clients par profit.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/actions_dashboard_multifilter1.png)
2. Sélectionnez la première vue à utiliser comme filtre (par exemple une carte), et depuis son menu de raccourci, sélectionnez Utiliser comme filtre.
    
    ![Une liste d’options pour une couche de carte de tableau de bord, notamment les options Utiliser comme filtre, commande d’affichage des pages et barre d’outils d’affichage.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/actions_dashboard_multifilter2.png)
3. Ouvrez à nouveau le menu de raccourci de la même vue et sélectionnez Ignorer les actions. Vous aurez ainsi l’assurance que les autres actions de filtre, y compris celle que vous allez créer ensuite, n’affecteront pas cette vue.
    
    ![Une liste d’options pour une carte de tableau de bord, notamment les options Utiliser comme filtre, commande d’affichage des pages et barre d’outils d’affichage, où Ignorer les actions est en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/actions_dashboard_multifilter3.png)
4. Répétez les étapes 2 et 3 pour toutes les autres vues que vous souhaitez utiliser comme filtre.

Maintenant, la sélection de repères dans ces vues de contrôle filtre les données dans une ou plusieurs vues détaillées, le tout sans affecter aucune autre vue de contrôle.

![Un tableau de bord avec une carte des États-Unis s’affiche avec l’Illinois en surbrillance, ainsi qu’une zone de légendes avec des informations client filtrées par cette région.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/actions_dashboard_multifilter4.png)

## Naviguer d’une vue vers une autre vue, un autre tableau de bord ou une autre histoire

L’action « Accéder à la feuille » permet aux utilisateurs de passer à une feuille associée en sélectionnant un repère ou un élément de menu d’infobulle.

**Remarque :** Pour naviguer directement d’un tableau de bord à un autre, sans que les utilisateurs aient à interagir avec les données, pensez à utiliser l’[objet Navigation](https://help.tableau.com/current/public/desktop/fr-ca/dashboards_create.htm#Add_objects).

1. À partir de votre tableau de bord, sélectionnez Tableau de bord > Actions.
2. Dans la boîte de dialogue Actions, cliquez sur Ajouter une action puis sélectionnez Accéder à la feuille.
    
    ![Boîte de dialogue Actions avec l’option Accéder à la feuille.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/go-to-sheet-action-1.png)
3. Indiquez un nom pour l’action. (Si vous choisissez d’exécuter l’action à l’aide d’un menu d’infobulle, le nom que vous spécifiez ici est celui qui s’affichera dans l’infobulle.)
    
    ![Boîte de dialogue Ajouter une option de navigation dans la feuille.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/go-to-sheet-action.png)
4. Sélectionnez une feuille source qui lancera l’action.
5. Spécifiez la manière dont les personnes visualisant votre tableau de bord exécuteront l’action. À la sélection ou Sur le menu sont les meilleurs choix pour une action de navigation.
    
    Si vous choisissez À la sélection, envisagez de sélectionner l’option Une seule sélection uniquement afin que les utilisateurs ne quittent pas la vue lorsque plusieurs repères sont sélectionnés.
6. Pour la feuille cible, sélectionnez la destination de navigation qui s’affiche lorsque les utilisateurs cliquent sur des repères ou sur des éléments du menu d’infobulle dans la feuille source. Cliquez ensuite sur OK.

## Afficher une page Web de manière interactive dans un tableau de bord (Créer dans Tableau Desktop)

Pour afficher des informations interactives provenant du Web dans un tableau de bord, vous pouvez utiliser une action d’URL avec un objet page Web. Par exemple, votre tableau de bord affiche les profits par pays. En plus d’afficher les données de profit dans votre tableau de bord, et vous pourriez également souhaiter afficher des renseignements supplémentaires sur les pays depuis un site Web.

**Conseil :** Pour organiser et cibler plusieurs objets page Web dans un tableau de bord, [renommez-les](https://help.tableau.com/current/public/desktop/fr-ca/dashboards_organize_floatingandtiled.htm#Rename).

1. Faites glisser un objet Page Web sur votre tableau de bord et entrez une URL.
    
    ![Menu Objets de tableau de bord avec la page Web en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/actions_dashboard_urlaction4.png)
2. À partir de votre tableau de bord, sélectionnez Tableau de bord > Actions.
3. Dans la boîte de dialogue Actions, cliquez sur Ajouter une action puis sélectionnez Accéder à l’URL.
4. Spécifiez un nom pour le lien. Si vous choisissez d’exécuter l’action à l’aide d’un menu, par exemple une option de menu d’une infobulle, le nom que vous spécifiez ici est celui qui s’affichera.
    
    ![Le tableau de bord ajoute une action d’URL avec une zone de saisie de texte permettant de nommer l’action.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/actions_dashboard_urlaction1.png)
5. Sous Feuilles source, sélectionnez la vue ou la source de données qui initiera l’action. Par exemple, si vous souhaitez que l’action soit initiée lorsqu’un utilisateur clique sur un lien dans l’infobulle d’une carte, sélectionnez la vue de carte.
6. Spécifiez si les personnes visualisant votre tableau de bord exécuteront l’action au survol, à la sélection ou sur le menu. Pour plus d’informations, consultez [Exécution des actions](https://help.tableau.com/current/public/desktop/fr-ca/actions_running.htm).
7. Entrez l’URL, en commençant par le préfixe http:// ou https://, par exemple `http://www.example.com`.
    
    Vous pouvez utiliser des valeurs de champs dans votre URL. Par exemple, si Pays est un champ utilisé par une vue de votre tableau de bord, vous pouvez utiliser `<Country>` comme paramètre dans votre URL. Pour plus de détails, consultez [Actions d’URL](https://help.tableau.com/current/public/desktop/fr-ca/actions_url.htm).
    
    ![Le tableau de bord ajoute une action d’URL avec une zone de saisie de texte permettant d’insérer l’URL.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/actions_dashboard_urlaction3.png)
8. Pour Cible de l’URL, sélectionnez Objet Page Web, puis sélectionnez l’objet que vous avez créé à l’étape 1.
    
    Lorsque vous déclenchez l’action, une page Web se charge automatiquement dans le tableau de bord, au lieu de s’ouvrir dans une fenêtre séparée de votre navigateur.
    
    ![Tableau de bord avec un lien vers une page Web qui permet d’accéder à l’entrée de Wikipédia concernant le Brésil.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dashboard2.png)