---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 94f66bc6907073f760b3a52fcd8ce3584d0d7de00f8bf9b601b55c08d361831f
title: Journal d’activité
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/activity_log_overview.md
canonical_url: https://help.tableau.com/current/online/fr-ca/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ce72b55c1e116eaefc5080f1d0fdacba35c4fd42b3c37ef44be2898cfefd75e
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Journal d’activité

> [!TIP]
> 
> **Important :** Entre le 16 et le 31 mars 2026, le journal d’activité de Tableau Cloud a migré vers Hyperforce. Pour plus de détails sur les mises à jour de stratégies requises et les nouvelles structures de dossiers, consultez [À propos de la migration vers Hyperforce](https://help.tableau.com/current/online/fr-ca/activity_log_setup.htm#hyperforce-migration).

Tableau Cloud enregistre la journalisation des événements dans des fichiers texte JSON pour l’activité du locataire et du site. Votre édition de licence détermine comment vous pouvez accéder aux fichiers de journalisation, leur fréquence de mise à jour et la durée de rétention des données. Pour plus d’informations, consultez [Fréquence de mise à jour des événements et conservation des données](#update-frequency-and-data-retention).

Utilisez ces fichiers de journalisations pour :

- **Affichage et analyse des données d’événement :** Accédez aux données d’événement détaillées pour Tableau Cloud, capturez les informations de conformité et suivez les activités de vos locataires et sites. Tous les événements incluent un horodatage et l’ID de l’acteur, et le cas échéant, l’ID du contenu concerné.
- **Audit des modifications des autorisations :** Suivi et audit des modifications des autorisations, telles que l’ajout ou la suppression d’utilisateurs d’un groupe, le déplacement de contenu entre des projets et la modification explicite des autorisations de contenu. C’est essentiel pour la mise en œuvre de contrôles robustes à des fins de conformité.
- **Compléter Admin Insights :** Améliorez les informations fournies par Admin Insights et par les vues administratives pour suivre l’activité du site et les métriques d’utilisation. Vous pouvez intégrer les données du journal d’activité à des outils de surveillance, tels que Splunk ou Amazon EventBridge, pour interroger les champs du journal et répondre à des questions portant, par exemple, sur les 10 dernières actions effectuées par un utilisateur, la dernière personne ayant effectué un événement sur le contenu et la dernière action effectuée sur le contenu. Les données du journal d’activité peuvent également être importées dans des entrepôts de données dans le nuage à des fins d’analyse, tels que Snowflake, Data Bridge et Google BigQuery.

Si vous disposez d’une licence Tableau Enterprise ou Tableau+, vous pouvez également accéder aux instantanés d’entité via l’API REST de Tableau Cloud Manager. Il s’agit d’un type de données distinct qui capture l’état complet du contenu, des utilisateurs et des relations de votre site à un moment donné. Les instantanés d’entité ne sont pas accessibles via l’intégration S3 du journal d’activité. Pour plus d’informations, consultez [Utiliser des instantanés d’entité](https://help.tableau.com/current/online/fr-ca/activity_log_entity_snapshots.htm).

## Accès aux événements du journal d’activité

Avant de vous lancer dans le journal d’activité, il est important de comprendre les différents types d’événements dans Tableau Cloud et comment y accéder.

### Événements de locataire

Les événements de locataire enregistrent les modifications qui se produisent dans Tableau Cloud Manager (TCM). Il s’agit notamment d’activités telles que l’attribution de rôles sur le site aux utilisateurs, la modification des limites de capacité des rôles sur le site et la surveillance de l’utilisation de licences sur les différents sites. Les utilisateurs disposant d’un rôle d’administrateur Cloud peuvent accéder aux événements de locataire à l’aide des méthodes de données de la plateforme dans l’API REST de TCM. Pour plus d’informations, consultez [Données de la plateforme](https://help.tableau.com/current/api/cloud-manager/fr-ca/docs/platform_data.html) dans la documentation de référence de l’API REST de TCM.

Pour obtenir une liste complète des événements de locataire, consultez [Référence du type d’événement de locataire du fichier journal d’activité](https://help.tableau.com/current/online/fr-ca/activity_log_tenant_schema.htm).

### Événements de site

Les événements de site enregistrent les modifications qui se produisent dans les sites Tableau. Il s’agit notamment d’activités telles que les réussites et les échecs de connexion, les modifications d’autorisation et les interactions des utilisateurs avec le contenu.

Vous pouvez obtenir les événements de site de deux manières :

- **API REST de TCM :** Utilisez les méthodes de données de la plateforme. Vous devez être administrateur Cloud pour utiliser cette API. Pour plus d’informations, consultez [Données de la plateforme](https://help.tableau.com/current/api/cloud-manager/fr-ca/docs/platform_data.html) dans la documentation de référence de l’API REST de TCM.
- **Amazon S3 :** Configurez le journal d’activité pour qu’il envoie les données journalisées dans un compartiment Amazon Simple Storage Service (S3) pour analyse. Pour plus d’informations, consultez [Configurer le fichier journal d’activité](https://help.tableau.com/current/online/fr-ca/activity_log_setup.htm).

Pour obtenir une liste complète des événements de site, consultez [Référence du type d’événement de site du journal d’activité](https://help.tableau.com/current/online/fr-ca/activity_log_schema.htm).

## Fréquence de mise à jour des événements et conservation des données

Selon l’édition de votre licence, il existe différentes valeurs pour la fréquence de mise à jour du journal et la rétention des données.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tableau (par défaut)</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Advanced Management, Tableau Enterprise et Tableau+</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Méthode d’accès</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API REST de Tableau Cloud Manager</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>API REST de Tableau Cloud Manager</p><p>Compartiment Amazon S3 géré par le client</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Fréquence de mise à jour</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1&nbsp;jour*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Moins de 15&nbsp;minutes</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Conservation des données</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14&nbsp;jours</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>365&nbsp;jours</p><ul><li><p>La rétention des données pour les méthodes de données de la plateforme API REST de TCM a commencé le 2&nbsp;décembre&nbsp;2025. Si vous passez d’une édition de licence Tableau à une licence Enterprise ou Tableau+, vous aurez accès jusqu’à 365&nbsp;jours de données historiques.</p></li><li><p>Pour Amazon&nbsp;S3, la rétention des données est déterminée en fonction de la configuration du cycle de vie&nbsp;S3 de votre compartiment. Pour plus d’informations, consultez <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/how-to-set-lifecycle-configuration-intro.html" target="_blank">Définition d’une configuration de cycle de vie S3 sur un compartiment</a> dans l’aide d’AWS.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr></tbody></table>

**\*Remarque :** Les journaux sont regroupés quotidiennement et arrivent généralement quelques heures après minuit pour l’activité de la veille. L’heure à laquelle ils sont disponibles dépend du fuseau horaire local du pod de votre site. Par exemple, dans le cas d’un site hébergé sur prod-useast-a, les fichiers de journalisation seraient disponibles en fonction de l’heure de l’Est.

## Autres articles de cette section