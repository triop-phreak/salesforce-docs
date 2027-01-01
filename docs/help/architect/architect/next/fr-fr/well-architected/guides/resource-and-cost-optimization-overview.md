---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 522b82a1b7a234db520a040b434fd4544274f01ae04c1f41c5f0b463fcdc1d6b
title: Optimisation des ressources et des coûts - Modèles
collection: architect
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/architect/next/fr-fr/well-architected/guides/resource-and-cost-optimization-overview.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization-overview.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: da411411c437c078069dab12e6337e7a47512389010d0338741ab175edde32a6
products:
  - Infrastructure bien architecturée
  - Architect Site Content Repo
---
# Optimisation des ressources et des coûts - Modèles

Le pilier Optimisation des ressources et des coûts se concentre sur une architecture efficace, la qualité du code et une utilisation optimale des ressources pour maximiser les capacités de la plate-forme, ainsi que la gouvernance et la sensibilisation aux coûts pour aligner les dépenses sur la valeur métier fournie. Ces modèles transforment les principes de conception du pilier en pratiques concrètes et vérifiables : quoi chercher dans une solution, à quoi ressemble le bien et aux anti-schémas qui la minent.

## Principes de conception

Ces modèles mettent en pratique les principes de conception du pilier Optimisation des ressources et des coûts. Lisez-les en regard du [pilier Optimisation des ressources](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization.md) et des coûts pour consulter les conseils complets derrière chaque élément.

- **Optimisez pour le coût total de possession** : évaluez les décisions sur l'ensemble du coût de vie, pas sur la réduction des coûts à court terme.
- **Alignez les dépenses avec la valeur métier** : connectez chaque investissement à un résultat métier mesurable pour pouvoir identifier les dépenses qui ne rapportent plus.
- **Conception dans les limites** de la plate-forme : traitez les limites du gouverneur comme des contraintes architecturales adoptées dès la conception initiale, avec une marge de croissance.
- **Optimisez les ressources que vous payez déjà** : optimisez le débit et l'efficacité des actifs provisionnés avant d'acheter plus de capacité.
- **Licences et consommation adaptées à l'utilisation réelle** : adaptez chaque utilisateur à la licence requise par son travail et concevez des automatisations pour invoquer efficacement les services de mesure.
- **Instaurez une gouvernance financière et une culture des coûts-avantages** : insérez l'analyse coûts-avantages dans les décisions de conception en tant que responsabilité partagée, pas en tant que découverte après le déploiement.
- **Optimisez en permanence** : surveillez en permanence les dépenses et la consommation, car les déchets s'accumulent progressivement et les priorités évoluent.

## Comment utiliser ces schémas

Chaque catégorie associe des **modèles** (ce qui est bien) à des **anti-modèles** (ce qu'il faut éviter), organisés de sorte que vous puissiez examiner une solution zone par zone. Partez du résultat d'optimisation dont vous avez besoin :

- **Vous concevez une forme de solution efficace ?** Utilisez l'**architecture** pour une architecture évolutive, la conception de modèles de données et l'efficacité de l'intégration.
- **Resserrer le code lui-même ?** Utilisez la **qualité du code** pour le traitement en masse, l'optimisation des limites du gouverneur et les meilleures pratiques de performance.
- **Contrôler les dépenses de licence ?** Utilisez **la Gestion des licences** pour l'optimisation des licences, l'attribution d'utilisateurs et la gestion des autorisations.
- **Réduire la consommation de stockage et d'API ?** Utilisez **Storage et API Optimization** pour l'archivage des données, l'efficacité du stockage et la réduction des appels d'API.
- **Établir une surveillance des coûts?** Utilisez **la Gouvernance** pour le suivi des coûts, les contrôles budgétaires, la surveillance de l'utilisation et les décisions d'élaboration par rapport à l'achat.
- **Des agents en production ?** Utilisez les **modèles Agentic** pour l'efficacité des jetons, la sélection de modèles, la consommation de crédit et la surveillance des coûts des agents.

## Catégories de modèle

### [Modèles agentiques](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization-agentic-patterns.md)
Modèles d'optimisation des ressources et des coûts pour les systèmes agents, notamment l'efficacité des jetons, la sélection de modèles, la gestion des ressources des agents, la consommation de crédit, la modélisation du TCO et la surveillance des coûts des agents.

### [Architecture](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization-architecture-patterns.md)
Modèles d'architecture évolutive, de conception de modèles de données, d'efficacité de l'intégration et d'optimisation du système.

### [Qualité du code](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization-code-quality-patterns.md)
Modèles de code efficace, de traitement en masse, d'optimisation des limites du gouverneur et de meilleures pratiques de performance.

### [Gestion des licences](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization-license-patterns.md)
Modèles d'optimisation des licences, d'attribution d'utilisateurs, de licences de fonctionnalité et de gestion des autorisations.

### [Optimisation du stockage et des API](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization-storage-api-patterns.md)
Modèles d'archivage des données, d'efficacité du stockage, de réduction des appels d'API et d'optimisation de l'intégration.

### [Gouvernance](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization-governance-patterns.md)
Modèles de suivi des coûts, de contrôle budgétaire, de surveillance de l'utilisation, d'allocation des coûts et de décision d'élaboration par rapport à l'achat.

## Ressources associées

- [Pilier Ressources et optimisation](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization.md) des coûts — les principes de conception et les conseils architecturaux que ces modèles mettent en œuvre
- [Resource and Cost Optimization for the Agentic Enterprise](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/agentic-enterprise-resource-and-cost-optimization.md) — guide d'optimisation pour les solutions basées sur l'agent
- [Infrastructure bien architecturée](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/framework.md) – comment l’optimisation des ressources et des coûts s’intègre aux autres piliers
- [Patterns and Anti-Patterns](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/patterns-and-anti-patterns.md) — la bibliothèque complète de modèles dans tous les piliers
