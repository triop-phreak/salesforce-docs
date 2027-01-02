---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c80e89102667ae20be78d17ec33f1b0d71ba3d956bf2dbc802bbf3e0465b80b
title: Gestion des ressources
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/blueprint/bp_resource_management.md
canonical_url: https://help.tableau.com/current/blueprint/fr-ca/bp_resource_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58a397042dae19e9f63ea2574b99a70f9bc895594344bb0c85162e66e53dc0cb
description: Blueprint guidance on resource management through stale content, size, and load-time audits.
---
[Passer au contenu principal](#main-content)

# Gestion des ressources

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité vous permettant d’approfondir et d’améliorer la façon dont votre organisation utilise les données pour générer de l’impact. Pour commencer votre voyage, faites notre [évaluation](https://www.tableau.com/fr-ca/learn/webinars/tableaus-blueprint-self-assessment).

Remarque : Cet article s’applique uniquement à Tableau Server.

Les administrateurs de site doivent conserver du contenu à jour et pertinent sur leurs sites, comme indiqué dans [Mesure de l’engagement et de l’adoption des utilisateurs Tableau](https://help.tableau.com/current/blueprint/fr-ca/bp_measure_user_engagement.htm) tandis que les administrateurs de serveur doivent superviser l’intégralité du serveur et l’utilisation de ses ressources, comme indiqué dans [Surveillance dans Tableau](https://help.tableau.com/current/blueprint/fr-ca/bp_monitoring.htm). Les normes que vous définissez doivent être documentées et publiées sur l’[Intranet d’habilitation Tableau](https://help.tableau.com/current/blueprint/fr-ca/bp_enablement_intranet.htm), présenté dans [Communications de Tableau](https://help.tableau.com/current/blueprint/fr-ca/bp_communications.htm). N’oubliez pas que les performances du système relèvent d’une responsabilité partagée.

## Audit de contenu obsolète

Si du contenu est publié avec une actualisation planifiée, mais qu’il n’est pas consulté, il utilise des ressources système et empêche potentiellement les utilisateurs de trouver du contenu plus pertinent dans Tableau Server. Ce contenu inutilisé rallonge également la durée des sauvegardes et des restaurations dans Tableau Server. Le contenu obsolète doit être supprimé deux à quatre fois par an. Pour plus d’information, consultez [Contenu obsolète](https://help.tableau.com/current/server/fr-ca/adminview-stale-content.htm).

## Audit de la taille

Surveillez le contenu en mettant en place des stratégies en matière de taille des classeurs et des sources de données. Configurez des [alertes basées sur les données](https://help.tableau.com/current/pro/desktop/fr-ca/data_alerts.htm) sur la vue Statistiques d’utilisation de l’espace pour identifier les classeurs et les sources de données dépassant la taille limite attendue. Pour ce faire, utilisez le classeur des vues administratives par défaut que vous avez téléchargé et publié avec les sources de données extraites. Par exemple, si vous définissez que la taille standard des extraits doit être inférieure à 1 Go, créez une alerte pour tout élément dont la taille dépasse cette limite.

## Audit de la durée de chargement

Surveillez le contenu en mettant en place des stratégies en matière de durée de chargement de classeur. Configurez des [alertes basées sur les données](https://help.tableau.com/current/pro/desktop/fr-ca/data_alerts.htm) pour les durées de chargement de vues qui sont trop longues à l’aide de la version du classeur des vues administratives par défaut que vous avez téléchargé et publié avec les sources de données extraites. Pour les classeurs se chargeant lentement, utilisez l’enregistrement des performances de [Tableau Desktop](https://help.tableau.com/current/pro/desktop/fr-ca/perf_record_create_desktop.htm) ou de [Tableau Server](https://help.tableau.com/current/server/fr-ca/perf_record_create_server.htm) pour analyser les événements et leur durée.