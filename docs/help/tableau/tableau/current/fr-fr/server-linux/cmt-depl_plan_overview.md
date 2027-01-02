---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aee4a772a25b0115f20c62a62cb6dea9db32ab60d35c61ee636049849a21e280
title: Présentation du plan de migration
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/cmt-depl_plan_overview.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/cmt-depl_plan_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77a50f2f1438936e4f3ec26b5dbdf2bbf1d7ca819d2459386b2a668efefeefe0
description: Understand the Content Migration Tool migration plan process for moving content between projects.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Présentation du plan de migration

Tableau Content Migration Tool crée un processus simplifié pour la migration de contenu Tableau Server entre des sites et des projets. Il en résulte un plan facile à suivre, vérifiable et reproductible, fonctionnant via un processus en lots, ce qui permet de migrer un nombre illimité de classeurs et de sources de données dans un processus simple et efficace.

Content Migration Tool affichera des conseils contextuels pour vous guider dans la création ou la modification d’un plan de migration. Une fois que vous avez sélectionné les sites source et de destination, un résumé de votre migration s’affiche en haut de l’écran comme suit :

![Migration d’un site Web vers un autre.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ptd-plan-summary.png)

## Limitations lors de la migration du contenu

Avant de commencer, assurez-vous de bien comprendre les limitations qui s’appliquent à la migration de contenu à l’aide de l'Content Migration Tool. Pour plus d’informations, consultez [Limitations de la migration](https://help.tableau.com/current/server-linux/fr-fr/cmt-migration_limitations.htm).

## Clés de cryptage

Chaque fichier de plan de migration est généré avec une clé de cryptage unique à l’application qui a créé le plan. Les clés de cryptage peuvent être partagées si le plan de migration doit être exécuté par une application qui n’a pas généré le fichier à l’origine. Lors du partage des clés de cryptage, vous devrez remplacer la clé existante dans l’application pour exécuter le plan de migration. Pour afficher votre clé de cryptage, sélectionnez Help > Settings.

![Menu Paramètres avec options pour l’ancienne clé de licence, les diagnostics et la clé de chiffrage de sécurité.](/tableau/current/fr-fr/server-linux/fr-fr/Img/cmt-plan-encryption.png)

