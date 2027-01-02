---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9cff642d9e5ff37e42eef2cb65adedf8d592589e54a5ad70f802ecb6be536888
title: Déploiement de Tableau Desktop et de Tableau Prep Builder
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/blueprint/bp_client_software.md
canonical_url: https://help.tableau.com/current/blueprint/fr-ca/bp_client_software.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0fb52756de01aa6afc8dd12cc15ec5aa548f762919d73efeec80e6e7b3a2ab64
description: Blueprint guidance on deploying Tableau Desktop and Prep Builder to Creator-licensed users.
---
[Passer au contenu principal](#main-content)

# Déploiement de Tableau Desktop et de Tableau Prep Builder

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité vous permettant d’approfondir et d’améliorer la façon dont votre organisation utilise les données pour générer de l’impact. Pour commencer votre voyage, faites notre [évaluation](https://www.tableau.com/fr-ca/learn/webinars/tableaus-blueprint-self-assessment).

Les administrateurs distribuent et installent [Tableau Desktop et Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_automate.htm) pour les utilisateurs titulaires d’une licence Creator. Vous pouvez personnaliser l’installation et n’avoir aucune invite pour l’utilisateur final pendant le processus d’installation si vous choisissez de créer un fichier d’installation intégré. Des pilotes de connectivité de base de données par défaut sont installés lorsque vous installez Tableau Desktop ou Tableau Prep Builder sur un ordinateur Windows ou Mac. Pour une liste complète des pilotes par défaut, consultez la section [Avant l’installation](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_intro.htm). Vous pouvez personnaliser la liste à partir du volet Personnaliser du programme d’installation de Tableau Desktop si vous préférez qu’une partie ou la totalité de ces pilotes ne soient pas installés. Des [pilotes supplémentaires](https://www.tableau.com/fr-ca/support/drivers) devront être installés sur chaque ordinateur s’ils sont nécessaires au-delà de la valeur par défaut.

La prise en charge des ordinateurs virtuels vous permet d’optimiser vos installations de Tableau pour les postes de travail virtuels non persistants ou pour les ordinateurs auxquels une nouvelle image est régulièrement appliquée. Lorsque la prise en charge des ordinateurs virtuels est activée, les clés produit de licence Tableau ou la gestion des licences basée sur la connexion sont automatiquement désactivées après une durée déterminée si Tableau Desktop ou Tableau Prep Builder ne peuvent pas se connecter à un service hébergé par Tableau qui confirme la validité de la licence. Vous n’aurez alors pas besoin d’actualiser ni de désactiver les clés produit de Tableau lorsque vous les utilisez ou utilisez la gestion des licences basée sur la connexion. Vous devez vous connecter périodiquement à Internet pour les postes de travail utilisant des clés produit de licence Tableau. Pour des ordinateurs virtuels utilisant la gestion des licences basée sur la connexion, il est nécessaire de pouvoir communiquer avec Tableau Server. Pour plus d’informations, consultez [Configurer la prise en charge des ordinateurs virtuels](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_license_deactivate.htm).

RECOMMANDATIONS DE PRATIQUES EXEMPLAIRES :

L’utilisation de la gestion des licences basée sur la connexion est fortement recommandée pour réduire le nombre d’erreurs d’activation, améliorer l’expérience de bureau virtuel et éliminer le besoin de gérer des clés produit.  

Lorsque vous utilisez la gestion des licences basée sur la connexion, la possibilité d’afficher l’utilisation de Tableau Desktop est disponible sur Tableau Server grâce à une vue administrative par défaut. Si vous utilisez des clés produit, il est possible d’installer et de configurer les rapports sur les licences Tableau Desktop à l’aide des instructions de la section [Gérer l’utilisation des licences Tableau Desktop](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_reporting_admin.htm) et de poursuivre la configuration du serveur comme indiqué dans la section « Suivi des licences ».