---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c71864ae14cab923110e5b67a04b4220bcf25199f8df7e053ab88d39cb26cd95
title: Prise en main de Tableau+ Bundle
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_tab_plus_get-started.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_tab_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c269a6b42d75f43a6b50072850428cd1962c319f95999512a3cf8ce13a6bb07
description: Get started with Tableau+ Bundle features.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Prise en main de Tableau+ Bundle

Tableau+ Bundle est un package complet conçu pour l’adoption complète de l’analytique agentique en libre-service dans Tableau Cloud et Tableau Next. Il comprend des fonctionnalités supérieures adaptées aux déploiements plus importants ou plus complexes, comme les versions préliminaires et une limite de 50 sites, des fonctionnalités d’IA premium comme Tableau Agent et Premier Success pour Tableau Cloud. Avec Tableau+ Bundle, les clients ont également accès à la première plate-forme d’analytique agentique au monde, Tableau Next.

Tableau+ Bundle inclut certaines fonctionnalités qui nécessitent une configuration, et cette rubrique décrit ce que vous devez faire pour chacune d’entre elles. Certaines sont propres à Tableau+ Bundle tandis que d’autres sont partagées avec d’autres éditions de Tableau Cloud. Quelques-uns nécessitent une configuration dans Salesforce.

Les premières étapes dépendent du type de client que vous êtes :

- Nouveaux clients Tableau
    
    En tant que nouveau client Tableau Cloud, il est conseillé de vous familiariser avec Tableau Cloud avant d’explorer les fonctionnalités uniques de Tableau+ Bundle. Consultez [Démarrer](https://help.tableau.com/current/online/fr-fr/to_get_started.htm) et [À propos de Tableau+ Bundle](https://help.tableau.com/current/online/fr-fr/to_tab_plus_features.htm) pour commencer, puis suivez les étapes de configuration ci-dessous.
- Clients Tableau Cloud existants
    
    Les clients existants de Tableau Cloud qui effectuent une mise à niveau vers Tableau+ Bundle n’ont pas grand-chose à faire en termes de « migration ». Vous conservez vos sites existants (il n’est pas nécessaire de les « migrer »), mais certaines fonctionnalités uniques de Tableau+ Bundle exigent quelques opérations de configuration.

## Configurer Tableau Cloud et Salesforce pour les fonctionnalités Tableau+ Bundle

Pour pouvoir utiliser ces fonctionnalités Tableau+ Bundle, vous devez d’abord les configurer :

- **Tableau Pulse** : [Configurer votre site pour Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm) (**Remarque :** veillez à activer les résumés Tableau Pulse des métriques essentielles, lesquelles sont décrites dans la même rubrique, ici : [IA dans Tableau pour Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#tableau-ai).)
- **Agent Tableau** dans Prep, Catalog et la création Web : [Activer l’IA dans votre site Tableau Cloud](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm) pour activer Tableau Agent.
    
    Une configuration est nécessaire sur chaque site Tableau Cloud _et_ dans une organisation Salesforce où l’IA générative Einstein est configurée. Une instance Data 360 est également nécessaire.
    
    - Elle sera fournie aux clients Tableau+ Bundle qui n’en possèdent pas.
    - Dans le cadre de Tableau+ Bundle, une édition Enterprise ou une organisation Salesforce de niveau supérieur sera fournie aux utilisateurs qui n’en disposent pas.
- **Data 360** Configurez Data 360 en définissant un utilisateur administrateur et en activant Data 360 : [Étape 2 : Configurer un utilisateur Architecte Data Cloud](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm#setup_dc_permissions).

Les fonctionnalités suivantes ne sont pas propres à Tableau+ Bundle, mais fournissent des fonctionnalités supplémentaires importantes dans votre instance Tableau Cloud :

- **Data Management** : [À propos de Data Management](https://help.tableau.com/current/online/fr-fr/dm_overview.htm) (livré avec un bloc de ressources. Pour plus d’informations, consultez [Blocs de ressources](https://help.tableau.com/current/online/fr-fr/to_resource_blocks.htm)).
- **Advanced Management** : [À propos de Tableau Advanced Management sur Tableau Cloud](https://help.tableau.com/current/online/fr-fr/itm_intro.htm)
- **Tableau Cloud Manager (TCM)** : gérez plusieurs sites Tableau Cloud à l’aide de TCM. Les clients Tableau+ Bundle peuvent avoir jusqu’à 50 sites. Pour plus d’informations sur TCM, consultez [Utiliser Tableau Cloud Manager](https://help.tableau.com/current/online/fr-fr/cloud_manager_intro.htm).
- [Premier Success](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/) : tirez le meilleur parti de Tableau grâce à des conseils d’experts et à une assistance accélérée.
- [Formation en ligne](https://www.tableau.com/fr-fr/learn/training/elearning) : apprenez Tableau à votre rythme grâce à des cours en ligne à votre rythme.