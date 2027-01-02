---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2682e10813f2f569471fb104043eb9efeaefff7e995f6cbb6e5e4ea433e818fc
title: Expiration des licences Tableau Desktop
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/adminview_desktop_license_expiration.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/adminview_desktop_license_expiration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 687f855aa114effb51414abb4a17c6dae74d29487220f8b99a052fb91a801716
description: Monitor Tableau license expiration dates and statuses using this Tableau Server admin view.
---
[Passer au contenu principal](#main-content)

# Expiration des licences Tableau Desktop

**Remarque :** Cette vue est uniquement disponible pour les administrateurs de serveur. Pour accéder aux vues de serveur sur les déploiements multi-sites, cliquez sur le menu du site et sélectionnez **Gérer tous les sites**. Pour plus d’informations sur la navigation des vues administratives, consultez [Vues administratives](https://help.tableau.com/v0.0/server/fr-ca/adminview.htm) .

La vue « Expiration des licences Tableau Desktop » fournit aux administrateurs de serveur des renseignements sur les licences Tableau Desktop de votre organisation qui ont expiré ou dont le contrat de maintenance doit être renouvelé. Elle peut vous aider à gérer les licences efficacement. Cette vue peut vous aider à répondre aux questions suivantes :

- Quelles licences à durée limitée ont expiré?
- Quelles sont les licences perpétuelles dont le contrat de maintenance a expiré?
- Quelles sont les licences perpétuelles dont le contrat de maintenance doit être renouvelé prochainement?

Pour renouveler une licence ou obtenir des renseignements supplémentaires sur le renouvellement, consultez [Comment renouveler vos licences Tableau](https://www.tableau.com/fr-ca/support/renew).

**Remarque :** Pour obtenir des données sur les licences, vous devez configurer chaque copie de Tableau Desktop pour qu’elle envoie ses données à Tableau Server. Cette configuration peut être effectuée lors de l’installation, à l’aide de scripts ou de logiciels tiers permettant d’installer ou de configurer Tableau. Pour plus d’informations, consultez [Configurer les rapports sur les licences Tableau Desktop](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_reporting_admin.htm).  
  
Pour afficher les données des licences, les rapports sur les licences Tableau Desktop doivent être activés sur Tableau Server. Voir [Activer et configurer les rapports sur les licences Tableau Desktop](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_reporting_admin.htm#enable).

Filtres :

- **Clés produits**—Saisissez une chaîne de caractères pour filtrer le tableau de bord de manière à n’afficher que les licences incluant cette chaîne. Par exemple, pour voir uniquement les licences commençant par TDTD, saisissez TDTD et appuyez sur Retour pour filtrer la vue. Dans la liste rapide, cliquez sur le bouton « x » après la chaîne de caractères pour réinitialiser le filtre.
- **Service**—Utilisez ce filtre pour contrôler le(s) service(s) dont le tableau de bord affiche les licences. Le filtre est rempli en fonction des valeurs Service utilisées lors de l’enregistrement des copies de Tableau Desktop.
- **Durée**—Utilisez ce filtre pour contrôler la durée pendant laquelle le tableau de bord affiche l’information.

La vue inclut les tables suivantes, qui sont affectées par les filtres que vous définissez en haut de la vue :

- Quelles sont les clés dont le contrat de maintenance a expiré—Ce tableau affiche les clés produits dont le contrat de maintenance a expiré, avec une ligne verticale indiquant la date d’expiration de la fenêtre de six mois autorisée pour le renouvellement du contrat de maintenance. Si le contrat de maintenance pour une clé a expiré depuis plus de six mois, vous devez acheter une nouvelle clé pour avoir droit à l’assistance ou aux mises à niveau.
- **Quelles licences à durée limitée ou temporaires ont expiré**—Affiche les clés de produits à durée limitée qui ont expiré.
- Quelle est le programme de maintenance pour mes clés—Affiche les clés et le statut de leur contrat de maintenance.