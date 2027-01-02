---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3ff40f829a66883d96e134dbcd28dfeefe6a3f31f6f0ccbe1bd9a26f0a949e3
title: Connexion privée sortante pour Palantir
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/online/private_connect_setup_aws_palantir.md
canonical_url: https://help.tableau.com/v0.0/online/fr-ca/private_connect_setup_aws_palantir.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8323bcbb08361be559e1efea940c4017c1d96ed092c7c01beed7fe976c3a1cc9
description: Set up a private connection for Palantir in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Connexion privée sortante pour Palantir

Cette rubrique présente les informations de configuration spécifiques au fournisseur de données. Les informations générales concernant la configuration d’une connexion privée sont disponibles dans [Connexion privée sortante](https://help.tableau.com/v0.0/online/fr-ca/private_connect_setup_overview.htm), et les informations sur la configuration du point de terminaison Tableau Cloud se trouvent dans [Configuration de la connexion privée sortante : Tableau Cloud](https://help.tableau.com/v0.0/online/fr-ca/private_connect_setup_tableau_cloud.htm).

## Conditions préalables

- **Vous avez accès à un représentant Palantir** pour les tâches de configuration Palantir.
- **Vous disposez d’un domaine personnalisé avec Palantir.** Pour plus d’informations, contactez votre représentant Palantir pour obtenir un domaine personnalisé, et consultez la documentation de Palantir : [Configurer les domaines et les certificats](https://www.palantir.com/docs/foundry/administration/configure-domains-and-certificates).
- **Le routage de domaine personnalisé est configuré dans Tableau Cloud.** Pour initier le routage de domaine personnalisé, fournissez le domaine personnalisé de la condition préalable précédente à votre gestionnaire de la réussite client Tableau. L’installation côté Tableau dépend du calendrier de lancement du produit et prend de 2 à 8 semaines, selon le délai jusqu’à la version suivante.

## Informations Tableau Cloud pour le fournisseur de données

Votre représentant Palantir s’occupe de la configuration de la connexion privée du côté de Palantir. Vous devez connaître l’ARN IAM et le numéro de compte Tableau AWS que Palantir doit ajouter à la liste d’autorisations. Vous aurez également besoin du domaine personnalisé que vous avez défini dans les conditions préalables.

### ARN IAM

Pour obtenir l’ARN IAM :

1. Connectez-vous à Tableau Cloud Manager (TCM).
2. Accédez aux Paramètres.
3. Sélectionnez l’onglet Connexion privée.
4. Développez les régions IAM et les ARN.
5. Trouvez la zone géographique de votre site Tableau Cloud.
6. Dans le menu Actions (…), sélectionnez Copier l’IAM ARN.

### Numéro de compte

Palantir doit autoriser un numéro de compte AWS spécifique à se connecter. (Il ne s’agit pas du numéro de compte dans l’ARN IAM.) Contactez votre responsable de réussite client Tableau pour obtenir ce numéro de compte.

## Informations du fournisseur de données pour Tableau Cloud

Une fois la configuration terminée du côté de Palantir, votre représentant Palantir vous fournira l’adresse du point de terminaison. Utilisez l’adresse du point de terminaison comme nom de service du point de terminaison dans la boîte de dialogue Créer une connexion privée de Tableau Cloud. Pour plus d’informations, consultez [Configuration de la connexion privée sortante : Tableau Cloud](https://help.tableau.com/v0.0/online/fr-ca/private_connect_setup_tableau_cloud.htm).