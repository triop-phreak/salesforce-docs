---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 002a84d7d1a0ef2a7c1a7c1509b70d81741c97b5846f8ed4c6b1bc08092e714a
title: Déploiement de Tableau Desktop et Tableau Prep Builder
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/blueprint/bp_client_software.md
canonical_url: https://help.tableau.com/current/blueprint/fr-fr/bp_client_software.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e0ac715cb9df108b6e9b75fcdada7a01eaf55536867f56adc703582e8c9c51f
description: Blueprint guidance on deploying Tableau Desktop and Prep Builder to Creator-licensed users.
---
[Passer au contenu principal](#main-content)

# Déploiement de Tableau Desktop et Tableau Prep Builder

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité qui vous permet de réaliser une évaluation approfondie et d’améliorer la manière dont votre organisation utilise les données pour générer un impact. Pour commencer votre parcours, répondez aux questions de notre [évaluation](https://www.tableau.com/fr-fr/learn/webinars/tableaus-blueprint-self-assessment).

Les administrateurs distribuent et installent [Tableau Desktop et Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_automate.htm) pour les utilisateurs titulaires d'une licence Creator.Si vous choisissez de créer un fichier d'installation par package, vous pouvez personnaliser l'installation pour n'afficher aucune invite pendant le processus d'installation chez l'utilisateur final.Lorsque vous installez Tableau Desktop ou Tableau Prep Builder sur un ordinateur Windows ou Mac, les pilotes par défaut pour la connexion aux bases de données sont installés.Pour obtenir une liste complète des pilotes par défaut, consultez la rubrique [Avant l'installation](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_intro.htm).Si vous préférez ne pas installer certains, voire l'ensemble de ces pilotes, vous pouvez personnaliser la liste à partir du volet Personnaliser dans le programme d'installation de Tableau Desktop.Si vous souhaitez utiliser des [pilotes supplémentaires](http://www.tableau.com/fr-fr/support/drivers), vous devrez les installer sur chaque ordinateur.

La prise en charge des ordinateurs virtuels vous permet d'optimiser vos installations de Tableau pour les bureaux virtuels non persistants ou pour les ordinateurs sur lesquels des images sont régulièrement installées.Lorsque la prise en charge des ordinateurs virtuels est activée, les clés de produit Tableau ou la gestion des licences basée sur la connexion sont automatiquement désactivées après un délai prédéterminé si Tableau Desktop ou Tableau Prep Builder ne peut pas se connecter à un service hébergé chez Tableau qui confirme la validité de la licence.Cela signifie que vous n'avez pas besoin d'effectuer une actualisation ou une désactivation lorsque vous utilisez des clés produit Tableau ou la gestion des licences basée sur la connexion.Pour les ordinateurs utilisant des clés de produit Tableau, il est nécessaire de se connecter régulièrement à Internet.Pour les bureaux virtuels avec gestion des licences basée sur la connexion, il est nécessaire de communiquer avec Tableau Server.Pour plus d’informations, consultez [Configurer la prise en charge des ordinateurs virtuels](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_license_deactivate.htm).

RECOMMANDATIONS ET MEILLEURES PRATIQUES :

L'utilisation de la gestion des licences basée sur la connexion est fortement recommandée pour réduire le nombre d'erreurs liées au nombre maximal d'activations, améliorer l'expérience avec bureau virtuel et supprimer le recours à la gestion de clés de produits.  

Lors de l’utilisation de la gestion des licences basée sur la connexion, il est possible de consulter l’utilisation de Tableau Desktop sur Tableau Server avec une vue administrative par défaut.Si vous utilisez des clés produit, il est possible de configurer les rapports sur les licences Tableau Desktop en suivant les instructions de la page [Configurer les rapports sur les licences Tableau Desktop](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_reporting_admin.htm) et de poursuivre la configuration du serveur comme indiqué dans la section sur le suivi des licences.