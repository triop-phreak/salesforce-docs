---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3563f613119f56ad6dd318a75035c687a47bf5a33c6071759d191da2eec5f9a
title: Tableau Prep Conductor
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/prep_conductor_online_intro.md
canonical_url: https://help.tableau.com/current/online/fr-fr/prep_conductor_online_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 310b6aa0150323c81d7ea27cf5ee919fa408847e37950559790ba315e5278f03
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Tableau Prep Conductor

Tableau Prep Conductor vous permet de tirer parti des fonctionnalités de programmation et de suivi disponibles dans Tableau Cloud pour exécuter vos flux automatiquement de manière à mettre à jour la sortie de flux. Tableau Prep Conductor fait partie du module Data Management. Vous devez l’activer pour programmer l’exécution de vos flux.

**Remarque** : le module Data Management n’est requis que si vous prévoyez d’exécuter des flux de manière programmée ou de configurer l’envoi de notifications par e-mail. Vous n’avez pas besoin d’une licence Data Management pour publier des flux et les exécuter manuellement sur le Web. En tant que Creator, vous pouvez également créer et modifier des flux directement sur votre serveur. Pour plus d’informations sur la création de flux sur le Web, consultez [Tableau Prep sur le Web](https://help.tableau.com/current/online/fr-fr/prep_web_auth.htm).

Les flux créés dans Tableau Prep Builder doivent être publiés sur Tableau Cloud avant que leur exécution puisse être programmée. La publication de flux est similaire à la publication de sources de données et de classeurs. Vous pouvez compresser des fichiers avec le flux ou spécifier une connexion directe aux sources de données pour mettre à jour l’entrée de flux à mesure que les données changent. Si votre flux se connecte à des bases de données, spécifiez le type d’authentification et définissez les informations d’identification permettant d’accéder aux données.

Vous pouvez également publier un flux pour le partager avec d’autres utilisateurs ou pour continuer à le modifier sur le Web. Par exemple, publiez un flux incomplet dans Tableau Cloud puis ouvrez le flux sur le Web en mode de modification pour continuer à travailler dessus. Vous pouvez également créer un flux avec uniquement des étapes des données entrantes (correctement configurées) et le partager avec des collègues qui peuvent ensuite télécharger le flux sur leurs ordinateurs, puis créer et publier leurs propres flux.

Pour que les flux s’exécutent, ils doivent inclure des étapes de sortie et ne comporter aucune erreur ni fonctionnalité incompatible. Pour plus d’informations sur la publication d’un flux, consultez [Publier un flux sur Tableau Server ou Tableau Cloud](https://help.tableau.com/current/prep/fr-fr/prep_conductor_publish_flow.htm). Pour plus d’informations sur l’incompatibilité, consultez [Compatibilité des versions avec Tableau Prep](https://help.tableau.com/current/prep/fr-fr/prep_conductor_compatibility.htm).

Le tableau suivant présente les fonctionnalités de gestion des flux disponibles avec et sans le module Data Management et Tableau Prep Conductor activé.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th><span class="mc-variable Variables.DM_sku variable">Data Management</span> avec Tableau Prep Conductor activé</th><th>Sans <span class="mc-variable Variables.DM_sku variable">Data Management</span></th></tr><tr><td><ul><li><p>Affichez et surveillez les détails de votre flux, y compris l’activité récente dans les pages de <span class="uicontrol">Contenu</span>.</p></li><li>Modifiez votre flux (à partir de la version 2020.4).</li><li><p>Affichez les résultats des exécutions de flux et les éventuelles erreurs dans l’onglet <span class="uicontrol">Historique d’exécution</span>.</p></li><li><p>Utilisez les <span class="uicontrol">Vues administratives</span> pour surveiller l’activité du serveur et du site, y compris une nouvelle vue qui suit l’historique des performances de flux.</p></li><li><p>Run flows using REST API</p></li><li><p>Affichez des alertes détaillées pour les exécutions de flux qui ont échoué.</p></li><li><p>Configurez des alertes de notification par e-mail pour envoyer des e-mails aux propriétaires de flux et les informer de l’échec de l’exécution du flux et des raisons de cet échec.</p><p>Pour plus d’informations sur la configuration des alertes, consultez <a href="https://help.tableau.com/current/online/fr-fr/prep_conductor_monitor_flow.htm">Surveiller l’intégrité et les performances des flux</a>.</p></li></ul></td><td><ul><li><p>Affichez les détails de votre flux, y compris l’activité récente dans les pages de <span class="uicontrol">Contenu</span>.</p></li><li><p>Modifiez votre flux (à partir de la version 2020.4).</p></li><li><p>Affichez et modifiez vos connexions dans l’onglet <span class="uicontrol">Connexions</span>.</p></li></ul></td></tr></tbody></table>

## Activer Tableau Prep Conductor on Tableau Cloud

Après avoir acheté et activé une licence Data Management, vous devez activer Prep Conductor sur Tableau Cloud. Pour plus d’informations, consultez [](https://help.tableau.com/current/online/fr-fr/prep_conductor_configure_online)[Activer Tableau Prep Conductor sur votre site Tableau Cloud](https://help.tableau.com/current/online/fr-fr/prep_conductor_configure_online.htm) et [Gestion des licences Data Management](https://help.tableau.com/current/online/fr-fr/dm_license.htm).

## Autres articles de cette section