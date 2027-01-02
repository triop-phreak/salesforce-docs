---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb891cac0caf1bf1f46f23b984b01f05c59cd2994fd5b319eda64591952dd350
title: Créer des loupes qui adaptent Parlez aux données à des publics spécifiques
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/ask_data_lenses.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/ask_data_lenses.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 011f7339a3c1ce45d7dc08e28354238262cb8943139caf90195be2a0227caeb7
description: Changements importants apportés à Parlez aux données et Métriques
products:
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Créer des loupes qui adaptent Parlez aux données à des publics spécifiques

**Changements importants apportés à Parlez aux données et Métriques**

Les fonctionnalités Parlez aux données et Métriques de Tableau ont été retirées dans Tableau Cloud février 2024 et dans Tableau Server version 2024.2. Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez [Comment Tableau AI et Tableau Pulse réinventent les expériences liées aux données.](https://www.tableau.com/fr-ca/blog/tableau-pulse-and-tableau-gpt)

La plupart des utilisateurs n’ont pas besoin d’information provenant d’une source de données complète. Ils recherchent plutôt des visualisations de données pertinentes pour leur fonction, comme les ventes, le marketing ou l’assistance. Pour optimiser Parlez aux données en fonction des différents publics de ce type, les auteurs Tableau créent désormais des _loupes_ Parlez aux données distinctes, qui interrogent un sous-ensemble sélectionné de champs. Pour les champs sélectionnés, les auteurs peuvent spécifier des synonymes pour les noms de champs et les valeurs, reflétant les termes utilisés par le public de la loupe dans un langage courant (par exemple, « SF » pour « San Francisco »). Les auteurs de loupes personnalisent ensuite les visualisations recommandées qui apparaissent sous la zone de requête de Parlez aux données, fournissant des réponses aux utilisateurs en un seul clic.

**Remarque :** les loupes Parlez aux données ne peuvent être créées que pour des sources de données publiées séparément sur un site Tableau. Les loupes ne peuvent pas être créées pour les sources de données intégrées dans des classeurs ou celles avec une connexion virtuelle.

## Créer ou configurer une page de loupe sur votre site Tableau

Sur votre site Tableau, chaque loupe dispose d’une page distincte sur laquelle les utilisateurs peuvent interroger Parlez aux données et où les auteurs peuvent configurer les champs de loupe, les synonymes et les questions suggérées.

![Une loupe « Parlez aux données »](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/ask_data_lens_page.png)

Page de loupe sur un site Tableau

1. Pour créer une page de loupe sur votre site Tableau, accédez à une page Source de données et choisissez Nouveau > Loupe Parlez aux données.
    
    Pour configurer un objectif existant, rendez-vous sur la page de loupe de votre site. (Depuis un objet Parlez aux données dans un tableau de bord, cliquez sur le menu contextuel dans le coin supérieur et choisissez Aller à la page Loupe.)
2. Si vous créez une nouvelle loupe, entrez un nom, une description et un emplacement de projet, puis cliquez sur Publier la loupe.
3. En haut du volet Champs à gauche, cliquez sur l’icône en forme de crayon. Sélectionnez ensuite les champs appropriés pour les utilisateurs de la loupe et cliquez sur Enregistrer.
    
    ![Une loupe « Parlez aux données » avec le nombre de champs mis en surbrillance.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/ask_data_lens_fields.png)
4. À gauche, survolez des tables ou des champs individuels, puis cliquez sur l’icône en forme de crayon :
    
    ![Une liste de champs avec l’icône de modification à côté d’une valeur.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/ask_data_synonyms.png)
    
    Effectuez ensuite l’une des options suivantes :
    
    - Indiquez un nom plus représentatif en cliquant sur l’icône en forme de crayon à droite.
        
        ![Détails du champ avec une icône de modification.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/ask_data_rename.png)
    - Ajoutez des synonymes courants pour les noms de champs et les valeurs que les utilisateurs de loupes peuvent saisir dans leurs requêtes. Pour des instructions détaillées, consultez [Ajouter des synonymes pour la fonctionnalité « Parlez aux données »](https://help.tableau.com/current/pro/desktop/fr-ca/ask_data_synonyms.htm).
    - Modifiez les descriptions qui s’affichent lorsque les utilisateurs survolent les champs.

## Modifier la liste des visualisations recommandées

Pour répondre aux requêtes courantes des utilisateurs de loupes, vous pouvez personnaliser les visualisations recommandées qui s’affichent sous la zone de requête.

### Ajouter ou remplacer une visualisation recommandée

1. Entrez une requête dans la zone de texte et appuyez sur Entrée ou Retour.
2. Une fois la visualisation affichée, à partir de l’icône d’épingle dans la barre d’outils, choisissez Épingler aux visualisations recommandées ou Remplacer la recommandation.
    
    ![Menu déroulant avec deux options : « Épingler aux visualisations recommandées » et « Remplacer la recommandation ».](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/ask_data_pin_recommended.png)
3. Pour une nouvelle recommandation, saisissez un nom et choisissez la section dans laquelle vous souhaitez qu’elle apparaisse. Pour une recommandation de remplacement, choisissez la recommandation existante que vous souhaitez écraser.

### Modifier les titres de section et les noms de recommandations, ou supprimer des recommandations

- Pour modifier un titre de section, cliquez sur l’icône de crayon ![Icône de crayon.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/ask_data_edit_pencil.png) à droite du titre.
- Pour modifier le nom d’une recommandation existante, survolez-la et cliquez sur l’icône de crayon ![Icône de crayon.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/ask_data_edit_pencil.png). Pour supprimer une recommandation, cliquez sur le signe X.
    
    ![Visualisations recommandées](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/ask_data_lens_questions.png)

## Ajouter une loupe Parlez aux données à un tableau de bord

Dans un tableau de bord, vous pouvez ajouter un objet Parlez aux données qui permet aux utilisateurs d’interroger une source de données publiée à travers une loupe sur votre site Tableau.

1. Lors de la modification d’un tableau de bord dans Tableau Cloud ou Tableau Server faites glisser l’objet Parlez aux données sur l’espace de travail.
    
    **Remarque :** dans Tableau Desktop, vous pouvez également faire glisser un objet Parlez aux données vers l’espace de travail pour le positionner. Par contre, pour sélectionner une loupe, vous devrez publier sur Tableau Cloud ou Tableau Server et y modifier l’objet.
2. ![La zone des objets avec « Parlez aux données » mis en surbrillance.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/ask_data_extension_to_canvas.png)
3. Sélectionnez une source de données publiée précédemment connectée au classeur.
4. Pour utiliser une loupe existante, sélectionnez-la et cliquez sur Utiliser la loupe.
    
    Sinon, pour créer une nouvelle loupe, effectuez l’une des opérations suivantes :
    
    - S’il n’y a pas de loupes pour la source de données, cliquez sur Aller à la page Source de données.
    - Si des loupes existent déjà, cliquez sur le nom de la source de données en bas de la boîte de dialogue.
5. (Nouvelles loupes uniquement) Suivez les étapes de la section [Créer ou configurer une page de loupe sur votre site Tableau](#Create).
6. Sous Options de la barre d’outils pour les utilisateurs de loupe, sélectionnez les boutons que vous souhaitez mettre à la disposition des utilisateurs.
    - Ajouter une visualisation aux épingles permet aux utilisateurs [d’ajouter à la liste des visualisations recommandées](#Change), qui apparaît juste en dessous de la zone de requête.
    - Publier en tant que classeur permet aux utilisateurs [d’enregistrer des visualisations sous forme de feuilles de classeur](https://help.tableau.com/current/pro/desktop/fr-ca/ask_data_share.htm#Save) sur leur site Tableau.
    - Partager la visualisation permet aux utilisateurs de [partager par courriel, Slack ou un lien](https://help.tableau.com/current/pro/desktop/fr-ca/ask_data.htm#Share).
        
        Dans la loupe, les options de publication (icône d’enregistrement), d’épinglage et de partage s’affichent dans le coin supérieur droit :
        
        ![Options Enregistrer, Épingler et Partager mises en surbrillance dans la barre d’outils de « Parlez aux données ».](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/ask_data_toolbar_options.png)
7. (Nouvelles loupes seulement) Une fois la création de la loupe terminée, revenez à l’objet Loupe dans votre tableau de bord et cliquez sur Actualiser. Sélectionnez ensuite la nouvelle loupe et cliquez sur Utiliser la loupe.

## Appliquer une loupe différente à un objet de tableau de bord Parlez aux données

1. Dans le menu contextuel en haut de l’objet, sélectionnez Configuration.
    
    ![Partie d’une visualisation avec l’option de configuration de « Parlez aux données » mise en surbrillance.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/ask_data_dashboard_configure.png)
2. Accédez à [Ajouter une loupe Parlez aux données à un tableau de bord](#Add) et répétez les étapes 2 et suivantes.

## Modifier le nom, la description ou l’emplacement de projet d’une loupe

1. Accédez à la page Loupe sur Tableau Cloud ou Tableau Server.
2. À droite du nom de la loupe en haut de la page, cliquez sur les trois points (...) et choisissez Modifier le classeur.
3. Cliquez sur Modifier les détails de la loupe.

## Voir comment les personnes utilisent Parlez aux données avec une loupe

Pour les propriétaires de sources de données et les auteurs de loupes, la fonctionnalité Parlez aux données fournit un tableau de bord qui révèle les requêtes et les champs les plus populaires, le nombre de résultats de visualisation sur lesquels les utilisateurs ont cliqué et d’autres renseignements utiles. Les filtres vous permettent de limiter les données à des utilisateurs et à des plages de temps spécifiques. Ces statistiques vous aident à optimiser davantage la loupe pour augmenter le succès de vos utilisateurs.

**Remarque :** si vous utilisez Tableau Server, vous pouvez accéder à ces données dans le référentiel Tableau Server afin de créer des tableaux de bord personnalisés.

1. Dans Tableau Server ou Tableau Cloud, accédez à une page Loupe.
2. À gauche de la zone de texte de Parlez aux données, cliquez sur l’icône « Conseils d’utilisation de Parlez aux données ».
    
    ![Survol de l’icône d’information affichant les infobulles Parlez aux données.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/ask_data_tips_button.png)
3. En bas à gauche de la boîte de dialogue des conseils, cliquez sur Analytique de l’utilisation.

## Autoriser les utilisateurs à vous envoyer par courriel des questions sur une loupe

En tant que propriétaire de loupe, vous pouvez autoriser les utilisateurs à vous envoyer des courriels avec des questions sur la structure des données, les résultats attendus, etc. Cette option est activée par défaut, mais vous pouvez la désactiver en suivant les étapes ci-dessous.

1. Dans Tableau Server ou Tableau Cloud, accédez à une page Loupe.
2. À gauche de la zone de texte Parlez aux données, cliquez sur le « i » illustré ci-dessus dans [Voir comment les personnes utilisent Parlez aux données avec une loupe](#See).
3. Au bas de la boîte de dialogue Conseils, cliquez sur l’icône en forme d’œil à côté de « Communiquer avec l’auteur de la loupe » pour activer ou désactiver les commentaires.
    
    ![Boîte de dialogue Optimiser pour la fonctionnalité « Parlez aux données » avec l’icône en forme d’œil mise en surbrillance pour montrer l’option permettant d’afficher ou de masquer l’option pour contacter l’auteur de la loupe.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/ask_data_disable_feedback.png)

## Autorisations de publication et de consultation des loupes

Pour les objets Parlez aux données dans les tableaux de bord, aucune modification des autorisations ne doit être requise : par défaut, les auteurs de classeurs existants peuvent créer des loupes et les publics de tableaux de bord existants peuvent les afficher. Mais pour référence, voici un aperçu détaillé des autorisations de loupe requises pour les tableaux de bord et l’accès direct par une page Source de données.

Pour créer et publier une loupe, un utilisateur doit posséder :

- Le rôle d’utilisateur Creator ou Explorer
- L’autorisation de création de loupe pour la source de données (héritée par défaut de l’autorisation de connexion)
- L’autorisation d’écriture pour le projet parent dans lequel la loupe est publiée

Pour accéder à une loupe publiée et la modifier, un utilisateur doit posséder :

- Le rôle Viewer ou un rôle supérieur
- L’autorisation Connexion pour la source de données
- L’autorisation Afficher pour la loupe

**Remarque :** par défaut, les autorisations de loupe telles que l’autorisation Afficher reflètent les autorisations d’un projet pour les classeurs. Si les administrateurs Tableau souhaitent modifier les autorisations de loupe par défaut, ils peuvent le faire soit individuellement pour chaque projet, soit en bloc à l’aide de l’API des autorisations.