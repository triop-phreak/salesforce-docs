---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d389e134b665c5dace060ac56d6a9c426f41460c4594050ae922ef6290a7855f
title: Expiration des licences Tableau Desktop
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/adminview_desktop_license_expiration.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/adminview_desktop_license_expiration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84776b87ee5611be2c724e7c512fc5af47540e2e9054e13a7c3a89700fcbfc60
description: Monitor Tableau license expiration dates and statuses using this Tableau Server admin view.
---
[Passer au contenu principal](#main-content)

# Expiration des licences Tableau Desktop

**Remarque :** cette vue est uniquement disponible pour les administrateurs de serveur.Pour accéder aux vues du serveur dans un déploiement multisite, cliquez sur le menu du site, puis sélectionnez **Gérer tous les sites**.Pour plus d’informations sur la navigation des vues administratives, consultez [Vues administratives](https://help.tableau.com/current/server-linux/fr-fr/adminview.htm) .

La vue Expiration des licences Tableau Desktop fournit aux administrateurs de serveur des informations sur les licences Tableau Desktop de votre organisation qui ont expiré ou dont le contrat de maintenance doit être renouvelé.Elle peut vous aider à gérer les licences efficacementet à répondre aux questions suivantes :

- Quelles licences à durée limitée ont expiré ?
- Quelles sont les licences perpétuelles dont le contrat de maintenance a expiré ?
- Quelles sont les licences perpétuelles dont le contrat de maintenance doit être renouvelé prochainement ?

Pour renouveler une licence ou obtenir des informations supplémentaires sur le renouvellement, voir [Comment renouveler vos licences Tableau](https://www.tableau.com/fr-fr/support/renew).

**Remarque :** pour obtenir des données sur les licences, vous devez configurer chaque copie de Tableau Desktop pour qu’elle envoie des données à Tableau Server.Cette configuration peut être effectuée lors de l’installation, à l’aide de scripts ou de logiciels tiers permettant d’installer ou de configurer Tableau.Pour plus d’informations, voir [Configurer les rapports sur les licences Tableau Desktop](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_reporting_admin.htm).  
  
Pour afficher les données de licence, les rapports sur les licences Tableau Desktop doivent être activés sur Tableau Server.Voir [Activer et configurer les rapports sur les licences Tableau Desktop](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_reporting_admin.htm#enable).

Filtres :

- **Clés produits**—Saisissez une chaîne de caractères pour filtrer le tableau de bord de manière à n’afficher que les licences incluant cette chaîne.Par exemple, pour voir uniquement les licences commençant par TDTD, saisissez TDTD et appuyez sur Retour pour filtrer la vue.Dans la liste rapide, cliquez sur le bouton « x » après la chaîne de caractères pour réinitialiser le filtre.
- **Service**—Utilisez ce filtre pour contrôler le(s) service(s) dont le tableau de bord affiche les licences.Le filtre est rempli en fonction des valeurs Service utilisées lors de l’enregistrement des copies de Tableau Desktop.
- **Durée**—Utilisez ce filtre pour contrôler la durée pendant laquelle le tableau de bord affiche des informations.

La vue inclut les tables suivantes, qui sont affectées par les filtres que vous définissez en haut de la vue :

- Quelles sont les clés dont le contrat de maintenance a expiré—Ce tableau affiche les clés de produits dont le contrat de maintenance a expiré, avec une ligne verticale indiquant la date d’expiration de la fenêtre de six mois autorisée pour le renouvellement du contrat de maintenance.Si le contrat de maintenance pour une clé a expiré depuis plus de six mois, vous devez acheter une nouvelle clé pour avoir droit au support ou aux mises à niveau.
- **Quelles licences à durée limitée ont expiré**—Affiche les clés produits des licences à durée limitée qui ont expiré.
- Quelle est le programme de maintenance pour mes clés—Affiche les clés et le statut de leur contrat de maintenance.