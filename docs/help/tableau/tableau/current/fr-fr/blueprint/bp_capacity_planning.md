---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 257e3bc6b7896534c64cddf37e00aeadf3385a769bd04c4ab78ccec9c6989c06
title: Planification de la capacité
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/blueprint/bp_capacity_planning.md
canonical_url: https://help.tableau.com/current/blueprint/fr-fr/bp_capacity_planning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac1c300d9459f9420e2ca677270eb837a33a2fc43534d5243036985dc4cc4fb1
description: Blueprint guidance on capacity planning to sustain Tableau Server performance as workloads grow.
---
[Passer au contenu principal](#main-content)

# Planification de la capacité

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité qui vous permet de réaliser une évaluation approfondie et d’améliorer la manière dont votre organisation utilise les données pour générer un impact. Pour commencer votre parcours, répondez aux questions de notre [évaluation](https://www.tableau.com/fr-fr/learn/webinars/tableaus-blueprint-self-assessment).

Remarque : cette rubrique s'applique uniquement à Tableau Server.

Pour garantir des performances optimales et une capacité suffisante pour Tableau Server, afin de gérer les charges de travail toujours plus importantes, vous devez planifier votre croissance. La planification de la capacité vous permet d'adapter votre infrastructure à l'utilisation croissante de l'analytique et à son adoption rapide dans l'ensemble de l'entreprise, en garantissant une marge suffisante et en réduisant la probabilité de conflits sur les ressources et leur partage. Les données sur les performances, les calendriers d'intégration des utilisateurs et les résultats des tests de montée en charge permettent de déterminer le dimensionnement futur du serveur et de planifier la capacité.

Facteurs pouvant influer sur la planification de la capacité :

- La publication d'un nouvel ensemble de sources de données, couplées à un tableau de bord qui suscite l'intérêt dans l'ensemble de l'entreprise.
- Les compétences et l'utilisation de l'analytique qui occupent une place de plus en plus importante dans les opérations de l'entreprise au quotidien.
- Les nouvelles fonctionnalités de la plate-forme, pouvant augmenter les interactions des utilisateurs.
- L'évolution de la stratégie de données qui sous-tend ces tableaux de bord, notamment en termes de volume, de complexité, de changements de technologie pour la base de données, de sécurité des utilisateurs, etc.

Pour compléter le tableau ci-dessous, vous pouvez agréger le nombre d'utilisateurs figurant dans l'onglet [Utilisateurs de Tableau](https://help.tableau.com/current/blueprint/fr-fr/bp_users.htm) du [Planificateur Tableau Blueprint](https://mkt.tableau.com/TableauBlueprintPlanner_fr-FR.xlsx).

<table class="table--plain"><thead><tr><th><p>&nbsp;</p></th><th><p>Année&nbsp;1*</p></th><th><p>Année&nbsp;2</p></th><th><p>Année 3</p></th></tr></thead><tbody><tr><td><p>Nombre total d'utilisateurs</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Nœuds</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Nombre total de cœurs</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr></tbody></table>

Remarque : en fonction du nombre d'utilisateurs et du taux d'intégration, vous pouvez envisager des intervalles de semestriels, trimestriels ou mensuels.