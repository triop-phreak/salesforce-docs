---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 407b919ff1fdf45386c004798abecd85428940bd708106f7b3e17c085a316277
title: Publication avec Data Connect
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/data_connect_publish.md
canonical_url: https://help.tableau.com/current/online/fr-ca/data_connect_publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a294ce3ef82fbcbbe9563da4b368d6750982c407b9b7bf5f902513f7c29689e2
description: Publish and query private data with Data Connect, including query error troubleshooting.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Publication avec Data Connect

Depuis septembre 2025, Tableau Data Connect n’est plus disponible pour les nouveaux déploiements. Nous recommandons aux clients existants de migrer leur déploiement Data Connect vers [Private Connect](https://help.tableau.com/current/online/fr-ca/private_connect_migrate_from_bridge.htm) ou [Tableau Bridge](https://help.tableau.com/current/online/fr-ca/data_fresh_sync_section.htm). Data Connect sera retiré prochainement.

Data Connect est un produit géré par les administrateurs de site. Mais il peut traiter les requêtes de tous les utilisateurs sur un site Tableau Cloud. Les utilisateurs Creator qui publient du contenu devront considérer certains éléments lorsqu’ils se connectent aux données du réseau privé en utilisant Data Connect. Ces éléments sont décrits ci-dessous. Les Explorer et Viewer utiliseront Data Connect, mais ne sauront généralement pas s’il est utilisé ou non.

## Connectivité de la base de données

Data Connect déploie le client Bridge qui gère les requêtes de base de données. Les clients Bridge utilisés dans Data Connect sont des déploiements individuels de Tableau Bridge sous Linux pour les conteneurs. Par conséquent, Data Connect prend en charge tous les connecteurs de base de données et tous les modes d’authentification de base de données pris en charge par Tableau Bridge sous Linux pour les conteneurs. Pour plus de détails, consultez [Connectivité avec Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_local_data.htm).

Data Connect prend en charge les sources de données en direct et de l’extrait.

Data Connect prend uniquement en charge les pilotes de base de données conçus pour Linux. Les pilotes doivent être inclus dans l’image de base que les administrateurs de site configurent lors de la configuration de Data Connect.

## Utilisation de Data Connect pour interroger des données privées

Les utilisateurs Creator qui doivent se connecter aux données d’un réseau privé avec Data Connect [suivent le même processus de connexion aux données](https://help.tableau.com/current/pro/desktop/fr-ca/basicconnectoverview.htm) avec Tableau Desktop et de publication sur Tableau Cloud. Deux étapes supplémentaires sont nécessaires pour conserver ces données à jour avec Data Connect :

- Lors de la configuration de Data Connect, les administrateurs de site créent des pools. Les pools définissent les domaines de base de données qui utiliseront Data Connect. Les requêtes adressées à ce domaine de base de données sont envoyées au client Bridge de Data Connect.
- (Sources de données publiées uniquement) Les propriétaires de sources de données doivent effectuer une action supplémentaire pour chaque source de données une fois publiée sur Tableau Cloud pour utiliser Data Connect.

Une fois qu’une source de données est publiée, vous pouvez effectuer le renouvellement des identifiants de cette source de données et mettre à jour d’autres aspects des informations de connexion. Consultez la section [Mettre à jour les données de connexion Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_client_settings.htm).

- **Utilisation de sources de données intégrées** : Data Connect prend en charge l’interrogation des sources de données intégrées. L’utilisation de sources de données publiées pour développer les sources de données centralisées présente de nombreux avantages. Pour plus d’informations, consultez [Utilisation de sources de données intégrées](https://help.tableau.com/current/online/fr-ca/to_bridge_eds.htm).
- **Configuration des programmes d’actualisation** : Data Connect vous permet de programmer régulièrement des actualisations des données de l’extrait. Consultez la section [Configurer une programmation d’actualisation de réseau privé](https://help.tableau.com/current/online/fr-ca/to_sync_schedule.htm)
- **Gestion des alertes par courriel** : Si cette option est activée par votre administrateur de site, vous recevrez des alertes par courriel concernant les échecs d’actualisation pour toutes les sources de données que vous possédez. Lorsque les actualisations de vos sources de données sont gérées par Data Connect, le type d’alertes que vous recevez, le moment où vous les recevez et les alertes que vous pouvez configurer diffèrent des alertes Tableau Cloud. Consultez [Gérer les alertes par courriel pour Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_eds.htm).

## Résolution des erreurs provenant de requêtes individuelles

Les tâches individuelles sont gérées par le client Bridge de Data Connect. Pour déterminer la cause sous-jacente, les étapes requises pour la résolution des problèmes dépendront du scénario utilisateur.

Les administrateurs de site ont accès aux données sur toutes les tâches d’actualisation gérées par Data Connect. Pour plus d’informations sur l’accès à ces données, consultez [Surveillance de l’intégrité des requêtes Data Connect](https://help.tableau.com/current/online/fr-ca/data_connect_admin.htm#Monitori).

La source de données Performances des tâches d’Admin Insights permet notamment d’identifier si des problèmes se produisent fréquemment sur la même base de données ou sur le même agent Data Connect.

Si un nœud devient défectueux, les clients Bridge et les requêtes qu’ils exécutent peuvent échouer. Pour résoudre les problèmes d’intégrité des nœuds, consultez [Résolution des problèmes d’initialisation et d’intégrité du service](https://help.tableau.com/current/online/fr-ca/data_connect_admin.htm#Troubles).

### Erreurs des requêtes en direct

Des erreurs de requêtes en direct surviennent lorsqu’un utilisateur ouvre un tableau de bord comportant une source de données en direct configurée pour utiliser Data Connect. Ces erreurs indiquent qu’il y a un problème au niveau de la connexion à la base de données. Pour les étapes de résolution de problèmes les plus courants, consultez [Identifier les causes des problèmes liés aux requêtes en direct](https://help.tableau.com/current/online/fr-ca/to_bridge_troubleshoot.htm#livequery).

### Échecs des actualisations d’extraits

Les propriétaires de sources de données sont avisés par courriel si une actualisation d’extrait échoue. Ces notifications par courriel contiennent des messages d’erreur qui peuvent aider à résoudre le problème. Pour plus d’informations sur la manière dont les propriétaires de sources de données peuvent résoudre les problèmes liés à leurs tâches, consultez [Identifier les causes des problèmes liés aux actualisations programmées](https://help.tableau.com/current/online/fr-ca/to_bridge_troubleshoot.htm#refresh).