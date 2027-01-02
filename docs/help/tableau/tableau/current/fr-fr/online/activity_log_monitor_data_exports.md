---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 66edc4474dd8240ab6bcef0161c4b6857335a812d54c586300c9d69e6aa02350
title: Surveiller les exportations de données à l’aide du journal d’activité
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/activity_log_monitor_data_exports.md
canonical_url: https://help.tableau.com/current/online/fr-fr/activity_log_monitor_data_exports.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b38be11e235999acd494c7392466f0d28d8e2adf9762699d0393f9ec75073b0
description: Identify which users exported data by monitoring Activity Log events.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Surveiller les exportations de données à l’aide du journal d’activité

Le suivi de l’utilisation des données de votre entreprise est une partie importante du travail d’administrateur. À l’aide du journal d’activité, vous pouvez voir les exportations de données en temps réel et ainsi assurer la sécurité et la conformité des données.

Cette rubrique décrit comment les administrateurs peuvent utiliser différents types d’événements pour voir quels utilisateurs ont exporté des données, notamment :

- **Téléchargement de contenu publié :** désigne le téléchargement de classeurs, de sources de données et de flux publiés sur votre site Tableau Cloud.
- **Accès à des données ou exportation de données à partir d’un contenu publié :** désigne l’exportation de données à partir de vues ou de tableaux de bord publiés. par exemple le téléchargement d’une image de la vue au format .png ou l’exportation de données sous forme de fichier de valeurs séparées par des virgules (.csv).

## Conditions préalables

Pour surveiller les exportations de données, les données de votre journal d’activité doivent être dans un format structuré et interrogeable. Assurez-vous que ces conditions préalables sont remplies avant de continuer :

- **Configuration du journal d’activité :** configurez le journal d’activité de manière à écrire les fichiers journaux dans votre compartiment AWS S3.
- **Importation de données :** importez les fichiers journaux générés par le journal d’activité dans un outil de surveillance, tel que Splunk ou Amazon EventBridge. Vous pouvez également les importer dans un entrepôt de données cloud tel que Snowflake ou Google BigQuery. L’objectif est d’obtenir vos données dans un format que vous pouvez facilement interroger et analyser.

