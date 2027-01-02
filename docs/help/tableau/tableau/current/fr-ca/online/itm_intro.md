---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d1d04dcec190ff482867a6df18f798a2e2d9b036a8dd526fa8c01fb03dfa83e
title: À propos de Advanced Management
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/itm_intro.md
canonical_url: https://help.tableau.com/current/online/fr-ca/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 65e36ecf52baeab8ba6842f79e5804248334d8c2a9062ad8311551418fb995f3
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# À propos de Tableau Advanced Management sur Tableau Cloud

**Important :** À compter du 16 septembre 2024, Advanced Management ne sera plus vendu en tant qu’option complémentaire indépendante. Les fonctionnalités Advanced Management sont disponibles uniquement si vous avez déjà acheté Advanced Management ou si vous achetez certaines éditions de licence : Tableau Enterprise, Tableau Cloud+ ou l’offre groupée Tableau+ (disponible pour Tableau Cloud) ou Tableau Enterprise ou Tableau Server+ (disponible pour Tableau Server).

Tableau Advanced Management est un ensemble de fonctionnalités conçues pour fournir des fonctions de sécurité, de gestion et d’évolutivité améliorées pour votre déploiement Tableau Cloud.

## Octroi de licences Advanced Management

Advanced Management est concédé sous licence par déploiement dans Tableau Cloud dans le cadre de Tableau Enterprise, Tableau Cloud+ ou l’offre groupée Tableau+.

- Advanced Management ne peut être utilisé qu’avec un déploiement Tableau Cloud. Pour plus d’information sur l’achat de Advanced Management pour un déploiement Tableau Cloud existant, communiquez avec votre gestionnaire de compte.
- Si Advanced Management est supprimé ou désactivé pour votre déploiement, vous ne pourrez plus utiliser les fonctionnalités associées à Advanced Management.

## Tableau des fonctionnalités

Le tableau suivant énumère les fonctionnalités qui sont incluses dans Advanced Management :

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>Fonctionnalité</th><th>Description</th><th>Conditions d’utilisation de la fonctionnalité</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> permet de copier ou de migrer facilement un contenu entre des projets Tableau dans votre déploiement <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span>.<p>Pour plus d’information, consultez <a href="https://help.tableau.com/current/online/fr-ca/cmt-intro.htm" class="xref">À propos de Tableau Content Migration Tool</a>.</p></td><td><ul><li><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> doit être installé sur une version de Microsoft Windows prenant en charge NET&nbsp;4.6.1 (Windows&nbsp;7 ou supérieur, Windows Server 2008R2 ou supérieur).</li></ul></td></tr><tr><td>Journal d’activité.</td><td>Le journal d’activité enregistre les événements au niveau du locataire et du site pour un audit et une analyse approfondis. Selon l’événement que vous souhaitez consulter, les données du journal sont accessibles à l’aide de l’API REST de Tableau Cloud Manager (TCM) ou d’Amazon Simple Storage Service (S3). Les données sont mises à jour en moins de 15&nbsp;minutes et sont conservées jusqu’à 365 jours.<p>Pour plus d’informations, consultez <a href="https://help.tableau.com/current/online/fr-ca/activity_log_overview.htm" class="xref">Journal d’activité</a>.</p></td><td><ul><li><p>API REST TCM&nbsp;: nécessite un utilisateur Tableau avec un rôle d’administrateur de nuage et un client capable d’effectuer des appels d’API. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/api/cloud-manager/fr-ca/index.html" target="_blank">Présentation de l’API REST TCM</a>.</p></li><li><p>Amazon&nbsp;S3 : nécessite un compte Amazon Web Services (AWS), un compartiment Amazon&nbsp;S3 pour recevoir les données et une clé AWS Key Management Service. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/online/fr-ca/activity_log_setup.htm" class="xref">Configurer le fichier journal d’activité</a>.</p></li></ul></td></tr><tr><td>Conservation des données Admin Insights</td><td>Les sources de données Admin Insights conservent jusqu’à 365&nbsp;jours de données sur le site.<p>Pour plus d’informations, consultez <a href="https://help.tableau.com/current/online/fr-ca/adminview_insights.htm" class="xref">Utiliser Admin Insights pour créer des vues personnalisées</a>.</p></td><td>&nbsp;</td></tr><tr><td>Clés de chiffrement gérées par le client</td><td>Les clés de chiffrement gérées par le client vous offrent un niveau de sécurité supplémentaire en vous permettant de chiffrer les extraits de données de votre site avec une clé spécifique au site gérée par le client. Pour plus d’information, consultez <a href="https://help.tableau.com/current/online/fr-ca/to_customer_managed_encryption_keys.htm" class="xref">Clés de chiffrement gérées par le client</a>.</td><td>&nbsp;</td></tr><tr><td>Capacité accrue du site</td><td>Avec <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>, vous bénéficiez des augmentations de capacité suivantes pour vos sites sous licence&nbsp;:<ul><li>Stockage jusqu’à 5&nbsp;téraoctets (To)</li><li>Taille de fichier recommandée&nbsp;: 25&nbsp;gigaoctets (Go)</li></ul><p>Pour plus d’informations sur la capacité du site, consultez <a href="https://help.tableau.com/current/online/fr-ca/to_site_capacity.htm" class="xref">Capacité de Tableau Cloud</a>.</p></td><td>&nbsp;</td></tr></tbody></table>

## Autres articles de cette section