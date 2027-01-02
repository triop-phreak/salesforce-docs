---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3216c018cb873223d872f6d312de5c530249d52f2033d991c5497e210c6dd000
title: Maintenance de Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/blueprint/bp_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/fr-ca/bp_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd0fca0191edf98731b4e4fff3a2fe6dfcca565c9b710ef782f03514d15ffcde
description: Blueprint overview of regular maintenance activities that keep a Tableau deployment running smoothly.
---
[Passer au contenu principal](#main-content)

# Maintenance de Tableau

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité vous permettant d’approfondir et d’améliorer la façon dont votre organisation utilise les données pour générer de l’impact. Pour commencer votre voyage, faites notre [évaluation](https://www.tableau.com/fr-ca/learn/webinars/tableaus-blueprint-self-assessment).

À mesure que l’utilisation de l’analytique croîtra dans votre organisation, Tableau deviendra de plus en plus un outil essentiel pour les décisions métier basées sur les données. Des opérations de maintenance régulières permettent de garantir le bon fonctionnement de votre déploiement Tableau. Les décisions en matière de maintenance doivent s’appuyer sur les données issues de la surveillance.

Vous devrez rendre vos processus de conduite du changement opérationnels pour prendre en charge l’utilisation croissante de l’analytique, notamment en ajustant les performances, en testant la montée en charge et en planifiant la capacité pour Tableau Server. Que ce soit pour Tableau Server ou Tableau Cloud, la planification et la réalisation des mises à niveau doivent être accompagnées de communications, de formations et de plans visant à garantir le succès de la transition vers la nouvelle version de Tableau.

## Tableau Server

Les administrateurs Tableau Server vérifient l’état du serveur, analysent et surveillent l’activité du serveur, gèrent les tâches planifiées et effectuent d’autres opérations de maintenance. Les activités de maintenance de Tableau Server sont données dans le tableau ci-dessous :

<table class="table--plain"><thead><tr><th><p>Tâche</p></th><th><p>Description</p></th><th><p>Outil</p></th><th><p>Fréquence</p></th></tr></thead><tbody><tr><td><p>Synchronisation Active&nbsp;Directory</p></td><td><p>Synchronise les groupes Active&nbsp;Directory</p></td><td><p>Paramètres de Tableau&nbsp;Server</p></td><td><p>Tous les jours</p></td></tr><tr><td><p>Sauvegarde de l’environnement de production</p></td><td><p>Crée une copie du contenu et des paramètres à un endroit situé en dehors du groupement Tableau&nbsp;Server; ces copies sont conservées pour les sept derniers jours</p></td><td><p>Interface en ligne de commande de TSM</p></td><td><p>Tous les jours</p></td></tr><tr><td><p>Restauration de la production dans l’environnement de test</p></td><td><p>Place l’environnement de test dans l’état actuel de l’environnement de production</p></td><td><p>Interface en ligne de commande de TSM</p></td><td><p>Avant d’effectuer un test de charge, de tester une mise à niveau ou de participer à un programme bêta</p></td></tr><tr><td><p>Maintenance de la base de données</p><p>Nettoyage des fichiers journaux</p></td><td><p>Supprime et archive les fichiers journaux, les fichiers temporaires et les lignes de la table http_requests de Tableau&nbsp;Server dans la base de données PostgreSQL</p></td><td><p>Interface en ligne de commande de TSM</p></td><td><p>Tous les mois</p><p>&nbsp;</p></td></tr><tr><td><p>Test de charge<br>Planification de la capacité</p></td><td><p>Permet de comprendre la capacité de Tableau&nbsp;Server en fonction de l’environnement, des données, de la charge de travail et du profil d’utilisation</p></td><td><p>TabJolt (Windows seulement)</p></td><td><p>Tous les trimestres</p></td></tr><tr><td><p>Gestion des ressources</p></td><td><p>Archivage du contenu obsolète qui n’a pas été utilisé depuis 180&nbsp;jours</p></td><td><p>Vue administrative</p></td><td><p>Deux à quatre fois par année, avant une mise à niveau</p></td></tr><tr><td><p>Mises à niveau</p></td><td><p>Processus permettant d’évaluer les nouvelles versions et de planifier ou d’exécuter la mise à niveau</p></td><td><p>Interface en ligne de commande de TSM</p></td><td><p>Fréquence convenue entre les responsables et l’équipe de projet</p></td></tr></tbody></table>

## Tableau Cloud

Étant donné que Tableau Cloud est une plateforme d’analytique offerte sous forme de logiciel-service, sa maintenance est effectuée par Tableau. Ainsi, peu d’activités de maintenance sont requises :

<table class="table--plain"><colgroup><col style="width: 135px;"><col style="width: 460px;"><col style="width: 83px;"><col></colgroup><thead><tr><th><p>Tâche</p></th><th><p>Description</p></th><th><p>Outil</p></th><th><p>Fréquence</p></th></tr></thead><tbody><tr><td><p>Gestion de contenu obsolète</p></td><td><p>Archivage du contenu obsolète qui n’a pas été utilisé depuis 180&nbsp;jours</p></td><td><p>Vue administrative</p></td><td><p>Deux à quatre fois par année</p></td></tr><tr><td><p>Mise à niveau des clients</p></td><td><p>Processus permettant d’évaluer les nouvelles versions et de planifier ou d’exécuter la mise à niveau des clients</p></td><td><p>Test des clients</p></td><td><p>Selon le lancement des versions</p></td></tr></tbody></table>

## Autres articles de cette section