Si vous allez utiliser l’utilitaire d’exécution de la console de Content Migration Tool pour les plans de migration, vous devez spécifier la clé de chiffrement à l’aide de la commande `tabcmt-runner encryption` avant d’exécuter le plan. Pour plus d’informations, consultez [Utilisation de l’utilitaire d’exécution de console Tableau Content Migration Tool](https://help.tableau.com/current/server-linux/fr-fr/cmt-deployment_console_runner.htm).

## Processus de migration

### Étape 1 : Démarrage

Le cœur du processus de migration est la création d’un plan, que vous pouvez sauvegarder et réutiliser en vue de migrations futures, ou modifier et mettre à jour si nécessaire. La première étape consiste à choisir si vous souhaitez créer un nouveau plan ou sélectionner un plan déjà enregistré.

Pour créer un nouveau plan, cliquez sur Create New Plan. Si vous avez déjà créé un plan de migration et que vous souhaitez l’utiliser, cliquez sur Browse for a Plan.

![Boutons intitulés « Créer un nouveau plan » ou « Rechercher un plan ».](/tableau/current/fr-fr/server-linux/fr-fr/Img/ptd-plan-start.jpg)

Par défaut, tous vos plans de migration enregistrés seront stockés dans le dossier `Tableau Content Migration Tool Plans` de votre dossier My Documents. Tous les plans de migration sont enregistrés avec une extension `.tcmx`, les plans récemment consultés étant listés séparément pour faciliter leur sélection :

![Chemin pour créer un nouveau plan, rechercher un plan et afficher les plans récents.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ptd-plan-recent.png)

Vous pouvez sélectionner un plan récemment consulté et le dupliquer pour modifier le plan et l’enregistrer comme nouveau plan. Sélectionnez le site à copier et cliquez sur Duplicate.

![Une icône de doublon.](/tableau/current/fr-fr/server-linux/fr-fr/Img/cmt-icon-duplicate.png)

### Étape 2 : Planification

Content Migration Tool vous guide dans l’élaboration ou la modification de votre plan de migration en six étapes.

Cliquez sur chaque étape pour obtenir des instructions détaillées :

- [Plans de migration : Sites](https://help.tableau.com/current/server-linux/fr-fr/cmt-plan_servers.htm)
- [Plans de migration : Projets source](https://help.tableau.com/current/server-linux/fr-fr/cmt-plan_source_projects.htm)
- [Plans de migration : Classeurs](https://help.tableau.com/current/server-linux/fr-fr/cmt-plan_workbooks.htm)
- [Plans de migration : Sources de données publiées](https://help.tableau.com/current/server-linux/fr-fr/cmt-plan_datasources.htm)
- [Plans de migration : Autorisations et propriété](https://help.tableau.com/current/server-linux/fr-fr/cmt-plan_users.htm)
- [Plans de migration : Scripts de migration](https://help.tableau.com/current/server-linux/fr-fr/cmt-plan_scripts.htm)
- [Plans de migration : Options de plan](https://help.tableau.com/current/server-linux/fr-fr/cmt-plan_options.htm)

### Étape 3 : Migration

Une fois que vous avez terminé votre plan, vous êtes prêt à exécuter le processus de migration par lots. Lorsque vous arrivez à l’étape finale de la migration, un résumé du plan s’affiche pour que vous puissiez le vérifier :

![Passer en revue le résumé du plan avec une liste de sources de données détaillant la source, la destination, les projets, les classeurs, les sources de données publiées et l’archivage automatique de la révision.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ptd-plan-summary-verification.png)

Si vous souhaitez modifier des aspects de votre plan, vous pouvez cliquer sur une section dans la barre latérale de gauche pour passer directement à cette phase. Lorsque vous êtes prêt, cliquez sur le bouton Run pour lancer votre migration.

Lorsque vous cliquez sur Run, l’outil de migration vous interrogera sur tout élément non enregistré de votre plan. Par défaut, tous les éléments non enregistrés sont enregistrés lorsque vous cliquez sur Yes. N’oubliez pas que vous pouvez toujours conserver votre plan précédent sans le modifier et en le dupliquant pendant la phase de démarrage du processus de migration.

![Option permettant de confirmer l’enregistrement du plan.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ptd-plan-save-confirm.png)

Votre plan de migration s’exécute et une barre d’état s’affiche pour indiquer l’avancement du plan global et de chaque classeur envoyé au serveur de destination.

![Une barre de progression indiquant le téléchargement des classeurs sources et des données de test pour 2019.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ptd-plan-status.png)

Une fois l’exécution du plan terminée, vous pouvez cliquer sur les onglets au bas de l’écran pour plus d’informations sur la migration.

#### Classeurs publiés

Published Workbooks détaille les nouveaux classeurs publiés et les projets où ils ont été migrés.

![Une table affichant les classeurs publiés, les projets et un lien pour afficher les données sur Tableau Server.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ptd-plan-pub-workbooks.png)

#### Sources de données publiées

Published Data Sources détaille les nouvelles sources de données publiées et les projets où elles ont été migrées.

#### Résultat

L’onglet Output détaille le journal de migration de votre plan.

![Informations sur une exécution de l’outil Tableau Content Migration Tool.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ptd-plan-output.png)

Vous pouvez enregistrer ce journal en cliquant sur Save Log.

![Une icône Enregistrer le journal.](/tableau/current/fr-fr/server-linux/fr-fr/Img/cmt-icon-save-log.png)

#### Erreurs et avertissements

L’onglet Errors and Warnings met en évidence tout problème survenu pendant la migration.

![Une table d’erreurs et d’avertissements, complète avec des messages, des classeurs ou des sources de données et des projets.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ptd-plan-errors.png)

Vous pouvez les corriger et réexécuter votre plan. Lorsque vous avez terminé votre migration et enregistré votre plan, cliquez sur Done pour terminer.

![Une icône Terminé.](/tableau/current/fr-fr/server-linux/fr-fr/Img/cmt-icon-done.png)

## Qui peut le faire ?

Utilisateur de site Tableau avec un rôle Explorer ou supérieur. Pour migrer un contenu, vous devez disposer des fonctionnalités **Afficher** et **Télécharger/Enregistrer une copie** pour les classeurs du site source, et des fonctionnalités **Afficher** et **Publier** pour les projets cibles sur le site de destination. Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/server-linux/fr-fr/permissions.htm).

## Autres articles de cette section