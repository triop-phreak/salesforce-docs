---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4935eb5c0967a141c4790a0322dae9acd3c4eb9552d8bc4b1b437f3cb82573d7
title: Maintenance de Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/blueprint/bp_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/fr-fr/bp_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 20c8b3a151ee5331ae7c17cd09991a5cd82ea0ae2d87be6eab86ceb461ff4800
description: Blueprint overview of regular maintenance activities that keep a Tableau deployment running smoothly.
---
[Passer au contenu principal](#main-content)

# Maintenance de Tableau

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité qui vous permet de réaliser une évaluation approfondie et d’améliorer la manière dont votre organisation utilise les données pour générer un impact. Pour commencer votre parcours, répondez aux questions de notre [évaluation](https://www.tableau.com/fr-fr/learn/webinars/tableaus-blueprint-self-assessment).

À mesure que l'utilisation de l'analytique se développe dans votre entreprise, Tableau va jouer un rôle critique pour la prise de décisions métier basées sur les données. Des opérations de maintenance régulières permettent de garantir le bon fonctionnement de votre déploiement Tableau. Les décisions en matière de maintenance doivent s'appuyer sur les données issues de la surveillance.

Vous devrez rendre vos processus de conduite du changement opérationnels pour prendre en charge l'utilisation croissante de l'analytique, notamment en ajustant les performances, en testant la montée en charge et en planifiant la capacité pour Tableau Server. Que ce soit pour Tableau Server ou Tableau Cloud, la planification et la réalisation des mises à niveau doivent être accompagnées de communications, de formations et de plans visant à garantir le succès de la transition vers la nouvelle version de Tableau.

## Tableau Server

Les administrateurs Tableau Server vérifient l'état du serveur, analysent et surveillent l'activité du serveur, gèrent les tâches planifiées et effectuent d'autres opérations de maintenance. Les activités de maintenance Tableau Server sont répertoriées dans le tableau ci-dessous :

<table class="table--plain"><thead><tr><th><p>Tâche</p></th><th><p>Description</p></th><th><p>Avec</p></th><th><p>Fréquence</p></th></tr></thead><tbody><tr><td><p>Synchronisation Active Directory</p></td><td><p>Synchronise les groupes Active&nbsp;Directory</p></td><td><p>Paramètres de Tableau&nbsp;Server</p></td><td><p>Tous les jours</p></td></tr><tr><td><p>Sauvegarde de l'environnement de production</p></td><td><p>Crée une copie du contenu et des paramètres dans un emplacement externe au cluster Tableau&nbsp;Server, qui sera conservée pendant au moins sept jours</p></td><td><p>TSM CLI</p></td><td><p>Tous les jours</p></td></tr><tr><td><p>Restauration de la production sur l'environnement de test</p></td><td><p>Place l'environnement de test dans l'état actuel de l'environnement de production.</p></td><td><p>TSM CLI</p></td><td><p>Avant un test de montée en charge, d'une mise à niveau ou la participation à un programme bêta</p></td></tr><tr><td><p>Maintenance de la base de données/</p><p>Nettoyage des fichiers journaux</p></td><td><p>Supprime et archive les fichiers journaux de Tableau&nbsp;Server, les fichiers temporaires et les lignes de la table http_requests dans la base de données PostgreSQL de Tableau&nbsp;Server.</p></td><td><p>TSM CLI</p></td><td><p>Tous les mois</p><p>&nbsp;</p></td></tr><tr><td><p>Test de montée en charge/<br>Planification de la capacité</p></td><td><p>Permet de comprendre la capacité de Tableau&nbsp;Server en fonction de l'environnement, des données, de la charge de travail et du profil d'utilisation</p></td><td><p>TabJolt (Windows uniquement)</p></td><td><p>Tous les trimestres</p></td></tr><tr><td><p>Gestion des ressources</p></td><td><p>Archivage du contenu obsolète qui n'a pas été utilisé depuis 180&nbsp;jours</p></td><td><p>Vue administrative</p></td><td><p>Deux à quatre fois par an, avant une mise à niveau</p></td></tr><tr><td><p>Mises à niveau</p></td><td><p>Processus permettant d'évaluer les nouvelles versions et de planifier/d'exécuter la mise à niveau</p></td><td><p>TSM CLI</p></td><td><p>À une fréquence déterminée par les sponsors et l'équipe de projet</p></td></tr></tbody></table>

## Tableau Cloud

Puisque Tableau Cloud une plate-forme analytique SaaS, sa maintenance est effectuée par Tableau. Ainsi, peu d'activités de maintenance sont requises :

<table class="table--plain"><colgroup><col style="width: 135px;"><col style="width: 460px;"><col style="width: 83px;"><col></colgroup><thead><tr><th><p>Tâche</p></th><th><p>Description</p></th><th><p>Avec</p></th><th><p>Fréquence</p></th></tr></thead><tbody><tr><td><p>Gestion de contenu obsolète</p></td><td><p>Archivage du contenu obsolète qui n'a pas été utilisé depuis 180&nbsp;jours</p></td><td><p>Vue administrative</p></td><td><p>Deux à quatre fois par an</p></td></tr><tr><td><p>Mises à niveau des clients</p></td><td><p>Processus permettant d'évaluer les nouvelles versions et de planifier/d'exécuter la mise à niveau des clients</p></td><td><p>Test des clients</p></td><td><p>Au moment de la publication de la version</p></td></tr></tbody></table>

## Autres articles de cette section