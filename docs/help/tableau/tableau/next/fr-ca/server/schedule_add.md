---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e83c481fcf9de25fb592e3d2b1669df2b766221ff525ee172427af78a6a1c872
title: Actualiser des données de manière programmée
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/schedule_add.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03cec834e7e14fb7e4177b502ae9d343c3fb58a18a4c2db3ec49f9c21c2e6f77
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Actualiser des données de manière programmée

Vous pouvez programmer des tâches d’actualisation pour les sources de données d’extrait publiées et les classeurs publiés qui se connectent aux extraits. Les administrateurs de Tableau Server peuvent créer de nouvelles programmations dans la page Programmations . Pour plus d’informations, consultez [Créer ou modifier une programmation](https://help.tableau.com/v0.0/server/fr-ca/schedule_manage_create.htm).

Pour plus d’informations sur la procédure d’actualisation des sorties de flux, consultez [](https://help.tableau.com/current/server/fr-ca/prep_conductor_schedule_flow_task.htm)[Programmer des tâches de flux](https://help.tableau.com/v0.0/server/fr-ca/prep_conductor_schedule_flow_task.htm).

Pour éviter les actualisations programmées inutiles, accordez aux utilisateurs l’autorisation d’actualiser un extrait sur demande. Pour plus d’informations, consultez [Actualiser les extraits](https://help.tableau.com/current/server/fr-ca/permissions_capabilities.htm) pour les classeurs ou les sources de données.

1. Lorsque vous êtes connecté à Tableau Server, sélectionnez Explorer dans le volet de navigation de gauche, puis, selon le type de contenu que vous souhaitez actualiser, sélectionnez Tous les classeurs ou Toutes les sources de données dans le menu déroulant.
2. Cochez la case pour la source de données ou le classeur que vous souhaitez actualiser, puis sélectionnnez Actions > Actualiser les extraits.
3. Dans la boîte de dialogue Créer un extrait, cliquez sur l’onglet Recommandé et procédez comme suit :
    
    1. Sélectionnez la programmation souhaitée.
    2. Si cette option est disponible, spécifiez si vous voulez une actualisation complète ou incrémentielle.
        
        Une actualisation complète est effectuée par défaut. L’actualisation incrémentielle est uniquement disponible si vous l’avez configurée dans Tableau Desktop ou la création Web dans Tableau Server avant de publier l’extrait. Pour plus d’informations, consultez [Actualiser les extraits](https://help.tableau.com/current/pro/desktop/fr-ca/extracting_refresh.htm) dans l’aide de Tableau.
    3. Cliquez sur le bouton Programmer l’actualisation.
        
        ![Une boîte de dialogue permettant de planifier les actualisations d’extraits.](/tableau/next/fr-ca/server/fr-ca/Img/schedule_add1.png)