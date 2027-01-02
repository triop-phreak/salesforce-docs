---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d9dda863153f675abcfba95ce4b7f82cae4629f7554e62810ee5ec32f39c006
title: Prise en main de Tableau Cloud+
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_tab_cloud_plus_get-started.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_tab_cloud_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4986c8359524f9ba0563b3d54dfff4c3e1b457a439bdf5a279ec653b0d1b808a
description: Get started with Tableau Cloud+ edition features.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Prise en main de l’édition Tableau Cloud+

L’édition Tableau Cloud+ est disponible pour Tableau Cloud. Elle est conçue sur mesure pour l’adoption totale de l’analytique en libre-service pilotée par l’IA. Elle comprend des fonctionnalités supérieures adaptées aux déploiements plus importants ou plus complexes, comme les fonctionnalités d’IA premium avec Tableau Agent, une limite de 50 sites, les versions préliminaires et Premier Success pour Tableau Cloud.

L’édition Tableau Cloud+ inclut certaines fonctionnalités qui nécessitent une configuration et cette rubrique décrit ce que vous devez faire pour chacune d’entre elles. Certaines sont propres à Tableau Cloud+ tandis que d’autres sont partagées avec d’autres éditions de Tableau Cloud. Quelques-uns nécessitent une configuration dans Salesforce.

Les premières étapes dépendent du type de client que vous êtes :

- Nouveaux clients Tableau
    
    Si vous êtes un nouveau client Tableau Cloud, il est conseillé de vous familiariser avec Tableau Cloud avant d’explorer les fonctionnalités uniques de l’édition Tableau Cloud+. Consultez [Démarrer](https://help.tableau.com/current/online/fr-fr/to_get_started.htm) et [À propos de l’édition Tableau Cloud+](https://help.tableau.com/current/online/fr-fr/to_tab_cloud_plus_features.htm) pour commencer, puis suivez les étapes de configuration ci-dessous.
- Clients Tableau Cloud existants
    
    Les clients existants de Tableau Cloud qui effectuent une mise à niveau vers Tableau Cloud+ n’ont pas grand-chose à faire en termes de « migration ». Vous conservez vos sites existants (il n’est pas nécessaire de les « migrer »), mais certaines fonctionnalités uniques de Tableau Cloud+ exigent quelques opérations de configuration.

## Configurer Tableau Cloud et Salesforce pour les fonctionnalités Tableau Cloud+

Pour pouvoir utiliser ces fonctionnalités Tableau Cloud+, vous devez d’abord les configurer :

- **Tableau Pulse** : [Configurer votre site pour Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm) (**Remarque :** veillez à activer les résumés Tableau Pulse des métriques essentielles, lesquelles sont décrites dans la même rubrique, ici : [IA dans Tableau pour Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#tableau-ai).)
- **Agent Tableau** dans Prep, Catalog et la création Web : [Activer l’IA dans votre site Tableau Cloud](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm) pour activer Tableau Agent.
    
    Une configuration est nécessaire sur chaque site Tableau Cloud _et_ dans une organisation Salesforce où l’IA générative Einstein est configurée. Une instance Data 360 est également nécessaire.
    
    - Elle sera fournie aux clients Tableau Cloud+ qui n’en possèdent pas.
    - Une édition Enterprise ou une organisation Salesforce de niveau supérieur sera fournie dans le cadre de la licence Tableau Cloud+ aux utilisateurs qui n’en disposent pas.
- **Data 360** Configurez Data 360 en définissant un utilisateur administrateur et en activant Data 360 : [Étape 2 : Configurer un utilisateur Architecte Data Cloud](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm#setup_dc_permissions).

Les fonctionnalités suivantes ne sont pas propres à Tableau Cloud+, mais fournissent des fonctionnalités supplémentaires importantes dans votre instance Tableau Cloud :

- **Data Management** : [À propos de Data Management](https://help.tableau.com/current/online/fr-fr/dm_overview.htm) (livré avec un bloc de ressources. Pour plus d’informations, consultez [Blocs de ressources](https://help.tableau.com/current/online/fr-fr/to_resource_blocks.htm)).
- **Advanced Management** : [À propos de Tableau Advanced Management sur Tableau Cloud](https://help.tableau.com/current/online/fr-fr/itm_intro.htm)
- **Tableau Cloud Manager** : gérez plusieurs sites Tableau Cloud à l’aide de TCM. Les clients Tableau Cloud+ obtiennent jusqu’à 50 sites. Pour plus d’informations sur TCM, consultez [Utiliser Tableau Cloud Manager](https://help.tableau.com/current/online/fr-fr/cloud_manager_intro.htm).
- [Premier Success](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/) : tirez le meilleur parti de Tableau grâce à des conseils d’experts et à une assistance accélérée.
- [Formation en ligne](https://www.tableau.com/fr-fr/learn/training/elearning) : apprenez Tableau à votre rythme grâce à des cours en ligne à votre rythme.