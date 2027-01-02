---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d978e4b926ca17b9dce26d1d42b592d77f8062018266e3ca1fcfd554d61664e
title: Rôles et responsabilités pour les mesures
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/blueprint/bp_tableau_admin_roles_responsibilities.md
canonical_url: https://help.tableau.com/current/blueprint/fr-fr/bp_tableau_admin_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46a54e1f6efec121fb5df061c03dedaa730aca8a745721638ac8c0671c9ff7c4
description: Blueprint guidance on assigning measurement and monitoring responsibilities to admin roles.
---
[Passer au contenu principal](#main-content)

# Rôles et responsabilités pour les mesures

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité qui vous permet de réaliser une évaluation approfondie et d’améliorer la manière dont votre organisation utilise les données pour générer un impact. Pour commencer votre parcours, répondez aux questions de notre [évaluation](https://www.tableau.com/fr-fr/learn/webinars/tableaus-blueprint-self-assessment).

Lors de la phase de planification initiale, vous avez défini et attribué [Rôles et responsabilités de l'équipe de projet Tableau](https://help.tableau.com/current/blueprint/fr-fr/bp_project_team_roles_responsibilities.htm). En fonction de la taille de l'organisation et du déploiement, les responsabilités en matière de mesure et de surveillance peuvent être réparties entre différentes équipes.

Vous devez au moins prévoir un administrateur Tableau Server ou un administrateur de site Tableau Cloud. Si votre déploiement Tableau est récent ou limité, une seule personne peut assumer l'ensemble des responsabilités de surveillance et de mesure et effectuer les tâches quotidiennes liées à l'organisation du contenu, aux autorisations et à la gestion des utilisateurs et groupes. Pour les déploiements plus importants, ces rôles s'orientent principalement sur l'aspect technique de la plate-forme et sur la surveillance des applications Tableau Server ou Tableau Cloud uniquement. Pour en savoir plus, consultez la rubrique [Rôles et responsabilités pour la surveillance](https://help.tableau.com/current/blueprint/fr-fr/bp_administrative_roles_responsibilities.htm).

Lorsque vous commencez à déployer Tableau à plus grande échelle, il est nécessaire de déléguer les responsabilités liées à la mesure de l'utilisation du contenu, de l'engagement utilisateur et de l'adoption à des personnes maîtrisant davantage les objectifs métier, les métriques clés ainsi que les comportements et le trafic attendus selon l'aspect concerné. Les rôles d'administrateur de site Tableau et de responsable de projet comprennent des responsabilités administratives précises. Les administrateurs de site sont chargés de l'administration des sites Tableau Server ou Tableau Cloud, tandis que les responsables de projet s'occupent de l'administration des projets.

<table class="table--plain"><thead><tr><th><p>Rôle Tableau</p></th><th><p>Responsabilités en matière de mesure</p></th></tr></thead><tbody><tr><td><p>Administrateur de site Tableau</p></td><td><p>Lorsque des sites doivent isoler un sous-ensemble d'utilisateurs, de groupes et de contenus dans Tableau&nbsp;Server, les administrateurs de site Tableau&nbsp;Server ont recours aux vues administratives par défaut et personnalisées des sites pour mesurer le contenu et le trafic vers les sources de données, les performances et la taille des contenus, le statut des tâches, l'engagement utilisateur direct et indirect ainsi que d'autres comportements, comme la fréquence de connexion et le nombre de jours depuis la dernière connexion.</p><p>Dans Tableau&nbsp;Cloud, les administrateurs de site constituent le rôle d'administration le plus élevé. Les administrateurs de site Tableau&nbsp;Cloud utilisent les vues administratives par défaut des sites et la Console Administrateur Tableau&nbsp;Cloud pour mesurer le trafic vers le contenu et les sources de données, les performances et la taille des contenus, le statut des tâches, l'engagement utilisateur direct et indirect ainsi que d'autres comportements, comme la fréquence de connexion et le nombre de jours depuis la dernière connexion.</p></td></tr><tr><td>Responsable de projet</td><td>Le rôle de responsable de projet permet de donner à plusieurs utilisateurs l'accès à un projet, à ses projets enfants et à l'ensemble des classeurs et sources de données de ces projets. Le responsable de projet n’est pas nécessairement un administrateur ou un propriétaire de projet. Il utilise le contenu créé à partir du projet Tableau&nbsp;Server Insights ou de la Console Administrateur Tableau Cloud pour mesurer l'utilisation du contenu et l'engagement utilisateur pour ses projets.</td></tr></tbody></table>