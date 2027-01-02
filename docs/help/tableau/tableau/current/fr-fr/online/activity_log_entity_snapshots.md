---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8cd21bc95fc800166c5fd69e733b25bdbd8802524dd834ad7cb5887804dacf27
title: Utiliser des instantanés d’entité
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/activity_log_entity_snapshots.md
canonical_url: https://help.tableau.com/current/online/fr-fr/activity_log_entity_snapshots.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0cd6a06c916f13952f499d9c294dbcd1325b90e1721ebd9bf38cbd0b3490732e
description: Les instantanés d’entité fournissent aux administrateurs cloud un enregistrement tabulaire du contenu, des utilisateurs et des relations qui constituent votre site
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Utiliser des instantanés d’entité

Les instantanés d’entité fournissent aux administrateurs cloud un enregistrement tabulaire du contenu, des utilisateurs et des relations qui constituent votre site. Alors que les journaux d’événements standard enregistrent ce qui s’est passé à un moment précis, les instantanés d’entité capturent l’état complet de tout ce qui a existé à ce moment-là. Les instantanés d’entité sont disponibles uniquement via l’API REST de Tableau Cloud Manager (TCM), et non via l’intégration S3 du journal d’activité.

Avec les instantanés d’entité, vous pouvez surveiller et optimiser votre déploiement, automatiser la gestion du contenu et vérifier que votre site répond aux exigences de sécurité et de conformité.

## Avant de commencer

- Vous devez posséder une licence Tableau Enterprise ou Tableau+.
- Vous devez avoir le rôle d’administrateur Cloud dans TCM.
- Vous devez configurer un jeton d’accès personnel (PAT) ou un jeton d’accès unifié (UAT) pour authentifier vos sessions d’API REST TCM.

## Instantanés d’entité et journaux d’événements

Les instantanés d’entité et les journaux d’événements sont tous deux des outils administratifs précieux, mais ils servent des objectifs différents. Pour déterminer le type de données adapté à votre cas d’utilisation, considérez les points suivants :

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Instantanés d’entité</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Journaux d’événements</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Objectif</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Capture l’état complet du contenu du site, des utilisateurs et des relations à un moment donné.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Capture les actions et activités des locataires et des sites au fur et à mesure qu’elles se produisent.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Fréquence de mise à jour</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Toutes les 60&nbsp;minutes</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau (par défaut)&nbsp;: 1&nbsp;jour</p><p>Advanced Management, Tableau Enterprise et Tableau+ : moins de 15&nbsp;minutes</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Rétention des données</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14&nbsp;jours</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau (par défaut)&nbsp;: 14&nbsp;jours</p><p>Advanced Management, Tableau Enterprise et Tableau+&nbsp;: jusqu’à 365&nbsp;jours</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Format</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ensembles de données tabulaires livrés sous forme de fichiers Parquet</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Enregistrements d’événements semi-structurés fournis sous forme de fichiers texte JSON</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>Accès</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">API REST de Tableau Cloud Manager</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">API REST de Tableau Cloud Manager ou Amazon S3</td></tr></tbody></table>

## Récupérer les instantanés d’entité

Pour récupérer des instantanés d’entité, utilisez les méthodes de données de plate-forme `List entity snapshots for site` et `Get entity snapshots for site` dans l’API REST de Tableau Cloud Manager. Pour plus d’informations, consultez [Données de plate-forme](https://help.tableau.com/current/api/cloud-manager/fr-fr/docs/platform_data.html).

Le processus de récupération implique les étapes suivantes :

1. Authentifiez votre session à l’aide d’un jeton PAT ou UAT.
2. Identifiez le LUID (identifiant local unique) de votre site.
3. Générez des URL de téléchargement pour vos fichiers d’instantané.

## Comprendre le schéma de l’instantané

Chaque téléchargement d’instantané contient un ensemble de tables, où chaque table représente un type d’entité spécifique sur votre site, tel que des classeurs, des utilisateurs ou des projets. Pour comprendre les attributs disponibles dans chaque table, passez en revue les définitions de schéma avant de créer des intégrations ou des tableaux de bord. Pour obtenir la liste complète des tables d’instantanés d’entité, consultez [Référence des instantanés d’entité](https://help.tableau.com/current/online/fr-fr/activity_log_entity_snapshots_reference.htm).

## Intégrer les données d’instantané

Après avoir téléchargé vos fichiers d’instantané, effectuez ces étapes pour stocker les données et les intégrer dans vos workflows. Vous pouvez également automatiser ce processus à l’aide de [Tableau Cloud Platform Data Loader](https://agithub.com/tableau/tabcloud_platform_data_loader), un outil open source disponible sur GitHub.

1. **Copier sur un stockage centralisé** : téléchargez vos fichiers dans un référentiel cloud, tel qu’Amazon S3, Azure ou Google Cloud Storage. Vous pouvez également utiliser un stockage de fichiers local si vous préférez.
2. **Importer dans des entrepôts de données** : importez les données dans des entrepôts de données tels que Snowflake, Amazon Redshift ou Google BigQuery.
3. **Créer des tableaux de bord de surveillance** : combinez vos données d’instantanés historiques avec les événements du journal d’activité dans Tableau ou d’autres outils d’analyse pour créer des tableaux de bord de conformité et de performances des sites. Ces tableaux de bord peuvent également être partagés avec des non-administrateurs via la sécurité au niveau des lignes.

Les instantanés d’entité sont actualisés toutes les 60 minutes et sont conservés pendant 14 jours. Pour la fréquence de mise à jour et la rétention des données pour les événements du journal d’activité, consultez [Fréquence de mise à jour des événements et rétention des données](https://help.tableau.com/current/online/fr-fr/activity_log_overview.htm#update-frequency-and-data-retention).