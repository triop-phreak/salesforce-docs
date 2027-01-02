---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a3bbe714178de01e93654dd1f6e1093af31ee9cc4a0475825ba47b051c03eb2
title: "Plans de migration : Projets source"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/cmt-plan_source_projects.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/cmt-plan_source_projects.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5da6ac2fc69eb0bc95e863cc191a8696f522852a6bcc8c1aa7bdeaa97ad1e3b
description: Select source projects that determine which content is available to migrate in a plan.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Plans de migration : Projets source

L’étape suivante de la création d’un plan de migration dans Tableau Content Migration Tool consiste à sélectionner les projets source. Les projets source sont les projets depuis lesquels les classeurs et les sources de données publiées seront migrés. Les projets que vous choisissez déterminent les classeurs disponibles pour la migration à l’étape suivante du plan de migration.

## Étape 1 : Sélectionner votre projet source

Vous disposez de deux options lors de la sélection de projets source : All Projects et:Specific Projects

![Interface permettant de sélectionner tous les projets à migrer avec une option d’actualisation.](/tableau/current/fr-ca/server-linux/fr-ca/Img/cmt-plan-source-proj-select-all.png)

L’option All Projects sélectionne tous les projets du site source que vous avez choisis dans l’étape Serveurs. L’option Specific Projects vous permet de sélectionner des projets spécifiques à partir du site source.

**Remarque :** les projets source doivent contenir des classeurs ou des sources de données. Content Migration Tool ne migre pas les projets vides.

![Interface de sélection de projet avec des options permettant de sélectionner des projets spécifiques pour la migration.](/tableau/current/fr-ca/server-linux/fr-ca/Img/cmt-plan-source-proj-select-specific.png)

Vous pouvez sélectionner chaque projet individuellement ou utiliser le bouton Select All puis désélectionner les projets que vous ne souhaitez pas inclure. Si vous apportez des modifications au site source pendant cette étape, vous pouvez utiliser le bouton Refresh pour mettre à jour la liste des projets.

![Un bouton intitulé « Actualiser ».](/tableau/current/fr-ca/server-linux/fr-ca/Img/cmt-plan-source-proj-refresh.png)

## Étape 2 : Sélectionner les options de projet

Une fois les projets source sélectionnés, sélectionnez les options de projet à appliquer pour l’emplacement de destination. Des options permettent de créer des projets qui n’existent pas, et également de copier les autorisations et la propriété du projet depuis l’emplacement source. Pour attribuer une nouvelle propriété de contenu en fonction des mappages d’utilisateurs, sélectionnez Appliquer les mappages d’utilisateurs.

![Menu d’options pour la création de projet et l’application de mappage des utilisateurs dans un projet de migration.](/tableau/current/fr-ca/server-linux/fr-ca/Img/cmt-plan-source-proj-options.png)

- Créer des projets de destination : créez automatiquement des projets qui n’existent pas dans l’emplacement de destination. Content Migration Tool ne créera pas de projets de destination si le projet source est vide ou si aucun classeur ou source de données n’est sélectionné(e). Par défaut, les tentatives de migration vers un projet inexistant entraîneront un échec de la migration.
- Copier les autorisations du projet : copiez les autorisations du projet source aussi fidèlement que possible.
- Copier le propriétaire du projet : copiez les paramètres de propriété du projet à partir de l’emplacement source pour désigner le propriétaire du projet.
- Appliquer les mappages d’utilisateurs : appliquez les mappages d’utilisateurs pour attribuer la propriété du contenu des projets dans l’emplacement de destination. La propriété du contenu ne sera pas appliquée si le projet de destination existe déjà. Pour plus d’informations, consultez [Plans de migration : autorisations et propriété](https://help.tableau.com/current/server-linux/fr-ca/cmt-plan_users.htm).

## Étape 3 : Passer à l’étape suivante

Une fois les projets sources sélectionnés, cliquez sur Next pour passer à la section [Plans de migration : Classeurs](https://help.tableau.com/current/server-linux/fr-ca/cmt-plan_workbooks.htm) de la phase de planification. Si vous migrez des classeurs entre deux projets sur le même site Tableau, vous choisirez votre projet de destination dans la section suivante.

## Qui peut le faire?

Utilisateur du site Tableau avec un rôle Explorer ou supérieur. Pour migrer du contenu, vous devez disposer des Fonctionnalité **Afficher** et **Télécharger/Enregistrer une copie** sur le site source, et des droits de fonctionnalités **Afficher** et **Publier** pour les projets cibles sur le site de destination. Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/server-linux/fr-ca/permissions.htm).