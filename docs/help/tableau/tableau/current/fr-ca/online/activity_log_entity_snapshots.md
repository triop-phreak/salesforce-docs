---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a064a9137eb0d2d385e483897c921fccbaaade041128418c55ddc3f5c91a3f2
title: Utiliser des instantanés d’entité
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/activity_log_entity_snapshots.md
canonical_url: https://help.tableau.com/current/online/fr-ca/activity_log_entity_snapshots.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dcbcdfc63daa98e14103da89472b187ce419abc79c584ec98bb38bce2c94e171
description: Les instantanés d’entité fournissent aux administrateurs de nuage un enregistrement tabulaire du contenu, des utilisateurs et des relations qui composent votre site
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Utiliser des instantanés d’entité

Les instantanés d’entité fournissent aux administrateurs de nuage un enregistrement tabulaire du contenu, des utilisateurs et des relations qui composent votre site. Les journaux d’événements standard enregistrent ce qui s’est produit à un moment précis, tandis que les instantanés d’entité capturent l’état complet de tout ce qui existait alors. Les instantanés d’entité sont accessibles uniquement via l’API REST de Tableau Cloud Manager (TCM), et non par l’intégration S3 du journal d’activité.

Les instantanés d’entité vous permettent de surveiller et d’optimiser votre déploiement, d’automatiser la gestion du contenu et de vous assurer que votre site respecte les exigences de sécurité et de conformité.

## Avant de commencer

- Vous devez disposer d’une licence Tableau Enterprise ou Tableau+.
- Vous devez posséder un rôle d’administrateur de nuage dans TCM.
- Vous devez configurer un jeton d’accès personnel (PAT) ou un jeton d’accès unifié (UAT) pour authentifier vos sessions de l’API REST de TCM.

## Instantanés d’entité c. journaux d’événements

Les instantanés d’entité et les journaux d’événements sont tous deux des outils administratifs utiles, mais ils répondent à des besoins différents. Pour déterminer quel type de données convient à votre cas d’utilisation, considérez ce qui suit :

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Instantanés d’entité</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Journaux d’événements</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Objectif</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Capture l’état complet du contenu du site, des utilisateurs et des relations à un moment précis.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Capture les actions et les activités des locataires et des sites à mesure qu’elles ont lieu.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Fréquence de mise à jour</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Toutes les 60&nbsp;minutes</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau (par défaut)&nbsp;: 1&nbsp;jour</p><p>Advanced Management, Tableau Enterprise et Tableau+&nbsp;: moins de 15&nbsp;minutes</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Conservation des données</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14&nbsp;jours</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau (par défaut)&nbsp;: 14&nbsp;jours</p><p>Advanced Management, Tableau Enterprise et Tableau+&nbsp;: jusqu’à 365&nbsp;jours</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Format</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ensembles de données tabulaires livrés sous forme de fichiers Parquet</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Enregistrements d’événements semi-structurés livrés sous forme de fichiers texte JSON</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>Access</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">API&nbsp;REST de Tableau Cloud Manager</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">API&nbsp;REST de Tableau Cloud Manager ou Amazon&nbsp;S3</td></tr></tbody></table>

## Récupérer des instantanés d’entité

Pour récupérer les instantanés d’entité, utilisez les méthodes de données des plateformes `List entity snapshots for site` et `Get entity snapshots for site` dans l’API REST de Tableau Cloud Manager. Pour plus d’informations, consultez [Données de la plateforme](https://help.tableau.com/current/api/cloud-manager/fr-ca/docs/platform_data.html).

Le processus de récupération comprend les étapes suivantes :

1. Authentifiez votre session à l’aide d’un PAT ou d’un UAT.
2. Identifiez le LUID (identifiant unique local) de votre site.
3. Générez des URL de téléchargement pour vos fichiers d’instantanés.

## Comprendre le schéma d’instantané

Chaque téléchargement d’instantané contient un ensemble de tables, chacune représentant un type d’entité spécifique de votre site, comme les classeurs, les utilisateurs ou les projets. Pour connaître les attributs disponibles dans chaque table, consultez les définitions de schéma avant de créer des intégrations ou des tableaux de bord. Pour une liste complète des tables d’instantanés d’entité, consultez [Référence des instantanés d’entité](https://help.tableau.com/current/online/fr-ca/activity_log_entity_snapshots_reference.htm).

## Intégrer les données d’instantanés

Après avoir téléchargé vos fichiers d’instantanés, suivez les étapes ci-dessous pour stocker les données et les intégrer à vos flux de travail. Vous pouvez également automatiser ce processus à l’aide de [Tableau Cloud Platform Data Loader](https://github.com/tableau/tabcloud_platform_data_loader), un outil en source libre disponible sur GitHub.

1. **Copier vers un stockage centralisé** : téléversez vos fichiers dans un référentiel dans le nuage, comme Amazon S3, Azure ou Google Cloud Storage. Vous pouvez également utiliser le stockage de fichiers local, si vous préférez.
2. **Importer dans des entrepôts de données** : importez les données dans des entrepôts de données comme Snowflake, Amazon Redshift ou Google BigQuery.
3. **Créer des tableaux de bord de surveillance** : combinez les données historiques de vos instantanés aux événements du journal d’activité dans Tableau ou dans d’autres outils analytiques pour créer des tableaux de bord de conformité et de performance des sites. Ces tableaux de bord peuvent également être partagés avec des utilisateurs qui ne sont pas administrateurs grâce à la sécurité au niveau des lignes.

Les instantanés d’entité sont actualisés toutes les 60 minutes et sont conservés pendant 14 jours. Pour connaître la fréquence de mise à jour et la conservation des données pour les événements du journal d’activité, consultez [Fréquence de mise à jour des événements et conservation des données](https://help.tableau.com/current/online/fr-ca/activity_log_overview.htm#update-frequency-and-data-retention).