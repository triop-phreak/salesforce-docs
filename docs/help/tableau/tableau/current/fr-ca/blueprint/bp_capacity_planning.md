---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b1d5a5a7d3f3697317091f98298ec2e268f1f9fa32aefcb1f83c887399ff24d
title: Planification de la capacité
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/blueprint/bp_capacity_planning.md
canonical_url: https://help.tableau.com/current/blueprint/fr-ca/bp_capacity_planning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2cc1ad9ff81d0cd38c76782743d893012d8221437af0679c1aecf00b993e7bd9
description: Blueprint guidance on capacity planning to sustain Tableau Server performance as workloads grow.
---
[Passer au contenu principal](#main-content)

# Planification de la capacité

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité vous permettant d’approfondir et d’améliorer la façon dont votre organisation utilise les données pour générer de l’impact. Pour commencer votre voyage, faites notre [évaluation](https://www.tableau.com/fr-ca/learn/webinars/tableaus-blueprint-self-assessment).

Remarque : Cet article s’applique uniquement à Tableau Server.

Pour garantir les performances optimales de Tableau Server et une capacité suffisante pour s’occuper des charges de travail croissantes, vous devez planifier votre croissance. La planification de la capacité vous permet d’élargir votre infrastructure grâce à l’utilisation accrue de l’analytique et à l’adoption rapide à l’échelle de votre organisation, en veillant à ce qu’une marge de manœuvre suffisante soit maintenue et en réduisant la probabilité de conflits liés aux ressources partagées. Les données sur les performances, les calendriers d’intégration des utilisateurs et les résultats des tests de montée en charge permettent de déterminer le dimensionnement futur du serveur et de planifier la capacité.

Facteurs qui peuvent influer sur la planification des capacités :

- Un nouvel ensemble de sources de données couplé à un tableau de bord qui attire l’attention de toute l’entreprise.
- Compétences et utilisation accrues de l’analytique qui sont ancrées dans les activités quotidiennes de l’entreprise.
- Nouvelles fonctionnalités publiées dans la plateforme, qui peuvent augmenter l’interactivité des utilisateurs dans l’ensemble.
- Changement de stratégie de données sous-jacente alimentant ces tableaux de bord, en matière de volume, de complexité, de changement dans la technologie des bases de données, de sécurité des utilisateurs, etc.

Pour remplir le tableau ci-dessous, vous devez agréger le nombre d’utilisateurs à partir de l’onglet [Utilisateurs de Tableau](https://help.tableau.com/current/blueprint/fr-ca/bp_users.htm) dans le [Planificateur Tableau Blueprint](https://mkt.tableau.com/TableauBlueprintPlanner_fr-ca.xlsx).

<table class="table--plain"><thead><tr><th><p>&nbsp;</p></th><th><p>Année&nbsp;1*</p></th><th><p>Année&nbsp;2</p></th><th><p>Année&nbsp;3</p></th></tr></thead><tbody><tr><td><p>Nombre total d’utilisateurs</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Nœuds</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Nombre total de cœurs</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr></tbody></table>

Remarque : Selon le nombre d’utilisateurs et le taux d’intégration, vous pouvez envisager des intervalles semi-annuels, trimestriels ou mensuels.