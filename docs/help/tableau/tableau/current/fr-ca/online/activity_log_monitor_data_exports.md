---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d12e2b6099f4e2e658a2c864cbf5303ffb93f0dc1b7e63a866a89cc77b011be6
title: Surveiller les exportations de données à l’aide du journal d’activité
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/activity_log_monitor_data_exports.md
canonical_url: https://help.tableau.com/current/online/fr-ca/activity_log_monitor_data_exports.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c69c98f6b55a2c40196965cbecd1bafbab0f65410213d80a427bc89d2c1d606d
description: Identify which users exported data by monitoring Activity Log events.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Surveiller les exportations de données à l’aide du journal d’activité

Le suivi de l’utilisation des données de votre entreprise fait partie des responsabilités clés d’un administrateur. À l’aide du journal d’activité, vous pouvez voir les exportations de données en temps réel pour maintenir la sécurité et la conformité des données.

Cette rubrique décrit comment les administrateurs peuvent utiliser différents types d’événements pour voir quels utilisateurs ont exporté des données, notamment :

- **Téléchargement de contenu publié :** il s’agit du téléchargement de classeurs, de sources de données et de flux publiés sur votre site Tableau Cloud.
- **Accès à des données ou exportation de données à partir d’un contenu publié :** il s’agit de l’exportation de données à partir de vues ou de tableaux de bord publiés. Par exemple, le téléchargement d’une image de la vue au format .png ou l’exportation de données sous forme de fichier de valeurs séparées par des virgules (.csv).

## Conditions préalables

Pour surveiller les exportations de données, les données de votre journal d’activité doivent être dans un format structuré et sélectionnable. Assurez-vous que ces conditions préalables sont remplies avant de continuer :

- **Configuration du journal d’activité :** configurez le journal d’activité de manière à écrire des fichiers journaux dans votre compartiment AWS S3.
- **Importation de données :** importez les fichiers journaux générés par le journal d’activité dans un outil de surveillance, tel que Splunk ou Amazon EventBridge. Vous pouvez également les importer dans un entrepôt de données dans le nuage tel que Snowflake ou Google BigQuery. L’objectif est d’obtenir vos données dans une mise en forme facile à interroger et à analyser.