**Remarque :** le processus d’importation des données de votre journal d’activité dans un magasin de données n’est pas abordé dans cette rubrique. Pour obtenir des instructions détaillées, reportez-vous à la section [Configurer le journal d’activité](https://help.tableau.com/current/online/fr-fr/activity_log_setup.htm) et à la documentation de la plate-forme de données choisie.

## Pourquoi surveiller les exportations de données

Vous pouvez utiliser le journal d’activité pour surveiller les exportations de données dans les cas suivants :

- **Sécurité et conformité renforcées :** identifiez si des informations sensibles ont été exportées sans autorisation. Vous pourrez ainsi veiller à ce que les politiques de sécurité internes et les exigences de conformité réglementaire externes soient respectées, telles que le GxP, le RGPD ou l’HIPAA.
- **Gouvernance des données :** savoir qui exporte quelles données vous aide à contrôler vos ressources de données. Avec une meilleure visibilité, vous pouvez identifier les cas de réplication, d’utilisation abusive ou de prolifération involontaire des données. Cela vous permet d’assurer le respect de vos stratégies de gouvernance des données.
- **Comprendre le comportement des utilisateurs :** l’analyse des modèles d’exportation de données révèle comment les utilisateurs interagissent avec vos données. Elle peut vous aider à déterminer des stratégies d’accès aux données, à identifier les domaines nécessitant une formation supplémentaire ou à trouver plus facilement des données.

## Comprendre les événements d’exportation dans le journal d’activité

Nous avons expliqué pourquoi il était important de surveiller les exportations de données. Voyons maintenant comment les actions des utilisateurs apparaissent dans le journal d’activité. Cette section vous aide à identifier les actions spécifiques effectuées par les utilisateurs sur un site et les événements correspondants dans le journal d’activité.

Selon la manière dont les données ont été exportées, vous devrez peut-être utiliser un filtre de point de terminaison pour le type d’événement.

### Télécharger à partir des menus d’action

Ce tableau montre comment les actions de téléchargement effectuées sur les menus de contenu de Tableau Cloud apparaissent dans le journal d’activité.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 30%;"><col></colgroup><tbody><tr><th>Interaction avec l’utilisateur</th><th>Nom de l’événement du journal d’activité</th><th>Nom du point de terminaison (endpointName)</th></tr><tr><td>Télécharger un classeur</td><td><a href="https://help.tableau.com/current/online/fr-fr/activity_log_schema.htm#hist-download-workbook" class="xref">hist_download_workbook</a></td><td>N/A</td></tr><tr><td>Télécharger la source de données</td><td><a href="https://help.tableau.com/current/online/fr-fr/activity_log_schema.htm#hist-download-datasource" class="xref">hist_download_datasource</a></td><td>N/A</td></tr><tr><td>Télécharger un flux</td><td><a href="https://help.tableau.com/current/online/fr-fr/activity_log_schema.htm#hist-download-flow" class="xref">hist_download_flow</a></td><td>N/A</td></tr></tbody></table>

**Exemple**

Pour voir quels utilisateurs ont exporté un classeur :

1. Ouvrez l’outil de surveillance que vous avez configuré, tel que Splunk ou Amazon EventBridge.
2. Filtrez sur `endpointName = hist_download_workbook`.

![Un menu déroulant affiche des options permettant de modifier, de partager, de télécharger et de déplacer un classeur.](/tableau/current/fr-fr/online/fr-fr/Img/export_from_action_menu.png)

### Exporter à partir de vues

Ce tableau montre comment les actions d’exportation effectuées sur les vues apparaissent dans le journal d’activité. Pour plus d’informations sur les formats d’exportation spécifiques, consultez la rubrique [Télécharger des vues et des classeurs](https://help.tableau.com/current/pro/desktop/fr-fr/export.htm) dans l’aide Tableau Desktop et de la création Web.

**Remarque :** le journal d’activité n’enregistre pas les exportations (telles que PNG, CSV ou PDF) initiées à l’aide de l’API REST de Tableau.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 30%;"><col></colgroup><tbody><tr><th>Interaction avec l’utilisateur</th><th>Nom de l’événement du journal d’activité</th><th>Nom du point de terminaison (endpointName)</th></tr><tr><td>Exporter les données résumées</td><td><a href="https://help.tableau.com/current/online/fr-fr/activity_log_schema.htm#hist-export-summary-data" class="xref">hist_export_summary_data</a></td><td>N/A</td></tr><tr><td>Exporter les données sous-jacentes</td><td><a href="https://help.tableau.com/current/online/fr-fr/activity_log_schema.htm#hist-export-underlying-data" class="xref">hist_export_underlying_data</a></td><td>N/A</td></tr><tr><td>Exporter un classeur*</td><td><a href="https://help.tableau.com/current/online/fr-fr/activity_log_schema.htm#hist-download-workbook" class="xref">hist_download_workbook</a></td><td>N/A</td></tr><tr><td>Exporter vers une image</td><td><a href="https://help.tableau.com/current/online/fr-fr/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-image-server</td></tr><tr><td>Exporter vers un tableau croisé*</td><td><a href="https://help.tableau.com/current/online/fr-fr/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-crosstab-to-excel-server</td></tr><tr><td>Exporter vers un fichier CSV*</td><td><a href="https://help.tableau.com/current/online/fr-fr/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-crosstab-to-csvserver</td></tr><tr><td>Exporter vers un fichier PDF*</td><td><a href="https://help.tableau.com/current/online/fr-fr/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-pdf-server</td></tr><tr><td>Exporter vers PowerPoint*</td><td><a href="https://help.tableau.com/current/online/fr-fr/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.power-point-export-server</td></tr></tbody></table>

\*Une boîte de dialogue de confirmation s’affiche pour ce format de téléchargement. Si les utilisateurs continuent, un point de terminaison `getSessionTempFile` est enregistré dans les journaux. Aucune valeur n’est enregistrée si l’utilisateur ferme la boîte de dialogue sans confirmer.

**Exemple**

Pour rechercher les utilisateurs qui ont exporté au format CSV :

1. Ouvrez l’outil de surveillance que vous avez configuré, tel que Splunk ou Amazon EventBridge.
2. Filtrez sur ces valeurs :
    
    1. `eventType = vizql_http_request`.
    2. `endpointName = executeCommand.tabsrv.export-crosstab-to-csvserver`.
    3. `endpointName = getSessionTempFile`.

![Un menu déroulant comprend des options de format de fichier, telles qu’une image, des données ou un PDF.](/tableau/current/fr-fr/online/fr-fr/Img/export_from_view.png)