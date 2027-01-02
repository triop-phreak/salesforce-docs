---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 208d61a263e1af760b62102470bc9a2c3fdd9efe8bb0a64f40e4efdc5d7dbf5a
title: Tableau Prep Conductor
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/prep_publishserver_overview.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/prep_publishserver_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b7aab68fca8ae2abc20018555f7f29c0fbd0df8a0edd873fa25c74b30e23c1a
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Server.
products:
  - Tableau Prep
  - Tableau Server
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Tableau Prep Conductor

Tableau Prep Conductor vous permet de tirer parti des fonctionnalités de programmation et de suivi disponibles dans Tableau Server pour exécuter vos flux automatiquement de manière à mettre à jour la sortie de flux. Tableau Prep Conductor fait partie de Tableau Data Management introduit dans Tableau Server version 2019.1. Vous devez l’activer pour programmer l’exécution de vos flux.

Pour plus d’informations sur le processus Tableau Prep Conductor sur Tableau Server, consultez [Tableau Prep Conductor](https://help.tableau.com/current/server-linux/fr-fr/server_process_prep_conductor.htm).

**Remarque** : depuis la version 2020.4, la licence Data Management est requise pour exécuter des flux de manière programmée et lors de l’utilisation de l’API REST pour exécuter des flux.  
Vous n’avez pas besoin du module Data Management pour publier des flux et les exécuter manuellement sur le web, et en tant que Creator, créer et modifier des flux directement sur votre serveur.  

Les flux créés dans Tableau Prep Builder doivent être publiés sur Tableau Server avant que leur exécution puisse être programmée.

Les flux de publication sont similaires à la publication de sources de données et de classeurs avec Tableau Desktop. Vous pouvez compresser des fichiers avec le flux ou spécifier une connexion directe aux sources de données pour mettre à jour l’entrée de flux à mesure que les données changent. Si votre flux se connecte à des bases de données, spécifiez le type d’authentification et définissez les informations d’identification permettant d’accéder aux données.

Vous pouvez également publier un flux pour le partager avec d’autres utilisateurs ou pour continuer à le modifier sur le Web. Par exemple, publiez un flux incomplet dans Tableau Server puis ouvrez le flux sur le Web en mode de modification pour continuer à travailler dessus. Vous pouvez également créer un flux avec uniquement des étapes des données entrantes (correctement configurées) et le partager avec des collègues qui peuvent ensuite télécharger le flux sur leurs ordinateurs, puis créer et publier leurs propres flux.

Pour que les flux s’exécutent, ils doivent inclure des étapes de sortie et ne comporter aucune erreur ni fonctionnalité incompatible. Pour plus d’informations sur la publication d’un flux, consultez [Publier un flux sur Tableau Server ou Tableau Cloud](https://help.tableau.com/current/prep/fr-fr/prep_conductor_publish_flow.htm). Pour plus d’informations sur l’incompatibilité, consultez [Compatibilité des versions avec Tableau Prep](https://help.tableau.com/current/prep/fr-fr/prep_conductor_compatibility.htm).

Vous pouvez facilement effectuer un suivi de l’intégrité de vos flux. Si un flux ne s’exécute pas en raison d’erreurs, par exemple un calcul non valide ou l’échec d’une connexion, vous pouvez corriger l’erreur directement dans Tableau Server. Vous pouvez modifier la connexion ou modifier le flux pour corriger l’erreur, puis le republier pour reprendre là où vous vous étiez arrêté.

Le tableau suivant présente les fonctionnalités de gestion des flux disponibles avec et sans le module Data Management et Tableau Prep Conductor activé.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th><span class="mc-variable Variables.DM_sku variable">Data Management</span> avec Tableau Prep Conductor activé</th><th>Sans <span class="mc-variable Variables.DM_sku variable">Data Management</span></th></tr><tr><td><ul><li><p>Affichez et surveillez les détails de votre flux, y compris l’activité récente dans les pages de <span class="uicontrol">Contenu</span>.</p></li><li><p>Modifiez votre flux (à partir de la version 2020.4).</p></li><li><p>Affichez les résultats des exécutions de flux et les éventuelles erreurs dans l’onglet <span class="uicontrol">Historique d’exécution</span>.</p></li><li><p>Utilisez les <span class="uicontrol">Vues administratives</span> pour surveiller l’activité du serveur et du site, y compris une nouvelle vue qui suit l’historique des performances de flux.</p></li><li><p>Exécutez des flux à l’aide de l’API REST.</p></li><li><p>Affichez des alertes détaillées pour les exécutions de flux qui ont échoué.</p></li><li><p>Configurez des alertes de notification par e-mail pour envoyer des e-mails aux propriétaires de flux et les informer de l’échec de l’exécution du flux et des raisons de cet échec.</p><p>Pour plus d’informations sur la configuration des alertes, voir <a href="https://help.tableau.com/current/server/fr-fr/prep_conductor_monitor_flow.htm">Surveiller l’intégrité et les performances des flux</a>.</p></li></ul></td><td><ul><li><p>Affichez les détails de votre flux, y compris l’activité récente dans les pages de <span class="uicontrol">Contenu</span>.</p></li><li><p>Modifiez votre flux (à partir de la version 2020.4).</p></li><li><p>Affichez et modifiez vos connexions dans l’onglet <span class="uicontrol">Connexions</span>.</p></li></ul></td></tr></tbody></table>

## Activation de Tableau Prep Conductor sur Tableau Server

Avant de pouvoir commencer à publier des flux sur votre Tableau Server, vous devez configurer ou vérifier des paramètres de niveau serveur et de niveau site afin de préparer Tableau Server à autoriser la publication, la programmation et de surveillance de flux.

Consultez les rubriques suivantes pour comprendre les licences Tableau Prep Conductor et apprenez comment activer Tableau Prep Conductor :

- [Activer et configurer Tableau Prep Conductor sur Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/prep_conductor_config_server_overview.htm) : cette rubrique fournit des instructions pas-à-pas sur l’activation et la configuration de Tableau Prep Conductor, et explique comment préparer Tableau Server pour autoriser les flux de publication, programmation, gestion et maintenance.
- [Gestion des licences Data Management](https://help.tableau.com/current/server-linux/fr-fr/dm_license.htm)

## Autres articles de cette section