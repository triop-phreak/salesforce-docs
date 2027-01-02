---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 690c9d82bc4ce01841e5aba186c650e4a4b78c77acd04cdddf81fa39f1e2cae3
title: À propos de Advanced Management
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/itm_intro.md
canonical_url: https://help.tableau.com/current/online/fr-fr/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a69667100df632eac1364967584fdd2428f23ca86db2450df4b94eb1f512ac96
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# À propos de Tableau Advanced Management sur Tableau Cloud

**Important :** depuis le 16 septembre 2024, Advanced Management n’est plus disponible en tant qu’option de module complémentaire indépendant. Les fonctionnalités Advanced Management ne sont disponibles que si vous aviez acheté précédemment le module ou si vous achetez des éditions de licence spécifiques : Tableau Enterprise, Tableau Cloud+ ou Tableau+ Bundle (disponible pour Tableau Cloud), ou Tableau Enterprise ou Tableau Server+ (disponible pour Tableau Server).

Tableau Advanced Management est un ensemble de fonctionnalités conçues pour fournir des capacités de sécurité, de gestion et d’évolutivité améliorées pour votre déploiement Tableau Cloud.

## Licences Advanced Management

Advanced Management est concédé sous licence par déploiement dans Tableau Cloud, dans le cadre de Tableau Enterprise, Tableau Cloud+ ou Tableau+ Bundle.

- Advanced Management peut uniquement être utilisé avec un déploiement Tableau Cloud. Pour plus d’informations sur l’achat de Advanced Management pour un déploiement Tableau Cloud existant, contactez votre responsable de compte.
- Si Advanced Management a été supprimé ou désactivé pour votre déploiement, vous ne pourrez plus utiliser les fonctionnalités associées à Advanced Management.

## Tableau des fonctionnalités

Le tableau suivant énumère les fonctionnalités qui sont incluses avec Advanced Management :

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>Fonctionnalité</th><th>Description</th><th>Conditions d’utilisation de la fonctionnalité</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> permet de copier ou de migrer facilement un contenu entre des projets Tableau Server au sein de votre déploiement <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span>.<p>Pour plus d’informations, consultez <a href="https://help.tableau.com/current/online/fr-fr/cmt-intro.htm" class="xref">À propos de Tableau Content Migration Tool</a>.</p></td><td><ul><li>Vous devez installer <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> sur une version de Microsoft Windows prenant en charge .NET 4.6.1 (Windows 7 ou ultérieur, Windows Server 2008R2 ou ultérieur).</li></ul></td></tr><tr><td>Journal d’activité</td><td>Le journal d’activité enregistre les événements au niveau du locataire et du site pour permettre de mener un audit et une analyse approfondis. Selon l’événement que vous souhaitez consulter, vous pouvez accéder aux données du journal à l’aide de l’API REST de Tableau Cloud Manager (TCM) ou d’Amazon Simple Storage Service (S3). Les données sont mises à jour en moins de 15&nbsp;minutes et peuvent être conservées jusqu’à 365&nbsp;jours.<p>Pour plus d’informations, consultez <a href="https://help.tableau.com/current/online/fr-fr/activity_log_overview.htm" class="xref">Journal d’activité</a>.</p></td><td><ul><li><p>API REST TCM&nbsp;: nécessite un utilisateur Tableau avec un rôle d’administrateur cloud et un client capable d’effectuer des appels d’API. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/api/cloud-manager/fr-fr/index.html" target="_blank">Présentation de l’API REST TCM</a>.</p></li><li><p>Amazon&nbsp;S3&nbsp;: nécessite un compte Amazon Web Services (AWS), un compartiment Amazon&nbsp;S3 pour recevoir les données et une clé AWS Key Management Service. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/online/fr-fr/activity_log_setup.htm" class="xref">Configurer le journal d’activité</a>.</p></li></ul></td></tr><tr><td>Rétention des données Console Administrateur</td><td>Les sources de données Console Administrateur conservent jusqu’à 365&nbsp;jours de données de site.<p>Pour plus d’informations, consultez <a href="https://help.tableau.com/current/online/fr-fr/adminview_insights.htm" class="xref">Utiliser la Console Administrateur pour créer des vues personnalisées</a>.</p></td><td>&nbsp;</td></tr><tr><td>Clés de cryptage gérées par le client</td><td>Les clés de chiffrement gérées par le client vous offrent un niveau de sécurité supplémentaire en vous permettant de chiffrer les extraits de données de votre site avec une clé spécifique au site gérée par le client. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/online/fr-fr/to_customer_managed_encryption_keys.htm" class="xref">Clés de cryptage gérées par le client</a>.</td><td>&nbsp;</td></tr><tr><td>Augmentation de la capacité du site</td><td>Avec <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>, vous bénéficiez des augmentations de capacité suivantes pour vos sites sous licence&nbsp;:<ul><li>Stockage jusqu’à 5&nbsp;téraoctets (To)</li><li>Taille de fichier suggérée de 25&nbsp;gigaoctets (Go)</li></ul><p>Pour plus d’informations sur la capacité du site, consultez <a href="https://help.tableau.com/current/online/fr-fr/to_site_capacity.htm" class="xref">Capacité Tableau&nbsp;Cloud</a>.</p></td><td>&nbsp;</td></tr></tbody></table>

## Autres articles de cette section