---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cae9086c2064e4fa32988ccab32c2e9f570c1dd69bcab22c07d8eb18febbc160
title: Gestion des ressources
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/blueprint/bp_resource_management.md
canonical_url: https://help.tableau.com/current/blueprint/fr-fr/bp_resource_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fbe9825d9ad631a8d39f659500ebd7f25217cc58fc68ba0f8d44dec529211e13
description: Blueprint guidance on resource management through stale content, size, and load-time audits.
---
[Passer au contenu principal](#main-content)

# Gestion des ressources

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité qui vous permet de réaliser une évaluation approfondie et d’améliorer la manière dont votre organisation utilise les données pour générer un impact. Pour commencer votre parcours, répondez aux questions de notre [évaluation](https://www.tableau.com/fr-fr/learn/webinars/tableaus-blueprint-self-assessment).

Remarque : cette rubrique s'applique uniquement à Tableau Server.

Alors que les administrateurs de site doivent conserver du contenu à jour et pertinent sur leurs sites, comme indiqué dans la rubrique [Mesure de l'engagement et de l'adoption des utilisateurs Tableau](https://help.tableau.com/current/blueprint/fr-fr/bp_measure_user_engagement.htm), les administrateurs de serveur doivent superviser l'intégralité du serveur et l'utilisation de ses ressources, comme indiqué dans la rubrique [Surveillance Tableau](https://help.tableau.com/current/blueprint/fr-fr/bp_monitoring.htm). Les normes que vous définissez doivent être documentées et publiées sur l'[Intranet de facilitation Tableau](https://help.tableau.com/current/blueprint/fr-fr/bp_enablement_intranet.htm), présenté dans [Communications Tableau](https://help.tableau.com/current/blueprint/fr-fr/bp_communications.htm). N'oubliez pas que les performances du système relèvent d'une responsabilité partagée.

## Audit du contenu obsolète

Si un contenu est publié avec une actualisation planifiée, mais qu'il n'est pas consulté, il utilise des ressources système et empêche potentiellement les utilisateurs de trouver du contenu plus pertinent dans Tableau Server. Ce contenu inutilisé rallonge également la durée des sauvegardes et restaurations dans Tableau Server. Le contenu obsolète doit être supprimé deux à quatre fois par an. Pour plus d'informations, consultez [Contenu obsolète](https://help.tableau.com/current/server/fr-fr/adminview-stale-content.htm).

## Audit de la taille

Surveillez le contenu en mettant en place des politiques en matière de taille des classeurs et des sources de données. Configurez des [alertes basées sur les données](https://help.tableau.com/current/pro/desktop/fr-fr/data_alerts.htm) sur la vue Statistiques d'utilisation de l'espace pour identifier les classeurs et les sources de données dépassant la taille limite attendue. Pour ce faire, utilisez le classeur des vues administratives par défaut que vous avez téléchargé et publié avec les sources de données extraites. Par exemple, si vous définissez que la taille standard des extraits doit être inférieure à 1 Go, créez une alerte pour tout élément dont la taille dépasse cette limite.

## Audit des durées de chargement

Surveillez le contenu en mettant en place des politiques en matière de durées de chargement des classeurs. Configurez des [alertes basées sur les données](https://help.tableau.com/current/pro/desktop/fr-fr/data_alerts.htm) sur les vues dont la durée de chargement est longue à l'aide de la version du classeur des vues administratives par défaut que vous avez téléchargé et publié avec les sources de données extraites. Pour les classeurs se chargeant lentement, utilisez l'enregistreur de performances de [Tableau Desktop](https://help.tableau.com/current/pro/desktop/fr-fr/perf_record_create_desktop.htm) ou [Tableau Server](https://help.tableau.com/current/server/fr-fr/perf_record_create_server.htm) pour analyser les évènements et leur durée.