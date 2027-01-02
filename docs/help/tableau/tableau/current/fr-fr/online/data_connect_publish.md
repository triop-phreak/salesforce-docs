---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9919110feca2da1b9263622ce190c75f2a23240538ecb986a46af6cc00d00af
title: Publier avec Data Connect
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/data_connect_publish.md
canonical_url: https://help.tableau.com/current/online/fr-fr/data_connect_publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f1be768912ca0ccce0ba51b68bdbe38c016f910584018739067389a2984b2f8
description: Publish and query private data with Data Connect, including query error troubleshooting.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Publier avec Data Connect

Depuis septembre 2025, Tableau Data Connect n’est plus disponible pour les nouveaux déploiements. Nous recommandons aux clients existants de migrer leur déploiement Data Connect vers [Connexion privée](https://help.tableau.com/current/online/fr-fr/private_connect_migrate_from_bridge.htm) ou [Tableau Bridge](https://help.tableau.com/current/online/fr-fr/data_fresh_sync_section.htm). Data Connect sera supprimé prochainement.

Data Connect est un produit géré par les administrateurs de site. Il peut toutefois répondre aux requêtes de tous les utilisateurs sur un site Tableau Cloud. Les utilisateurs de type Creator qui publient un contenu devront garder quelques points à l’esprit lors de la connexion aux données du réseau privé à l’aide de Data Connect. Ces points sont décrits ci-dessous. Les utilisateurs de type Explorer et Viewer utiliseront Data Connect, mais ne sauront généralement pas s’il est utilisé ou non.

## Connectivité de la base de données

Data Connect déploie le client Bridge qui gère les requêtes des bases de données. Les clients Bridge utilisés dans Data Connect sont des déploiements individuels de Tableau Bridge sur Linux pour les conteneurs. Par conséquent, Data Connect prend en charge tous les connecteurs de base de données et modèles d’authentification de base de données compatibles avec Tableau Bridge sur Linux pour les conteneurs. Pour plus de détails, voir [Connectivité avec Bridge](https://help.tableau.com/current/online/fr-fr/to_sync_local_data.htm).

Data Connect prend en charge les sources de données en direct et d’extrait.

Data Connect prend uniquement en charge les pilotes de base de données conçus pour Linux. Les pilotes doivent être inclus dans l’image de base que les administrateurs du site configurent lors du paramétrage de Data Connect.

## Utilisation de Data Connect pour interroger des données privées

Les utilisateurs de type Creator qui ont besoin de se connecter aux données d’un réseau privé avec Data Connect [suivent le même processus de connexion aux données](https://help.tableau.com/current/pro/desktop/fr-fr/basicconnectoverview.htm) avec Tableau Desktop et de publication sur Tableau Cloud. Deux étapes supplémentaires sont nécessaires pour garder ces données à jour avec Data Connect :

- Lors de la configuration de Data Connect, les administrateurs de site créent des pools. Les pools définissent les domaines de base de données qui utiliseront Data Connect. Les requêtes adressées à ce domaine de base de données sont envoyées au client Data Connect Bridge.
- (Sources de données publiées uniquement) Les propriétaires de sources de données doivent effectuer une action supplémentaire pour chaque source de données après l’avoir publiée sur Tableau Cloud pour utiliser Data Connect.

Une fois qu’une source de données est publiée, vous pouvez effectuer une rotation des identifiants de cette source de données et mettre à jour d’autres aspects des informations de connexion. Consultez [Mettre à jour les informations de connexion Bridge](https://help.tableau.com/current/online/fr-fr/to_sync_client_settings.htm).

- **Utilisation de sources de données intégrées** : Data Connect prend en charge l’interrogation des sources de données intégrées. L’utilisation de sources de données publiées pour faire évoluer les sources de données centralisées présente de nombreux avantages. Pour plus d’informations, consultez [Utilisation de sources de données intégrées](https://help.tableau.com/current/online/fr-fr/to_bridge_eds.htm).
- **Configuration des programmations d’actualisation** : Data Connect vous permet de programmer régulièrement des actualisations des données d’extraits. Consultez [Configurer une programmation d’actualisation de réseau privé](https://help.tableau.com/current/online/fr-fr/to_sync_schedule.htm).
- **Gestion des alertes e-mail** : si l’option est activée par votre administrateur de site, vous recevrez des alertes e-mail concernant les échecs d’actualisation pour toutes les sources de données dont vous êtes propriétaire. Lorsque les actualisations de vos sources de données sont gérées par Data Connect, le type d’alertes que vous recevez, le moment où vous les recevez et les alertes que vous pouvez configurer diffèrent des alertes Tableau Cloud. Consultez [Gérer les alertes e-mail pour Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_eds.htm).

## Résolution des erreurs provenant de requêtes individuelles

Les travaux individuels sont gérés par le client Data Connect Bridge. Pour déterminer la cause sous-jacente, les étapes de dépannage requises dépendront du scénario utilisateur.

Les administrateurs de site ont accès aux données sur tous les travaux d’actualisation gérés par Data Connect. Pour plus d’informations sur l’accès à ces données, consultez [Surveillance de l’intégrité des requêtes Data Connect](https://help.tableau.com/current/online/fr-fr/data_connect_admin.htm#Monitori).

La source de données Performances des travaux de la Console Administrateur est particulièrement utile pour identifier si des problèmes se produisent fréquemment sur la même base de données ou sur le même agent Data Connect.

Dans le cas où un nœud devient défectueux, les clients Bridge et les requêtes qu’ils exécutent peuvent échouer. Pour résoudre les problèmes d’intégrité des nœuds, consultez [Dépannage de l’initialisation et de l’intégrité du service](https://help.tableau.com/current/online/fr-fr/data_connect_admin.htm#Troubles).

### Erreurs des requêtes en direct

Des erreurs des requêtes en direct surviennent lorsqu’un utilisateur ouvre un tableau de bord avec une source de données en direct configurée pour utiliser Data Connect. Ces erreurs indiquent qu’il y a un problème avec la connexion à la base de données. Pour les étapes courantes de résolution du problème, consultez [Identifier les causes des problèmes des requêtes en direct](https://help.tableau.com/current/online/fr-fr/to_bridge_troubleshoot.htm#livequery).

### Échecs des actualisations d’extraits

Les propriétaires de sources de données reçoivent des notifications par e-mail en cas d’échec d’une actualisation d’extrait. Ces notifications par e-mail contiennent des messages d’erreur qui peuvent aider à résoudre le problème. Pour plus d’informations sur la manière dont les propriétaires de sources de données peuvent résoudre les problèmes liés à leurs travaux, consultez [Identifier les causes des problèmes des actualisations programmées](https://help.tableau.com/current/online/fr-fr/to_bridge_troubleshoot.htm#refresh).