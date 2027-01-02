---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 35587f26288d1f5ecdc801dfabfad9fe0aff24ed333c6b5c455f05c488b0b551
title: Gestion des licences Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/blueprint/bp_license_management.md
canonical_url: https://help.tableau.com/current/blueprint/fr-ca/bp_license_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed5a5e97c34b388f9ca21063f3ed0315092b5065eaebbe0d87d7b763e5b9b567
description: Blueprint guidance on managing role-based Tableau licenses, including LBLM and grant role on sign-in.
---
[Passer au contenu principal](#main-content)

# Gestion des licences Tableau

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité vous permettant d’approfondir et d’améliorer la façon dont votre organisation utilise les données pour générer de l’impact. Pour commencer votre voyage, faites notre [évaluation](https://www.tableau.com/fr-ca/learn/webinars/tableaus-blueprint-self-assessment).

Lorsque vous achetez des licences basées sur les utilisateurs, vous devez appliquer les processus de gestion des licences de votre entreprise. Cette stratégie vous permet d’attribuer des licences aux nouveaux utilisateurs Tableau, de changer le type de licence lorsque les compétences analytiques des utilisateurs se développent et de récupérer les licences lors du départ d’un employé. Tableau Server et Tableau Cloud proposent des fonctionnalités de gestion des licences basée sur la connexion et d’attribution de rôle au moment de la connexion.

Il n’y a pas d’utilisateurs Creator qui peuvent tirer parti de LBLM avec le [modèle de licence de base](https://help.tableau.com/current/server/fr-ca/license_product_keys.htm#corebased-license-model). Les utilisateurs Creator assignés peuvent se connecter à un serveur (LBLM) avec empilement de licences pour activer Tableau Desktop et Tableau Prep. Communiquez avec votre représentant commercial Tableau si vous voulez utiliser la gestion des licences basée sur les cœurs.

## Gestion des licences basée sur la connexion

La gestion des licences basée sur la connexion vous aide à gérer les licences pour les utilisateurs dotés des rôles Creator sur Tableau Server et Tableau Cloud. Les utilisateurs dotés d’un rôle Explorer ou Viewer ne peuvent pas utiliser cette fonctionnalité. Si vous utilisez des abonnements basés sur des rôles avec Tableau Server ou Tableau Cloud, vous pouvez simplifier votre gestion des licences en utilisant la gestion des licences basée sur la connexion afin d’éliminer les clés produit Tableau Desktop et Tableau Prep Builder séparées. Il vous suffit de gérer une ou plusieurs clés produit pour Tableau Server sur site, ou dans le cas de Tableau Cloud, vous n’avez plus besoin de gérer aucune clé produit. Pour en savoir plus, consultez l’article Gestion des licences basée sur la connexion ([Tableau Server](https://help.tableau.com/current/server/fr-ca/license_lblm.htm) | [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/license_lblm.htm)).

Remarque : La gestion des licences basée sur la connexion est l’option d’activation et de gestion de licences par défaut pour Tableau Cloud. Si vous utilisez Tableau Desktop avec Tableau Server dans un environnement sur site, la gestion des licences basée sur la connexion nécessite une clé produit spécifique à ce type de gestion. Communiquez avec votre représentant commercial Tableau pour obtenir une clé spécifique à la gestion des licences basée sur la connexion si vous ne l’utilisez pas encore avec Tableau Server.

## Attribution du rôle lors de la connexion

Depuis la version 2020.3, l’attribution du rôle lors de la connexion permet aux administrateurs d’ajouter facilement tous les utilisateurs d’une organisation à un site, sans avoir à se soucier de leur rôle (Creator, Explorer ou Viewer). En effet, un rôle minimum est attribué au groupe auquel appartiennent les utilisateurs. Tant que ces utilisateurs ne se connectent pas, ils n’utilisent pas de licence. Le rôle minimum est attribué aux premiers utilisateurs qui se connectent. Pour en savoir plus, consultez l’article Attribuer une licence lors de la connexion ([Tableau Server](https://help.tableau.com/current/server/fr-ca/grant_role.htm) | [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/grant_role.htm)).

L’attribution du rôle lors de la connexion comprend de nombreux avantages :

- Tous les utilisateurs potentiels de votre entreprise peuvent être rapidement intégrés.
- Les utilisateurs n’ont plus besoin de demander de licence, ce qui élimine les blocages administratifs.
- Les postes ou licences sont uniquement utilisés lorsque les utilisateurs se connectent.
- Les nouveaux groupes et les groupes existants sont compatibles.
- Il n’est plus nécessaire d’attribuer les licences une par une, ce qui permet d’économiser un temps précieux.
- Conjointement avec la gestion des licences basées sur la connexion, cette fonctionnalité facilite la gestion des licences Creator.
- Elle simplifie le passage d’un modèle de licences patrimonial ou basique à une attribution de licences basée sur les utilisateurs.

RECOMMANDATIONS DE MEILLEURES PRATIQUES :

- Avant d’activer l’option d’attribution du rôle lors de la connexion, apportez toute modification nécessaire à vos licences, par exemple en retirant la licence des utilisateurs qui ne se sont jamais connectés. Les rôles sur le site existants ne changeront pas à l’activation de la fonctionnalité, seulement lorsque les utilisateurs se connecteront. Une fois que l’attribution du rôle lors de la connexion est activée, pour attribuer un rôle inférieur à des membres du groupe (notamment pour ceux qui ne se sont jamais connectés), vous devez au préalable les retirer du groupe.
- Les utilisateurs qui ont des abonnements à du contenu doivent conserver leur licence. S’il y a des utilisateurs qui sont abonnés à des tableaux de bord Tableau, mais qui ne se connectent pas à Tableau, cette fonctionnalité interrompra leurs abonnements. Il est conseillé de laisser ces utilisateurs conserver leurs licences (il pourrait s’agir d’un dirigeant), afin qu’ils continuent à recevoir les données dont ils ont besoin, même s’ils se connectent rarement, voire jamais.
- Activez l’accès de tous les utilisateurs. Si votre déploiement Tableau est récent, nous vous recommandons d’intégrer tous les utilisateurs potentiels à Tableau en tant qu’utilisateurs sans licence. Ainsi, ils peuvent instantanément accéder à Tableau pendant que vous optimisez l’utilisation. Vous pouvez surveiller l’adoption de Tableau en vérifiant le nombre de membres du groupe et faire l’acquisition de licences supplémentaires au besoin.