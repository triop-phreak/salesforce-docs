---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45a6a7b2d1b540601996aae2d230e7063baac3ed6d3e04843a0af5b46fc356df
title: Journal d’activité
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/activity_log_overview.md
canonical_url: https://help.tableau.com/current/online/fr-fr/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c608799f1c7b5b29ca739d7cfe7f061fb842f962194ebb2742b50683e9707fe
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Journal d’activité

> [!TIP]
> 
> **Important :** entre le 16 et le 31 mars 2026, la fonctionnalité de journal d’activité de Tableau Cloud a migré vers Hyperforce.Pour plus de détails sur les mises à jour de stratégie requises et les nouvelles structures de dossiers, consultez [À propos de la migration vers Hyperforce](https://help.tableau.com/current/online/fr-fr/activity_log_setup.htm#hyperforce-migration).

Tableau Cloud enregistre les journaux d’événements pour l’activité du locataire et du site sous forme de fichiers texte JSON.Votre édition de licence détermine comment vous pouvez accéder aux fichiers journaux, leur fréquence de mise à jour et la durée de rétention des données.Pour plus d’informations, consultez [Fréquence de mise à jour des événements et rétention des données](#update-frequency-and-data-retention).

Utilisez ces fichiers journaux pour :

- **Afficher et analyser les données d’événement :** accédez aux données détaillées des événements pour Tableau Cloud, en capturant les informations de conformité et en suivant les activités de vos locataires et sites.Tous les événements incluent un horodatage et l’identifiant de l’acteur, et, le cas échéant, l’identifiant du contenu affecté.
- **Modifications des autorisations d’audit :** suivez et auditez les modifications des autorisations, telles que l’ajout ou la suppression d’utilisateurs d’un groupe, le déplacement de contenu entre des projets et la modification explicite des autorisations de contenu.Ces opérations sont essentielles pour mettre en œuvre des contrôles robustes à des fins de conformité.
- **Compléter la Console Administrateur :** améliorez les informations fournies par la Console Administrateur et les vues administratives pour suivre l’activité du site et les métriques d’utilisation.Vous pouvez intégrer les données du journal d’activité à des outils de surveillance, tels que Splunk ou Amazon EventBridge, pour interroger les champs du journal et répondre à des questions de ce type : quelles sont les 10 dernières actions effectuées par un utilisateur, qui a effectué un dernier événement sur le contenu et quelle a été la dernière action sur le contenu.Les données du journal d’activité peuvent également être importées à des fins d’analyse dans des entrepôts de données cloud, tels que Snowflake, Data Bridge, Google BigQuery.

Si vous disposez d’une licence Tableau Enterprise ou Tableau+, vous pouvez également accéder aux instantanés d’entité via l’API REST de Tableau Cloud Manager.Il s’agit d’un type de données distinct qui capture l’état complet du contenu de votre site, des utilisateurs et des relations à un moment donné.Les instantanés d’entité ne sont pas disponibles via l’intégration S3 du journal d’activité.Pour plus d’informations, consultez [Utiliser des instantanés d’entité](https://help.tableau.com/current/online/fr-fr/activity_log_entity_snapshots.htm).

## Accéder aux événements du journal d’activité

Avant de vous lancer dans le journal d’activité, il est important de comprendre les différents types d’événements dans Tableau Cloud et la manière d’y accéder.

### Événements relatifs aux locataires

Les événements relatifs aux locataires enregistrent les modifications qui se produisent au sein des locataires Tableau Cloud Manager (TCM).Ces événements incluent des activités telles que l’attribution de rôles sur le site aux utilisateurs, la modification des limites de capacité des rôles sur le site et la surveillance de la consommation de licences sur plusieurs sites.Les utilisateurs dotés d’un rôle d’administrateur Cloud peuvent obtenir des événements de locataire à l’aide des méthodes de données de plate-forme de l’API REST TCM.Pour plus d’informations, consultez [Données de plate-forme](https://help.tableau.com/current/api/cloud-manager/fr-fr/docs/platform_data.html) dans la référence de l’API REST TCM.

Pour une liste complète des événements de locataires, consultez [Référence des types d’événements de locataire dans le journal d’activité](https://help.tableau.com/current/online/fr-fr/activity_log_tenant_schema.htm).

### Événements relatifs aux sites

Les événements relatifs aux sites enregistrent les modifications qui se produisent dans les sites Tableau.Ces événements incluent des activités telles que les réussites et les échecs de connexion, les modifications d’autorisation et les interactions des utilisateurs avec le contenu.

Vous pouvez obtenir des événements relatifs aux sites de deux manières :

- **API REST TCM :** utilisez les méthodes de données de la plate-forme.Vous devez être un administrateur Cloud pour utiliser cette API.Pour plus d’informations, consultez [Données de plate-forme](https://help.tableau.com/current/api/cloud-manager/fr-fr/docs/platform_data.html) dans la référence de l’API REST TCM.
- **Amazon S3 :** configurez le journal d’activité pour qu’il envoie les données du journal à Amazon Simple Storage Service (S3) à des fins d’analyse.Pour plus d’informations, consultez [Configurer le journal d’activité](https://help.tableau.com/current/online/fr-fr/activity_log_setup.htm).

Pour une liste complète des événements de sites, consultez [Référence des types d’événements de site dans le journal d’activité](https://help.tableau.com/current/online/fr-fr/activity_log_schema.htm).

## Fréquence de mise à jour des événements et rétention des données

Selon l’édition de votre licence, il existe différentes valeurs pour la fréquence de mise à jour du journal et la rétention des données.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tableau (par défaut)</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Advanced Management, Tableau Enterprise et Tableau+</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Méthode d’accès</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API REST de Tableau Cloud Manager</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>API REST de Tableau Cloud Manager</p><p>Compartiment Amazon&nbsp;S3 géré par le client</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Fréquence de mise à jour</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1&nbsp;jour*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Moins de 15&nbsp;minutes</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Rétention des données</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14&nbsp;jours</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>365&nbsp;jours</p><ul><li><p>La conservation des données pour les méthodes de données de la plate-forme de l’API REST TCM a commencé le 2&nbsp;décembre&nbsp;2025.Si vous passez d’une édition de licence Tableau à une licence Enterprise ou Tableau+, vous aurez accès à 365&nbsp;jours maximum de données historiques.</p></li><li><p>La rétention des données pour Amazon&nbsp;S3 est déterminée en fonction de la configuration du cycle de vie S3 de votre bucket.Pour plus d’informations, consultez <a href="https://docs.aws.amazon.com/fr_fr/AmazonS3/latest/userguide/how-to-set-lifecycle-configuration-intro.html" target="_blank">Définition d’une configuration de cycle de vie S3 sur un compartiment</a> dans l’aide d’AWS.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr></tbody></table>

**\*Remarque :** les journaux sont regroupés quotidiennement et arrivent généralement quelques heures après minuit pour l’activité de la veille.L’heure de disponibilité est basée sur le fuseau horaire local du pod de votre site.Par exemple, dans le cas d’un site hébergé sur prod-useast-a, les fichiers journaux seront disponibles sur la base de l’heure de l’Est.

## Autres articles de cette section