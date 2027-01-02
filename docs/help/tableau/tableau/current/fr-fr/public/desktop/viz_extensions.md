---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 31cbbbd0fe1b1d42235f69febdaca849b37bc8c48566d31d855dcaa11150ba53
title: Ajouter des extensions de visualisation à votre feuille de calcul
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/viz_extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/viz_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 295e669de320e850b6137feb0a284ddce8181a959b3561387deb0e241d7d2a0f
description: Add Viz Extensions to a worksheet to extend visual capabilities.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Ajouter des extensions de visualisation à votre feuille de calcul

Les extensions de visualisation sont des applications Web qui peuvent étendre les capacités visuelles natives de Tableau.Les extensions de visualisation donnent aux utilisateurs la possibilité d’interagir avec des types de visualisation personnalisés sur leurs feuilles de calcul.

Les extensions Tableau développent les fonctionnalités des feuilles de calcul à l’aide d’applications Web créées par Tableau, les partenaires Tableau et des développeurs tiers de notre communauté.Si vous êtes un développeur et que vous souhaitez créer vos propres extensions, consultez [Documentation de l’API Tableau Extensions](https://tableau.github.io/extensions-api/) sur GitHub.

Une extension de visualisation est similaire à un [extension du tableau de bord](https://help.tableau.com/current/pro/desktop/fr-fr/dashboard_extensions.htm?_gl=1*uu9rzu*_ga*MTY0NjQ4Mjc3NS4xNzA3NzcyMzUx*_ga_8YLN0SNXVS*MTcxMjE2NjcxNC41NC4xLjE3MTIxNzA1MzUuMC4wLjA.) en ce sens qu’il s’agit d’une application Web hébergée sur [Tableau Exchange](https://exchange.tableau.com/fr-fr/).Elle diffère d’une extension de tableau de bord en ce que vous l’ajoutez à une feuille de calcul lors de la création de la visualisation, au lieu de l’ajouter à un tableau de bord en tant qu’objet.

## Ajouter une extension de visualisation à une feuille de calcul

Vous pouvez ajouter une extension de visualisation à votre feuille de calcul via la fiche Repères de deux manières.Si vous l’avez déjà téléchargée via Tableau Exchange, vous pouvez l’ajouter en tant que fichier local.Sinon, vous pouvez la télécharger depuis Tableau Exchange lors de la création de votre visualisation.

### Ajouter une extension de visualisation en tant que fichier local

Si vous avez déjà sélectionné et téléchargé une extension de visualisation depuis Tableau Exchange, elle sera enregistrée sur votre ordinateur en tant que fichier .trex.

1. Ouvrez un classeur Tableau et connectez-vous à votre source de données.
2. Dans une feuille de calcul, sur la fiche Repères, développez le menu déroulant Type de repère.
3. Sous Extensions de visualisation, sélectionnez Ajouter une extension.  
      
    ![Menu déroulant de la fiche Repères avec l’option Extensions de visualisation.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/viz_ext_marks_AddExt.png)
4. Dans la boîte de dialogue Ajouter une extension qui s’affiche, sélectionnez Accéder aux extensions locales de visualisation.  
      
    ![Boîte de dialogue Ajouter une extension avec l’option Accéder aux extensions locales de visualisation.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/viz_ext_addlocal.png)
5. Accédez au fichier .trex enregistré et ouvrez-le.
6. Si vous y êtes invité, autorisez ou interdisez l’accès de l’extension de visualisation aux données du classeur.

L’extension de visualisation est chargée dans la vue et le type de repère prend le nom de l’extension de visualisation.

### Ajouter une extension de visualisation lors de la création de votre visualisation

Si vous n’avez pas encore sélectionné et téléchargé une extension de visualisation, vous pouvez le faire lors du processus de création d’une visualisation.

1. Ouvrez un classeur Tableau et connectez-vous à votre source de données.
2. Dans une feuille de calcul, sur la fiche Repères, développez le menu déroulant Type de repère.
3. Sous Extensions de visualisation, sélectionnez Ajouter une extension.  
      
    ![Menu déroulant de la fiche Repères avec l’option Extensions de visualisation.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/viz_ext_marks_AddExt.png)
4. Dans la boîte de dialogue Ajouter une extension qui apparaît, sélectionnez l’extension de visualisation que vous souhaitez charger sur votre feuille de calcul.Dans cet exemple, nous chargeons un diagramme de Sankey créé par Tableau.  
      
    ![Boîte de dialogue Ajouter une extension permettant de rechercher et d’ajouter une extension depuis Tableau Exchange.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/viz_ext_addext.png)
5. Si vous y êtes invité, autorisez ou interdisez l’accès de l’extension de visualisation aux données du classeur.Pour plus d’informations, consultez Sécurité des données, extensions réseau et extensions en mode Sandbox.
6. Sélectionnez Ouvrir.  
      
    ![Page de description Tableau Exchange du diagramme de Sankey, développé par Tableau.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/viz_ext_exchange.png)

L'extension de visualisation est chargée dans la vue et le type de repère prend le nom de l'extension de visualisation.  
  
![Menu déroulant de la fiche Repères avec l’extension Sankey agrandie dans la section Extensions de visualisation.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/viz_ext_add_sankey.png)

## Utiliser la fiche Repères pour coder vos repères

Faites glisser les champs sur les zones de codage de la fiche Repères pour créer la visualisation. Les zones de codage Repère et les options de mise en forme sont déterminées par le développeur.Consultez la description de l’extension sur Tableau Exchange pour plus d’informations sur l’extension de visualisation que vous chargez.

Pour utiliser l’extension Sankey, suivez ces instructions de codage :

L’extension Sankey est conçue pour utiliser un codage spécifique à l’extension pour les **niveaux** et les **liens**.Ceux-ci peuvent être utilisés avec les zones de codage de repères intégrées Infobulle et Détails pour créer l’extension Sankey sur la feuille de calcul.

- **Niveau** : les niveaux Sankey représentent les dimensions catégorielles liées par l’extension Sankey.Dans cette extension, vous pouvez inclure jusqu’à 5 dimensions discrètes sous forme de niveaux.
- **Lien** : les liens Sankey relient les catégories à travers l’extension Sankey.Ce codage dimensionne la largeur de chaque lien en fonction d’une mesure numérique.

## Gérer les extensions de classeur

Depuis Tableau 2026.2, vous pouvez afficher, supprimer ou remplacer toutes les extensions utilisées dans votre classeur depuis un seul emplacement.

Pour gérer vos extensions :

1. Dans la barre d’outils, sélectionnez Analyse, puis Gérer les extensions de classeur.  
      
    ![Un menu déroulant Analyse affichant divers paramètres et une option Gérer les extensions de classeur en surbrillance.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/vizext_manageextensions.png)
2. Dans la boîte de dialogue Gérer les extensions de classeur, sélectionnez l’extension que vous souhaitez gérer.  
      
    ![Une fenêtre de dialogue Gérer les extensions de classeur affichant les détails de l’extension Sankey sélectionnée.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/vizext_manageextension_dialog.png)
3. Choisissez l’une des action suivantes :
    
    **Supprimer l’extension** : sélectionnez Supprimer pour supprimer l’extension de votre classeur.Vous pouvez voir où l’extension est actuellement utilisée dans la boîte de dialogue Extensions de classeur.La suppression d’une extension la supprime de l’ensemble des feuilles de calcul, tableaux de bord et histoires.Les visualisations utilisant l’extension passent au type de repère Automatique sur la fiche Repères.
    
    **Remplacer l’extension :** sélectionnez Remplacer pour passer à une autre extension.Sélectionnez l’extension que vous souhaitez utiliser, puis cliquez sur Confirmer.Le remplacement d’une extension remplace chaque instance de l’extension dans l’ensemble du classeur.Tableau s’efforce de conserver vos paramètres dans la mesure du possible, mais les paramètres peuvent varier selon les extensions ou les versions.
4. Une fois que vous avez terminé les mises à jour, sélectionnez OK.

Remarque : si votre classeur ne contient pas d’extensions, la boîte de dialogue affiche un message « Aucune extension dans ce classeur ».

## Vérifier que les extensions sont autorisées sur Tableau Cloud

Si vous ne parvenez pas à ajouter une extension de visualisation, vérifiez si les extensions ont été autorisées sur votre site.Un administrateur Tableau doit autoriser l’exécution d’extensions sur un site et ajouter les extensions réseau à une liste d’autorisations.Les administrateurs ne doivent autoriser que les extensions que vous avez testées et approuvées.

Pour en savoir plus sur l’ajout d’extensions réseau à une liste d’autorisations, consultez [Aide de Tableau : Modifier les paramètres par défaut d’un site](https://help.tableau.com/current/server/fr-fr/dashboard_extensions_server.htm#change-the-default-settings-for-a-site).

### Sécurité des données, extensions Tableau approuvées et extensions réseau

Les extensions sont des applications Web qui se présentent sous deux formes :

- _Les extensions Tableau approuvées_ ont été spécifiquement vérifiées et déployées sur des hôtes gérés par Tableau.Il s’agit notamment d’extensions développées et gérées par Tableau, d’extensions créées par des partenaires Tableau Exchange et déployées avec le service de vérification et d’hébergement de Tableau, ainsi que d’extensions au sein de notre ancien hôte d’extensions en mode sandbox.
- _Les extensions réseau_ sont hébergées par un hôte tiers.Ces extensions permettent aux développeurs de gérer la livraison de leurs extensions sans l’intermédiaire de Tableau.Il s’agit notamment des extensions que les partenaires gèrent directement pour fournir un meilleur support de production, des extensions hébergées et déployées au sein de votre réseau local et des extensions qui nécessitent une communication avec des services tiers extérieurs à Tableau.

Avant d’autoriser une extension réseau, assurez-vous que vous faites confiance au développeur et au site Web qui l’héberge.Vous trouverez des informations sur l’URL où l’extension est hébergée et le type d’accès aux données demandé par le développeur dans la boîte de dialogue Gérer les extensions de classeur.  
  
![Une fenêtre de dialogue Gérer les extensions de classeur affichant une section des détails de l’extension en surbrillance.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/vizext_manageextension_dialog_magnified.png)

Par défaut, les extensions utilisent le protocole HTTPS qui garantit un canal crypté pour l’envoi et la réception de données et assure un certain degré de confidentialité et de sécurité.Pour plus d’informations sur la sécurité des données lors de l’utilisation des extensions, consultez [Sécurité des extensions - Meilleures pratiques de déploiement](https://help.tableau.com/current/server/fr-fr/security_extensions.htm).

### Autoriser ou interdire l’accès à une extension réseau

Par défaut, les extensions réseau doivent demander l’autorisation de s’exécuter.Cette boîte de dialogue d’autorisations fournit des informations sur le serveur tiers depuis lequel elle est hébergée et sur le niveau d’accès aux données requis par l’extension.Nous vous recommandons de vérifier ces informations avant d’autoriser l’exécution d’une extension.

Les extensions accèdent généralement aux données visibles dans une vue.Une extension peut demander un accès plus approfondi aux données dans le classeur lorsqu’elle demande un « accès aux données complètes ».Cela peut inclure l’accès aux données sous-jacentes complètes, aux noms de tables et de champs des sources de données, ainsi qu’aux informations sur les connexions de sources de données.Avant d’autoriser l’exécution de l’extension dans le classeur, vous devez vérifier les informations déclarées dans la boîte de dialogue d’autorisation de l’extension et décider si vous souhaitez autoriser ou refuser l’exécution de l’extension et son accès à ces données.

### Réinitialiser l’accès aux données pour votre réseau extension

Si vous choisissez Refuser au lieu d’Autoriser dans la boîte de dialogue Autorisation de l’extension, l’extension ne se chargera pas sur votre feuille de calcul.Si vous faites confiance à l’extension et que vous souhaitez autoriser l’accès, vous pouvez réinitialiser les autorisations en ajoutant à nouveau la même extension de visualisation dans le classeur, ce qui rechargera la boîte de dialogue d’invite d’autorisation.

### S’assurer que l’extension dispose des autorisations nécessaires pour accéder au classeur ou à la vue

Si vous publiez un classeur contenant une extension, assurez-vous que l’extension a accès aux données visibles dans la vue.Les données visibles sont aussi appelées « données résumées ».Pour accorder cet accès sur Tableau Server ou Tableau Cloud, assurez-vous que le classeur ou la vue peut accorder l’autorisation Télécharger les données résumées.L’extension ne télécharge pas vos données.Elle a juste besoin d’une autorisation pour pouvoir interagir avec les données de la vue.

Selon si vous avez choisi ou non d’afficher les feuilles sous forme d’onglets lors de la publication du classeur, vous définissez l’autorisation Télécharger les données résumées au niveau du classeur ou de la vue.Si les feuilles n’étaient pas affichées sous forme d’onglets, vous définissez l’autorisation au niveau de la vue.

Si vous publiez le classeur ou la vue sur Tableau Public, l’extension doit également accéder aux données visibles.Pour accorder l’autorisation, ouvrez Paramètres et sélectionnez Autoriser l’accès.

## Vérifier que JavaScript est activé dans Tableau Desktop

Les extensions de visualisation interagissent avec les données en utilisant la bibliothèque de l’API Tableau Extensions, qui est une bibliothèque JavaScript.Si vous voulez utiliser des extensions, assurez-vous que JavaScript est activé dans les paramètres de sécurité :

Choisissez Aide > Paramètres et Performances > Définir la sécurité des vues Web du tableau de bord > Activer JavaScript.

## Obtenir de l’aide pour les extensions de visualisation créées par des tiers ou des partenaires Tableau

Les extensions créées par des tiers ou des partenaires Tableau ne sont pas directement prises en charge par Tableau.Toutefois, si vous avez besoin d’aide, certains développeurs d’extensions fournissent un lien vers le site Web des développeurs où vous pouvez obtenir de l’aide.

Pour obtenir de l’aide :

1. Recherchez le lien du site Web des développeurs dans la boîte de dialogue Gérer les extensions de classeur ou sur la page de description de l’extension dans Tableau Exchange.
2. Localisez l’ID et la version de l’extension dans la boîte de dialogue Gérer les extension de classeur.Il est essentiel de fournir ces détails au développeur pour le dépannage, car ils permettent de vérifier si une version obsolète est utilisée et d’identifier la source du problème.
3. Contactez directement le développeur de l’extension via le site Web des développeurs.

Pour toute question concernant l’API Extensions, nous encourageons les développeurs à partager leurs questions et à demander de l’aide via le [canal Slack DataDev](https://tableau-datadev.slack.com/archives/CHJ9BHKG9) ou à [soumettre un problème sur GitHub](https://github.com/tableau/extensions-api/issues) pour l’API Extensions.