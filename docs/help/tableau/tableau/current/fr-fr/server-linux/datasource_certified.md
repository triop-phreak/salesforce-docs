---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e9298679c7260e834c9f24ed7765369b226e451d97800d16da75aef44ee2715
title: Utiliser la certification pour aider les utilisateurs à trouver des données fiables
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/datasource_certified.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/datasource_certified.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 262a77b7c520b412938a65677e84fc91bc8658249e6f4860e2e6e6a46c96d4ef
description: Certify data sources to help users find trusted, recommended data on Tableau Server or Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Utiliser la certification pour aider les utilisateurs à trouver des données fiables

Dans un environnement en libre-service avec plusieurs publicateurs, il arrive fréquemment qu’un projet sur Tableau Server contienne divers contenus portant un nom identique ou basés sur des données sous-jacentes identiques ou similaires, ou encore publiés sans aucune information descriptive. Lorsque c’est le cas, les analystes peuvent s’interroger sur la fiabilité des données qu’ils vont utiliser.

Pour aider vos utilisateurs à trouver les données fiables et recommandées pour leur type d’analyse, vous pouvez _certifier_ les données qui sont conformes aux normes de votre entreprise en matière de données.

La certification complète la fonctionnalité [Programmation d’apprentissage du moteur de recommandations](https://help.tableau.com/current/server-linux/fr-fr/maintenance_set.htm#Recommendations_admin) en proposant un moyen de promouvoir des sources de données via la curation.

Outre la certification des sources de données publiées, si vous possédez une licence Data Management pour Tableau Server ou Tableau Cloud :

- Si Tableau Catalog est activé, vous pouvez certifier les bases de données et les tables associées à votre contenu Tableau. (Pour plus d’informations sur Tableau Catalog, consultez « À propos de Tableau Catalog » dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-fr/dm_catalog_overview.htm) ou [Tableau Cloud](https://help.tableau.com/current/online/fr-fr/dm_catalog_overview.htm).)
- Depuis Tableau 2022.1, vous pouvez certifier des connexions virtuelles et des tables de connexions virtuelles.

## Comment la certification aide les utilisateurs à trouver des données fiables

Lorsque vous certifiez une ressource, les utilisateurs voient un badge vert ou une coche verte, selon l’emplacement d’affichage de la ressource.

![Badge certifié sur la base de données](/tableau/current/fr-fr/server-linux/fr-fr/Img/datasource_cert_badge_1.png)

![Badge certifié sur la source de données telle qu’elle apparaît dans la création Web ou Desktop](/tableau/current/fr-fr/server-linux/fr-fr/Img/datasource_cert_badge_2.png)

![Badge certifié sur la source de données telle qu’elle apparaît dans la liste des serveurs](/tableau/current/fr-fr/server-linux/fr-fr/Img/datasource_cert_badge_3.png)

Les sources de données certifiées ont un niveau plus élevé dans les résultats de la recherche et sont ajoutées aux sources de données recommandées.

Vous pouvez en outre ajouter des notes sur le statut de certification. Elles apparaîtront lorsque les utilisateurs cliquent sur un badge, ou dans une infobulle lorsqu’ils survolent l’icône de la source de données dans la création Web ou Tableau Desktop. Les informations indiquent également qui a certifié la source de données.

![](/tableau/current/fr-fr/server-linux/fr-fr/Img/datasource_cert_badge_tooltip.png)

## Créer des recommandations de sélection des sources de données à certifier

Comme la plupart des fonctions Tableau, la certification est flexible. Vous pouvez définir pour votre entreprise les critères que vous utilisez pour déterminer quand certifier une ressource. Dans ce cas, documentez et partagez vos recommandations. Ces recommandations vous aident, vous-même, d’autres administrateurs et responsable de projets, à être cohérents dans vos choix de certification. Elles peuvent également aider les utilisateurs à comprendre ce que la certification signifie.

Que vous utilisiez les mêmes critères de certification à travers tous les projets, ou que vous définissiez des critères uniques pour chaque projet, il est important de bien comprendre ce que signifie la certification dans votre environnement.

## Qui peut certifier des données

Pour certifier une source de données publiée, vous devez :

- Être un administrateur de serveur ou de site, _ou_
- Posséder un rôle sur le site Explorer (peut publier) ou Creator _et_ être le propriétaire du projet ou avoir la capacité de Responsable de projet sur le projet contenant les données que vous voulez certifier.

Pour certifier les connexions virtuelles et les tables de connexion virtuelles, vous devez posséder une licence Data Management dans votre environnement et vous devez :

- Être un administrateur de serveur ou de site, _ou_
- Posséder un rôle sur le site Explorer (peut publier) ou Creator _et_ être le propriétaire du projet ou avoir la capacité de Responsable de projet sur le projet contenant les données que vous voulez certifier.

Pour certifier des bases de données ou des tables, vous devez avoir activé Tableau Catalog dans votre environnement et vous devez :

- Être un administrateur de serveur ou de site, _ou_
- Disposer de la capacité Définir les autorisations sur la base de données pour certifier cette base de données ou toute table qui en dépend.

## Comment certifier les données

Les données que vous pouvez certifier dépendent des autorisations qui vous ont été accordées et si vous disposez ou non d’une licence Data Management et Tableau Catalog activé dans votre environnement.

- Tous les utilisateurs disposant des autorisations appropriées peuvent certifier les sources de données.
- Si vous avez une licence Data Management, les utilisateurs disposant des autorisations appropriées peuvent également certifier des connexions virtuelles et des tables de connexions virtuelles.
- Si vous possédez une licence Data Management et que Tableau Catalog est activé, les utilisateurs disposant d’autorisations peuvent également certifier les bases de données, les tables et les fichiers.

Pour certifier une ressource :

Remarque : à partir de Tableau Cloud de février 2024 et Tableau Server 2024.2, vous ajoutez et supprimez des certifications à l’aide de la boîte de dialogue consolidée Étiquettes de données au lieu de boîtes de dialogue distinctes pour chaque type d’étiquette. Pour des informations sur la boîte de dialogue Étiquettes de données, voir [Boîte de dialogue Étiquettes de données](https://help.tableau.com/current/server-linux/fr-fr/dm_labels.htm#data-labels-dialog).

1. Recherchez la ressource ou accédez-y. Les étapes dépendent du type de ressource que vous souhaitez certifier :
    - Source de données ou connexion virtuelle : dans la page Explorer, sélectionnez Toutes les sources de données ou Toutes les connexions virtuelles.
    - Table des connexions virtuelles : dans la page Explorer, sélectionnez Toutes les connexions virtuelles , puis sélectionnez la connexion virtuelle qui contient la table des connexions virtuelles que vous souhaitez certifier. Sélectionnez ensuite la table de connexion virtuelle.
    - Base de données ou table : dans la page Explorer, accédez à la base de données ou à la table. Sinon, dans la page Ressources externes, sélectionnez Bases de données et fichiers ou Tables et objets.
2. Dans la page, sélectionnez le menu Autres actions (...) à côté du nom de la ressource que vous voulez certifier.
3. Sélectionnez Étiquettes de données > Certification (ou Modifier la certification dans Tableau Server 2023.1 et versions antérieures)
4. Cochez la case Certifié. (Dans les versions antérieures de Tableau Server, utilisez le commutateur.)
5. Ajoutez un message si vous le souhaitez. Il fournira aux utilisateurs un contexte concernant le statut de la certification, l’utilisation prévue des données ou autres informations utiles. Les informations que vous ajoutez à la section Message apparaissent dans l’infobulle du badge de certification (mentionné précédemment dans [Comment la certification aide les utilisateurs à trouver des données fiables](#certify-how-it-helps)). Vous pouvez mettre en forme le texte d’un message en gras, souligné et italique, et inclure un lien ou une image. Pour voir des conseils de mise en forme du texte, cliquez sur l’icône d’information (i) au-dessus du bouton Enregistrer. (À partir de Tableau Cloud en février 2024, le message est facultatif, alors qu’il était obligatoire dans les versions antérieures de Tableau Cloud et Tableau Server.)
    
    ![](/tableau/current/fr-fr/server-linux/fr-fr/Img/datasource_cert_certify_checkbox.png)
6. Sélectionnez Enregistrer.

## Personnaliser la certification

Depuis Tableau Cloud de juin 2023 et Tableau Server 2023.3, à l’aide du gestionnaire d’étiquettes dans la page Étiquettes de données ou de l’API REST, un administrateur peut modifier la description de la certification que les utilisateurs voient dans la boîte de dialogue correspondante. Pour plus d’informations, consultez [Gérer les étiquettes de données](https://help.tableau.com/current/server-linux/fr-fr/dm_labels_manage.htm).