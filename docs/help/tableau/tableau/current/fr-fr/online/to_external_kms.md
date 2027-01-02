---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a96fff425309a9c924d1c907a35bc1ef7032c0fe66f740a07756aa4755d7ae6
title: Utilisation d’un KMS externe pour la gestion des clés
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_external_kms.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_external_kms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c4e4b08825a0713d07a4018521d03d808124a3abb1c00186ef61421fbded138
description: Use an external KMS for extract encryption keys on Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Utilisation d’un KMS externe pour la gestion des clés

De nombreuses organisations ont besoin d’un contrôle direct sur les clés de cryptage qui protègent leurs données stratégiques.L’utilisation d’un service de gestion des clés (KMS) externe répond à cette exigence en permettant aux clients de garder le contrôle de leurs clés de cryptage avec un fournisseur approuvé de gestion des clés externe.En fournissant un contrôle direct sur les clés de cryptage, un KMS externe améliore considérablement la posture de sécurité des organisations, en particulier celles qui s’inquiètent des accès non autorisés à ces clés critiques.

De plus, pour de nombreuses organisations, la possibilité de contrôler leurs clés de cryptage en externe est cruciale pour répondre aux divers exigences réglementaires et de conformité.Le contrôle direct des clés de cryptage aide en outre les organisations à préserver la souveraineté des données, un point important au regard des considérations juridiques et géographiques relatives au stockage et à l’accès aux données.

Depuis février 2026, Tableau Cloud propose la gestion de clés externe exclusivement par l’intermédiaire du système KMS d’Amazon Web Services (AWS).

Remarque : les fonctionnalités KMS externes sont disponibles à partir de Tableau Cloud de février 2026 si vous disposez de Tableau +, Tableau Enterprise ou Advanced Management.Si, à un moment donné, vous n’avez plus Tableau+, Tableau Enterprise ou Advanced Management, l’utilisation de vos objets cryptés continuera de fonctionner, mais vous ne pourrez pas gérer les clés.

## Fonctionnalités avec prise en charge de KMS externe

Vous pouvez utiliser un KMS externe pour stocker les clés de cryptage aux fins suivantes :

- Cryptage d’extrait
- Cryptage des identifiants de données

Remarque : pour utiliser un KMS externe pour le cryptage des identifiants de données, activez d’abord le KMS externe pour le cryptage d’extrait.

Tableau crypte à la fois les extraits et les identifiants de données à l’aide de l’algorithme AES-GCM standard de Salesforce.

## Autres articles de cette section