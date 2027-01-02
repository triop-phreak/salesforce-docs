---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e39798b5a52b5382a6cf571973c908adae8b8f5bb7e8daa48adfa18064012b0
title: Migrer de Tableau Bridge vers Connexion privée sortante
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/private_connect_migrate_from_bridge.md
canonical_url: https://help.tableau.com/current/online/fr-ca/private_connect_migrate_from_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 960cf54d2cec12a3bafb67cbd10e5c8d188aed09c399c6c2770bbdc57ce874ba
description: Migrate a data source or workbook from Tableau Bridge to Private Connect.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Migrer de Tableau Bridge vers Connexion privée sortante

Tableau Bridge, Data Connect et Connexion privée répondent tous aux exigences de sécurité et de réseau courantes lors de l’utilisation de Tableau Cloud et des données privées. Dans certains cas, Connexion privée est plus simple et nécessite moins de maintenance que Tableau Bridge ou Data Connect. Vous pouvez alors mettre à jour un classeur ou une source de données pour utiliser Connexion privée plutôt que Tableau Bridge ou Data Connect. Vous pouvez mettre à jour un classeur ou une source de données pour utiliser Connexion privée en changeant le nom du serveur de connexion (et le port si nécessaire).

## Mettre à jour une source de données ou un classeur pour utiliser une connexion privée

### Conditions préalables

Vous devez connaître ce qui suit :

- L’adresse de connexion pour la connexion privée. L’administrateur de site et l’administrateur Cloud ont accès à l’adresse de connexion.
- Le numéro de port de la base de données, s’il est différent du numéro actuel. Le numéro de port dépend de la configuration du service de point de terminaison dans AWS. La personne qui l’a configuré (ou qui a collaboré avec l’équipe en charge) doit savoir si un numéro de port différent est requis. L’administrateur de site et l’administrateur Cloud doivent également connaître cette information.

### Mettre à jour les informations de connexion

1. Dans le menu de navigation de gauche, sélectionnez Explorer.
2. Accédez à la source de données publiée ou au classeur.
3. S’il s’agit d’une source de données, accédez à l’onglet Connexions. S’il s’agit d’un classeur, accédez à l’onglet Sources de données.
4. Sélectionnez le menu Actions (...) de la connexion ou de la source de données, puis sélectionnez Modifier la connexion.
5. Remplacez le nom du serveur par l’adresse de connexion de la connexion privée.
6. Remplacez le port du serveur par le nouveau port (si une modification est requise).
7. Changez le Type de réseau sur Tableau Cloud.
8. Sélectionnez Enregistrer.

### Considérations relatives aux actifs avec des actualisations d’extraits programmées

- Modifiez le type de réseau de Réseau privé à Tableau Cloud ne change pas le type de réseau utilisé par les programmations d’actualisations d’extraits existantes. Si vous modifiez le type de réseau d’un actif ayant une programmation d’actualisation d’extrait existante, vous devez créer une nouvelle programmation d’actualisation d’extrait.
- Les actualisations d’extraits via des connexions privées sont comptabilisées dans les [actualisations simultanées](https://help.tableau.com/current/online/fr-ca/to_site_capacity.htm#site-extract-refresh-capacity), contrairement à certaines actualisations d’extraits utilisant Tableau Bridge.