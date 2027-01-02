---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 512bbac88ce71e2ace1d701b950eacda53f6522d1a2823b53c1eecadff8edae1
title: Mesure de l'engagement et de l'adoption des utilisateurs Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/blueprint/bp_measure_user_engagement.md
canonical_url: https://help.tableau.com/current/blueprint/fr-fr/bp_measure_user_engagement.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19d05b6802d8e5b71480fbceb43237be57a79146a660247e60002d4577bb78e1
description: Blueprint guidance on measuring user engagement and adoption to keep content discoverable and relevant.
---
[Passer au contenu principal](#main-content)

# Mesure de l'engagement et de l'adoption des utilisateurs Tableau

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité qui vous permet de réaliser une évaluation approfondie et d’améliorer la manière dont votre organisation utilise les données pour générer un impact. Pour commencer votre parcours, répondez aux questions de notre [évaluation](https://www.tableau.com/fr-fr/learn/webinars/tableaus-blueprint-self-assessment).

À mesure que vous déployez Tableau dans l'ensemble de votre entreprise pour des utilisateurs de tous niveaux de compétence, les administrateurs doivent vérifier que le contenu créé et utilisé est facile à découvrir, toujours à jour et pertinent pour le public. Pour ce faire, ils doivent mesurer l'engagement et l'adoption des utilisateurs.

Grâce à ces mesures, vous pouvez vérifier que votre déploiement est optimisé et évolutif. Cela vous permet de comprendre le comportement des utilisateurs, notamment qui crée et utilise du contenu, la qualité de ce contenu, la pertinence des tableaux de bord et des sources de données publiés, ou encore l'utilisation des contenus certifiés par rapport aux contenus sandbox. Si un contenu n'est pas utilisé, vous êtes en mesure de l'identifier et de prendre les mesures qui s'imposent pour l'archiver ou le supprimer.

RECOMMANDATIONS ET MEILLEURES PRATIQUES :

Conjointement aux données de mesure de l'engagement et de l'adoption des utilisateurs Tableau, les données de [Surveillance Tableau](https://help.tableau.com/current/blueprint/fr-fr/bp_monitoring.htm) vous aident à encourager de nouveaux comportements et à adopter plus rapidement une approche data-driven. Ces insights peuvent être partagés lors des [Activités internes Tableau](https://help.tableau.com/current/blueprint/fr-fr/bp_internal_tableau_activities.htm), comme les réunions entre administrateurs, utilisateurs et champions.

Par exemple, si vous ne possédez qu'un faible nombre de sources de données publiées, et qu'aucune d'entre elles n'est certifiée, vous pouvez aborder ce sujet lors de la prochaine réunion de votre groupe d'utilisateurs. Expliquez comment identifier les cas d'utilisation, hiérarchiser les sources de données en fonction de la taille du public et les certifier à l'aide de l'ensemble de meilleures pratiques de l'entreprise. Vous développerez ainsi de nouvelles compétences data pour la curation.

Le fait de comprendre la relation entre les sources de données et le contenu des classeurs, les utilisateurs, et les performances, la scalabilité et le dimensionnement du système, permet d'avoir un bon aperçu de l'utilisation actuelle et de planifier votre croissance. Une discussion ouverte entre les administrateurs Tableau Server et les administrateurs de site ou responsables de projet Tableau ou Tableau Cloud est nécessaire pour planifier l'ajout de nouveaux utilisateurs et les cas d'utilisation sur la plate-forme. Tenez compte des éléments suivants :

- Une équipe ou un groupe d'utilisateurs dispose d'un ensemble connu de sources de données, que vous pouvez identifier et préparer sous forme de sources de données publiées ou intégrées à des classeurs.
- Les sources de données publiées, de même que les sources de données intégrées, sont utilisées pour renseigner les tableaux de bord.
- Les tableaux de bord sont consultés par un groupe d'utilisateurs ou un public spécifiques.
- Pour Tableau Server, l'engagement des utilisateurs influe sur les décisions en matière de scalabilité et de dimensionnement du serveur nécessaires pour déterminer les exigences en matériel, qui relèvent de la planification du budget et des demandes d'achat. Tableau Cloud une solution analytique hébergée, son développement est géré par Tableau.

![Un diagramme illustre la relation entre les sources de données, les tableaux de bord, l’accès des utilisateurs et le dimensionnement du serveur.](/tableau/current/fr-fr/blueprint/fr-fr/Img/bp_measure_user_engagement_691x194.png)

## Autres articles de cette section