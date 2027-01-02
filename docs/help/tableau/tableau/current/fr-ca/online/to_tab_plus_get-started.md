---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76241924d07aeabf2e769bfdcc83c9fd774d1a2525a0b64c8e4c41d19cc6d09a
title: Prise en main de Tableau+ Bundle
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/to_tab_plus_get-started.md
canonical_url: https://help.tableau.com/current/online/fr-ca/to_tab_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b2b662c93e56e991af1853625a4362593f8b3eab0e3f93aeab14721a58e9b606
description: Get started with Tableau+ Bundle features.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Prise en main de Tableau+ Bundle

Tableau+ Bundle est un ensemble complet conçu pour l’adoption en continu de l’analyse agentique en libre-service dans Tableau Cloud et Tableau Next. Elle comprend des fonctionnalités supérieures adaptées aux déploiements plus importants ou plus complexes, comme les préversions et une limite de 50 sites, des fonctionnalités d’IA de pointe comme Tableau Agent et Premier Success pour Tableau Cloud. Avec Tableau+ Bundle, les clients ont également accès à la première plateforme d’analyse agentique au monde, Tableau Next

Tableau+ Bundle inclut certaines fonctionnalités qui nécessitent une configuration, et cette rubrique décrit la marche à suivre pour chacune d’entre elles. Certaines sont propres à Tableau+ Bundle, tandis que d’autres sont partagées avec d’autres éditions de Tableau Cloud. Certaines doivent être configurées dans Salesforce.

Les premières étapes dépendent du type de client que vous êtes :

- Nouveaux clients Tableau
    
    En tant que nouveau client Tableau Cloud, vous devez vous familiariser avec Tableau Cloud avant d’explorer les fonctionnalités exclusives de Tableau+ Bundle. Consultez [Prise en main](https://help.tableau.com/current/online/fr-ca/to_get_started.htm) et [À propos de Tableau+ Bundle](https://help.tableau.com/current/online/fr-ca/to_tab_plus_features.htm) pour commencer, puis suivez les étapes de configuration ci-dessous.
- Clients Tableau Cloud existants
    
    Pour les clients actuels de Tableau Cloud qui passent à Tableau+ Bundle, la « migration » ne demande presque aucune intervention. Vos sites existants sont préservés (il n’est pas nécessaire de les « migrer »), mais certaines fonctionnalités exclusives de Tableau+ Bundle doivent être configurées.

## Configurer Tableau Cloud et Salesforce pour les fonctionnalités Tableau+ Bundle

Vous devez d’abord configurer ces fonctionnalités Tableau+ Bundle pour pouvoir les utiliser :

- **Tableau Pulse** : [Configurer votre site pour Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm) (**Remarque :** Assurez-vous d’activer les résumés des métriques essentielles Tableau Pulse, qui sont décrits dans la même rubrique, ici : [IA dans Tableau pour Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#tableau-ai).)
- **Tableau Agent** dans Prep, Catalog et la création Web : [Activer l’IA dans votre site Tableau Cloud](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm) pour activer Tableau Agent.
    
    Il nécessite d’être configuré sur chaque site Tableau Cloud _et_ dans une organisation Salesforce où l’IA générative Einstein est configurée. Il nécessite également une instance Data 360.
    
    - Une instance Data 360 est fournie aux clients de Tableau+ Bundle qui n’en possèdent pas.
    - Les utilisateurs ne disposant pas d’une organisation Salesforce de niveau édition Enterprise ou supérieure s’en verront attribuer une dans le cadre de Tableau+ Bundle.
- **Data 360** Configurez Data 360 en définissant un utilisateur administrateur et en activant Data 360 sur : [Étape 2 : Configurer un utilisateur Architecte Data Cloud](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm#setup_dc_permissions).

Les fonctionnalités suivantes ne sont pas propres à Tableau+ Bundle, mais fournissent des fonctionnalités supplémentaires importantes dans votre instance Tableau Cloud :

- **Gestion des données** : [À propos de Gestion des données](https://help.tableau.com/current/online/fr-ca/dm_overview.htm) (livré avec un bloc de ressources. Pour plus d’informations, consultez [Blocs de ressources](https://help.tableau.com/current/online/fr-ca/to_resource_blocks.htm)).
- **Advanced Management** : [À propos de Tableau Advanced Management sur Tableau Cloud](https://help.tableau.com/current/online/fr-ca/itm_intro.htm)
- **Tableau Cloud Manager (TCM)** : Gérez plusieurs sites Tableau Cloud à l’aide de TCM. Les clients de Tableau+ Bundle obtiennent jusqu’à 50 sites. Pour plus de détails sur l’utilisation de TMC, consultez [Utiliser Tableau Cloud Manager](https://help.tableau.com/current/online/fr-ca/cloud_manager_intro.htm).
- [Premier succès](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/) : Tirez pleinement parti de Tableau grâce à des conseils d’experts et à une assistance accélérée.
- [Apprentissage en ligne](https://www.tableau.com/fr-ca/learn/training/elearning) : Apprenez Tableau à votre rythme grâce à des cours en ligne individualisés.