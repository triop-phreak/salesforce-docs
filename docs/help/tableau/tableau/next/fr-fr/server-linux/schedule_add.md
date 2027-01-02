---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a73baab1f7601a4a0ec9471556a756b5cd69b7d73a1ce3dbf9b05bfe936d1e1d
title: Actualiser des données de manière programmée
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/schedule_add.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5dadd332cb991caf37b9c9c0565f411333c04d05ca3bb5d078a76fbadfdd6ee8
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Actualiser des données de manière programmée

Vous pouvez programmer des tâches d’actualisation pour les sources de données d’extrait publiées et les classeurs publiés qui se connectent aux extraits.Les administrateurs de Tableau Server peuvent créer de nouvelles programmations dans la page Programmations .Pour plus d’informations, consultez [Créer ou modifier une programmation](https://help.tableau.com/v0.0/server-linux/fr-fr/schedule_manage_create.htm).

Pour plus d’informations sur la procédure d’actualisation des sorties de flux, consultez [](https://help.tableau.com/current/server/fr-fr/prep_conductor_schedule_flow_task.htm)[Planifier des tâches de flux](https://help.tableau.com/v0.0/server-linux/fr-fr/prep_conductor_schedule_flow_task.htm).

Pour éviter les actualisations programmées inutiles, vous pouvez donner aux utilisateurs la possibilité d’actualiser un extrait publié sur demande.Pour plus d’informations, consultez [Actualiser les extraits](https://help.tableau.com/current/server/fr-fr/permissions_capabilities.htm) pour les classeurs ou les sources de données.

1. Lorsque vous êtes connecté à Tableau Server, sélectionnez Explorer dans le volet de navigation de gauche, puis, selon le type de contenu que vous souhaitez actualiser, sélectionnez Tous les classeurs ou Toutes les sources de données dans le menu déroulant.
2. Cochez la case pour la source de données ou le classeur que vous souhaitez actualiser, puis sélectionnnez Actions > Actualiser les extraits.
3. Dans la boîte de dialogue Créer un extrait, sélectionnez l’onglet Recommandé et effectuez la procédure suivante :
    
    1. Sélectionnez la programmation souhaitée.
    2. Si cette option est disponible, spécifiez si vous voulez une actualisation complète ou incrémentielle.
        
        Une actualisation complète est effectuée par défaut.L’actualisation incrémentielle est uniquement disponible si vous l’avez configurée dans Tableau Desktop ou la création Web dans Tableau Server avant de publier l’extrait.Pour plus d’informations, consultez [Actualiser les extraits](https://help.tableau.com/current/pro/desktop/fr-fr/extracting_refresh.htm) dans l’aide de Tableau.
    3. Cliquez sur le bouton Programmer l’actualisation.
        
        ![Une boîte de dialogue permettant de planifier les actualisations d’extraits.](/tableau/next/fr-fr/server-linux/fr-fr/Img/schedule_add1.png)