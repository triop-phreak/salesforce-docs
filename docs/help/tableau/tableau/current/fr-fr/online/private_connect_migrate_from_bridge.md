---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f2212bd60ff871177512b3e0e825d579f365b0872840704311c1c661e8debb7
title: Migrer de Tableau Bridge vers la Connexion privée sortante
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/private_connect_migrate_from_bridge.md
canonical_url: https://help.tableau.com/current/online/fr-fr/private_connect_migrate_from_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47110a9e3eb3617a7fbaeceec336bd5202a8b1b1010a4fc0575eb683d759dc3a
description: Migrate a data source or workbook from Tableau Bridge to Private Connect.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Migrer de Tableau Bridge vers la Connexion privée sortante

Tableau Bridge, Data Connect et la Connexion privée répondent tous aux exigences de sécurité et de réseau courantes lors de l’utilisation de Tableau Cloud et des données privées. Dans certains cas, la Connexion privée offre une solution plus simple et moins exigeante en maintenance que Tableau Bridge ou Data Connect, et vous souhaiterez peut-être mettre à jour un classeur ou une source de données afin d’utiliser la Connexion privée au lieu de Tableau Bridge ou Data Connect. Vous pouvez mettre à jour un classeur ou une source de données de manière à utiliser la Connexion privée en modifiant le nom du serveur de connexion (et le port si nécessaire).

## Mettre à jour une source de données ou un classeur de manière à utiliser une connexion privée

### Conditions préalables

Vous devez connaître les informations suivantes :

- Adresse de connexion pour la connexion privée. L’administrateur de site et l’administrateur cloud ont accès à l’adresse de connexion.
- Le numéro de port de la base de données, s’il est différent du numéro actuel. Le numéro de port dépend de la configuration du service de point de terminaison dans AWS, et la personne qui l’a configuré (ou qui a interagi avec la partie qui l’a configuré) doit savoir si un numéro de port différent est requis. L’administrateur de site et l’administrateur cloud doivent également être au courant.

### Mettre à jour les informations de connexion

1. Dans le menu de navigation de gauche, sélectionnez Explorer.
2. Accédez au classeur ou la source de données publié(e).
3. S’il s’agit d’une source de données, accédez à l’onglet Connexions. S’il s’agit d’un classeur, accédez au volet Sources de données.
4. Sélectionnez le menu Actions (...) de la connexion ou de la source de données, puis sélectionnez Modifier la connexion.
5. Remplacez Nom du serveur par Adresse de connexion de la connexion privée.
6. Remplacez Port du serveur par le nouveau port (si une modification est nécessaire).
7. Modifiez Type de réseau sur Tableau Cloud.
8. Sélectionnez Enregistrer.

### Considérations sur les ressources avec actualisations d’extraits programmées

- Le changement du Type de réseau de Réseau privé en Tableau Cloud ne modifie pas le type de réseau utilisé par les programmations d’actualisations d’extraits existantes. Si vous modifiez le type de réseau d’une ressource à laquelle une programmation existante est associée, vous devez créer une nouvelle programmation d’actualisation d’extrait.
- Les actualisations d’extraits sur des connexions privées sont comptabilisées dans les [actualisations simultanées](https://help.tableau.com/current/online/fr-fr/to_site_capacity.htm#site-extract-refresh-capacity), ce qui n’est pas le cas de certaines actualisations d’extraits à l’aide de Tableau Bridge.