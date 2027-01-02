---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 97b170dd9167adcc5b6e30e523f33833233a8434560966dab3e6c14e539e1fea
title: Garantir l’accès aux abonnements et aux alertes basées sur les données
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/subscribe_alert_access.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/subscribe_alert_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a39ae0b75278a3a3c0cd47bd93ae4921d37e39b3c78463165b0fce84dd0d5fcf
description: Ensure users can access subscriptions and data-driven alerts.
---
[Passer au contenu principal](#main-content)

# Garantir l’accès aux abonnements et aux alertes basées sur les données

Pour faire en sorte que les utilisateurs voient les boutons Abonnements et Alertes dans la barre d’outils Tableau Server et puissent recevoir les courriels associés, procédez comme suit :

- **Configurer les notifications SMTP et les notifications d’événements sur Tableau Server :** Voir [Configurer un site pour les abonnements](https://help.tableau.com/v0.0/server-linux/fr-ca/subscribe.htm).
- **S’assurer que les utilisateurs disposent d’une adresse de courriel dans Tableau Server** : Les utilisateurs peuvent modifier leur adresse de courriel sur leur [page de paramètres de compte](http://onlinehelp.tableau.com/current/pro/desktop/fr-ca/useracct.htm).
- **Intégrer les informations d’identification de la base de données ou ne pas les exiger :** Afin d’être en mesure d’envoyer des données par courriel dans une vue, Tableau Server doit pouvoir accéder aux données sans avoir à passer par l’utilisateur final. Il est possible d’y parvenir en utilisant un classeur avec des informations de connexion de la base de données intégrée, une source de données Tableau Server, ou encore des données qui ne nécessitent pas d’informations d’identification (comme un fichier inclus avec le classeur au moment de sa publication).
- **S’assurer que les utilisateurs peuvent accéder aux classeurs et vues nécessaires :** l’accès aux classeurs et aux vues sur le serveur est contrôlé par l’autorisation Afficher. Pour recevoir des images de contenu dans des messages courriel, les utilisateurs ont également besoin de l’autorisation Télécharger image/PDF. Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/v0.0/server-linux/fr-ca/permissions.htm#permissioncapabilities).
- **Éviter l’authentification fiable pour les vues intégrées :** Si vous utilisez des billets restreints (par défaut) pour le rendu d’une vue intégrée, le bouton Abonnements et Alertes n’apparaît pas.
    
    (Alertes uniquement) Assurez-vous que les utilisateurs peuvent accéder aux sources de données publiées avec les fonctionnalités d’affichage et de connexion.