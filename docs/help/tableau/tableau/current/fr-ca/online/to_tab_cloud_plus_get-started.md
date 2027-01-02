---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a43ebf4da7cecc9f279319958b557bc01172973ad5eddef5e86d4831c7eb43ab
title: Prise en main de Tableau Cloud+
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/to_tab_cloud_plus_get-started.md
canonical_url: https://help.tableau.com/current/online/fr-ca/to_tab_cloud_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19e9e33fa27ed37a4ebe91abfc407165502c8418c772a295add063ab4473e170
description: Get started with Tableau Cloud+ edition features.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Prise en main de l’édition Tableau Cloud+

L’édition Tableau Cloud+ est disponible avec Tableau Cloud. Elle est conçue pour l’adoption intégrale d’analyses en libre-service basées sur l’IA. Elle comprend des fonctionnalités haut de gamme adaptées aux déploiements plus importants ou plus complexes, comme les fonctionnalités haut de gamme d’IA avec Tableau Agent, une limite de 50 sites, l’accès aux versions préliminaires et Premier Success pour Tableau Cloud.

L’édition Tableau Cloud+ inclut certaines fonctionnalités qui nécessitent une configuration, et cette rubrique décrit ce qu’il faut faire pour chacune d’entre elles. Certaines sont propres à Tableau Cloud+ tandis que d’autres sont disponibles dans d’autres éditions de Tableau Cloud. Certaines doivent être configurées dans Salesforce.

Les premières étapes dépendent du type de client que vous êtes :

- Nouveaux clients Tableau
    
    En tant que nouveau client Tableau Cloud, vous devez vous familiariser avec Tableau Cloud avant d’explorer les fonctionnalités exclusives de l’édition Tableau Cloud+. Consultez [Prise en main](https://help.tableau.com/current/online/fr-ca/to_get_started.htm) et [À propos de l’édition Tableau Cloud+](https://help.tableau.com/current/online/fr-ca/to_tab_cloud_plus_features.htm) pour commencer, puis effectuez les étapes de configuration ci-dessous.
- Clients Tableau Cloud existants
    
    Les clients Tableau Cloud existants qui effectuent une mise à niveau vers Tableau Cloud+ fourniront peu d’efforts en matière de « migration ». Vos sites existants sont préservés (il n’est pas nécessaire de les « migrer »), mais certaines fonctionnalités exclusives de Tableau Cloud+ doivent être configurées.

## Configurer les fonctionnalités Tableau Cloud+ pour Tableau Cloud et Salesforce

Ces fonctionnalités Tableau Cloud+ doivent être configurées avant de pouvoir les utiliser :

- **Tableau Pulse** : [Configurer votre site pour Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm) (**Remarque :** Assurez-vous d’activer les résumés des métriques essentielles Tableau Pulse, qui sont décrits dans la même rubrique, ici : [IA dans Tableau pour Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#tableau-ai).)
- **Tableau Agent** dans Prep, Catalog et la création Web : [Activer l’IA dans votre site Tableau Cloud](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm) pour activer Tableau Agent.
    
    Il nécessite d’être configuré sur chaque site Tableau Cloud _et_ dans une organisation Salesforce où l’IA générative Einstein est configurée. Il nécessite également une instance Data 360.
    
    - Une instance Data 360 est fournie aux clients Tableau Cloud+ qui n’en possèdent pas.
    - Les utilisateurs ne disposant pas d’une édition Enterprise ou d’un compte Salesforce org supérieur bénéficieront de cet accès dans le cadre de la licence Tableau Cloud+.
- **Data 360** Configurez Data 360 en définissant un utilisateur administrateur et en activant Data 360 sur : [Étape 2 : Configurer un utilisateur Architecte Data Cloud](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm#setup_dc_permissions).

Les fonctionnalités suivantes ne sont pas propres à Tableau Cloud+, mais fournissent des fonctionnalités supplémentaires importantes dans votre instance Tableau Cloud :

- **Gestion des données** : [À propos de Gestion des données](https://help.tableau.com/current/online/fr-ca/dm_overview.htm) (livré avec un bloc de ressources. Pour plus d’informations, consultez [Blocs de ressources](https://help.tableau.com/current/online/fr-ca/to_resource_blocks.htm)).
- **Advanced Management** : [À propos de Tableau Advanced Management sur Tableau Cloud](https://help.tableau.com/current/online/fr-ca/itm_intro.htm)
- **Tableau Cloud Manager** : Gérez plusieurs sites Tableau Cloud à l’aide de TCM. Les clients Tableau Cloud+ obtiennent jusqu’à 50 sites. Pour plus de détails sur l’utilisation de TMC, consultez [Utiliser Tableau Cloud Manager](https://help.tableau.com/current/online/fr-ca/cloud_manager_intro.htm).
- [Premier succès](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/) : Tirez pleinement parti de Tableau grâce à des conseils d’experts et à une assistance accélérée.
- [Apprentissage en ligne](https://www.tableau.com/fr-ca/learn/training/elearning) : Apprenez Tableau à votre rythme grâce à des cours en ligne individualisés.