**Remarque :** cette rubrique ne traite pas du processus d’importation des données de votre journal d’activité dans un magasin de données. Pour obtenir des instructions détaillées, consultez la section [Configurer le fichier journal d’activité](https://help.tableau.com/current/online/fr-ca/activity_log_setup.htm) et la documentation de la plateforme de données choisie.

## Raisons de surveiller les exportations de données

Vous pouvez utiliser le journal d’activité pour surveiller les exportations de données dans les scénarios suivants :

- **Amélioration de la sécurité et de la conformité :** identifiez si des informations sensibles ont été exportées sans autorisation. Cela permet de s’assurer que les stratégies de sécurité internes et les exigences de conformité réglementaire externes sont respectées, comme celles du GxP, du RGPD ou de l’HIPAA.
- **Gouvernance des données :** savoir qui exporte quelles données vous aide à contrôler vos ressources de données. Une visibilité accrue permet de trouver des cas de réplication, d’utilisation abusive ou de prolifération involontaire des données. Cela permet de vous assurer que vos stratégies de gouvernance des données sont respectées.
- **Comprendre le comportement des utilisateurs :** l’analyse des modèles d’exportation de données révèle comment les utilisateurs interagissent avec vos données. Cela vous aide à décider des stratégies d’accès aux données, à identifier les domaines nécessitant une formation supplémentaire ou à trouver plus facilement les données.

## Comprendre les événements d’exportation dans le journal d’activité

Nous avons vu pourquoi il est important de surveiller les exportations de données. Voyons maintenant comment les actions des utilisateurs apparaissent dans le journal d’activité. Cette section vous aide à identifier les actions spécifiques des utilisateurs sur un site et les événements correspondants dans le journal d’activité.

Selon la méthode d’exportation des données, vous devrez peut-être utiliser un filtre de point de terminaison pour le type d’événement.

### Télécharger via les menus d’action

Cette table montre comment les actions de téléchargement effectuées dans les menus de contenu de Tableau Cloud apparaissent dans le journal d’activité.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 30%;"><col></colgroup><tbody><tr><th>Interaction avec l’utilisateur</th><th>Nom d’événement du journal d’activité</th><th>Nom du point de terminaison (endpointName)</th></tr><tr><td>Télécharger un classeur</td><td><a href="https://help.tableau.com/current/online/fr-ca/activity_log_schema.htm#hist-download-workbook" class="xref">hist_download_workbook</a></td><td>S.O.</td></tr><tr><td>Télécharger une source de données</td><td><a href="https://help.tableau.com/current/online/fr-ca/activity_log_schema.htm#hist-download-datasource" class="xref">hist_download_datasource</a></td><td>S.O.</td></tr><tr><td>Télécharger un flux</td><td><a href="https://help.tableau.com/current/online/fr-ca/activity_log_schema.htm#hist-download-flow" class="xref">hist_download_flow</a></td><td>S.O.</td></tr></tbody></table>

**Exemple**

Pour voir quels utilisateurs ont exporté un classeur :

1. Ouvrez l’outil de surveillance que vous avez configuré, comme Splunk ou Amazon EventBridge.
2. Filtrer `endpointName = hist_download_workbook`.

![Un menu déroulant affiche des options permettant de modifier, de partager, de télécharger et de déplacer un classeur.](/tableau/current/fr-ca/online/fr-ca/Img/export_from_action_menu.png)

### Exporter à partir de vues

Cette table montre comment les actions d’exportation effectuées dans les vues apparaissent dans le journal d’activité. Pour plus d’informations sur des formats d’exportation spécifiques, consultez [Télécharger des vues et des classeurs](https://help.tableau.com/current/pro/desktop/fr-ca/export.htm) dans l’aide de Tableau Desktop et de la création Web.

**Remarque :** Le journal d’activité n’enregistre pas les exportations (comme PNG, CSV ou PDF) initiées à l’aide de l’API REST de Tableau.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 30%;"><col></colgroup><tbody><tr><th>Interaction avec l’utilisateur</th><th>Nom d’événement du journal d’activité</th><th>Nom du point de terminaison (endpointName)</th></tr><tr><td>Exporter des données résumées</td><td><a href="https://help.tableau.com/current/online/fr-ca/activity_log_schema.htm#hist-export-summary-data" class="xref">hist_export_summary_data</a></td><td>S.O.</td></tr><tr><td>Exporter des données sous-jacentes</td><td><a href="https://help.tableau.com/current/online/fr-ca/activity_log_schema.htm#hist-export-underlying-data" class="xref">hist_export_underlying_data</a></td><td>S.O.</td></tr><tr><td>Exporter un classeur*</td><td><a href="https://help.tableau.com/current/online/fr-ca/activity_log_schema.htm#hist-download-workbook" class="xref">hist_download_workbook</a></td><td>S.O.</td></tr><tr><td>Exporter vers une image</td><td><a href="https://help.tableau.com/current/online/fr-ca/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-image-server</td></tr><tr><td>Exporter vers un tableau croisé*</td><td><a href="https://help.tableau.com/current/online/fr-ca/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-crosstab-to-excel-server</td></tr><tr><td>Exporter vers CSV*</td><td><a href="https://help.tableau.com/current/online/fr-ca/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-crosstab-to-csvserver</td></tr><tr><td>Exporter vers PDF*</td><td><a href="https://help.tableau.com/current/online/fr-ca/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-pdf-server</td></tr><tr><td>Exporter vers PowerPoint*</td><td><a href="https://help.tableau.com/current/online/fr-ca/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.power-point-export-server</td></tr></tbody></table>

\*Une boîte de dialogue de confirmation s’affiche pour ce format de téléchargement. Si les utilisateurs continuent, un point de terminaison `getSessionTempFile` est enregistré dans les journaux. Aucune valeur n’est enregistrée si l’utilisateur ferme la boîte de dialogue sans confirmer.

**Exemple**

Pour trouver les utilisateurs ayant exporté vers CSV :

1. Ouvrez l’outil de surveillance que vous avez configuré, comme Splunk ou Amazon EventBridge.
2. Filtrez les valeurs ci-après :
    
    1. `eventType = vizql_http_request`.
    2. `endpointName = executeCommand.tabsrv.export-crosstab-to-csvserver`.
    3. `endpointName = getSessionTempFile`.

![Un menu déroulant comprend des options de mise en forme de fichier, telles qu’une image, des données ou un PDF.](/tableau/current/fr-ca/online/fr-ca/Img/export_from_view.png)