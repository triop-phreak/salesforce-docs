---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d96919d1917e21c722493fcc29b123746683a2f180f2cb84c428366cf9030861
title: Connexion privée sortante pour Palantir
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/private_connect_setup_aws_palantir.md
canonical_url: https://help.tableau.com/current/online/fr-fr/private_connect_setup_aws_palantir.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a3d9f96ec9f9337d6f8ea31f4f60ea0e2a2315145d07ca897972ec86e8a329b8
description: Set up a private connection for Palantir in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Connexion privée sortante pour Palantir

Cette rubrique couvre les informations de configuration spécifiques au fournisseur de données. Les informations générales relatives à la configuration d’une connexion privée sont disponibles dans [Connexion privée sortante](https://help.tableau.com/current/online/fr-fr/private_connect_setup_overview.htm), et les informations sur la configuration du point de terminaison Tableau Cloud dans [Configuration d’une connexion privée sortante : Tableau Cloud](https://help.tableau.com/current/online/fr-fr/private_connect_setup_tableau_cloud.htm).

## Conditions préalables

- **Vous avez accès à un représentant Palantir** pour les tâches de configuration Palantir.
- **Vous disposez d’un domaine personnalisé avec Palantir.** Pour plus d’informations, contactez votre représentant Palantir pour obtenir un domaine personnalisé et consultez la documentation de Palantir : [Configurer les domaines et les certificats](https://www.palantir.com/docs/foundry/administration/configure-domains-and-certificates).
- **Le routage de domaine personnalisé est configuré dans Tableau Cloud.** Pour initier le routage de domaine personnalisé, indiquez le domaine personnalisé de la condition préalable précédente à votre gestionnaire de réussite client Tableau. L’installation côté Tableau dépend du calendrier de lancement du produit et prend de 2 à 8 semaines, selon le délai jusqu’à la version suivante.

## Informations Tableau Cloud pour le fournisseur de données

Votre représentant Palantir s’occupe de la configuration de la connexion privée du côté de Palantir. Vous devez connaître l’ARN IAM et le numéro de compte Tableau AWS que Palantir doit ajouter à la liste d’autorisations. Vous devez également utiliser le domaine personnalisé que vous avez défini dans les conditions préalables.

### ARN IAM

Pour obtenir l’ARN IAM :

1. Connectez-vous à Tableau Cloud Manager (TCM).
2. Allez à Paramètres.
3. Sélectionnez l’onglet Connexion privée.
4. Développez Régions IAM et ARN.
5. Trouvez la région de votre site Tableau Cloud.
6. Dans le menu Actions (...), sélectionnez Copier l’ARN IAM.

### N° de compte

Palantir doit autoriser un numéro de compte AWS spécifique pour la connexion. (Il ne s’agit pas du numéro de compte dans l’ARN IAM.) Contactez votre responsable Réussite client Tableau pour obtenir ce numéro de compte.

## Informations sur le fournisseur de données pour Tableau Cloud

Une fois la configuration terminée du côté de Palantir, votre représentant Palantir vous fournit l’adresse du point de terminaison. Utilisez l’adresse du point de terminaison comme nom du service du point de terminaison dans la boîte de dialogue Créer une connexion privée de Tableau Cloud. Pour plus d’informations, consultez [Configuration d’une connexion privée sortante : Tableau Cloud](https://help.tableau.com/current/online/fr-fr/private_connect_setup_tableau_cloud.htm).