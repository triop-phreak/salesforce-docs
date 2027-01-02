---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7c5bda2c308705bdce1ac4a3714e4c74793b115da11b5de254becdea55c57bb
title: Tableau Prep Conductor
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/prep_conductor_online_intro.md
canonical_url: https://help.tableau.com/current/online/fr-ca/prep_conductor_online_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14d53ed6ba7190983fb0ae56925e75f84f67cf1f0d0e328eafcdaadbd828069e
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Tableau Prep Conductor

Tableau Prep Conductor vous permet de tirer parti des fonctionnalités de programmation et de suivi disponibles dans Tableau Cloud pour exécuter vos flux automatiquement de manière à mettre à jour la sortie du flux. Tableau Prep Conductor fait partie de Gestion des données et doit être activé pour programmer l’exécution de vos flux.

**Remarque :** Le Gestion des données n’est requis que si vous prévoyez d’exécuter des flux de manière programmée ou de configurer des notifications par courriel. Vous n’avez pas besoin d’une licence Gestion des données pour publier des flux et les exécuter manuellement sur le Web. Avec le rôle Creator, vous pouvez également créer et modifier des flux directement sur votre serveur. Pour plus d’information sur la création de flux sur le Web, consultez [Tableau Prep sur le Web](https://help.tableau.com/current/online/fr-ca/prep_web_auth.htm).

Les flux créés dans Tableau Prep Builder doivent être publiés sur Tableau Cloud avant que leur exécution puisse être programmée. La publication de flux est similaire à la publication de sources de données et de classeurs. Vous pouvez compresser des fichiers avec le flux ou spécifier une connexion directe aux sources de données pour mettre à jour l’entrée de flux à mesure que les données changent. Si votre flux se connecte à des bases de données, spécifiez le type d’authentification et définissez les identifiants permettant d’accéder aux données.

Vous pouvez également publier un flux pour le partager avec d’autres utilisateurs ou pour continuer à le modifier sur le Web. Par exemple, publiez un flux incomplet dans Tableau Cloud puis ouvrez le flux sur le Web en mode de modification pour continuer à travailler dessus. Vous pouvez également créer un flux avec uniquement des étapes de saisie (correctement configurées) et le partager avec des collègues qui peuvent ensuite télécharger le flux sur leurs ordinateurs personnels, puis créer et publier leurs propres flux.

Pour que les flux s’exécutent, ils doivent inclure des étapes de sortie et ne comporter aucune erreur ni fonctionnalité incompatible. Pour plus d’information sur la publication d’un flux, consultez [Publier un flux sur Tableau Server ou Tableau Cloud](https://help.tableau.com/current/prep/fr-ca/prep_conductor_publish_flow.htm). Pour plus d’information sur l’incompatibilité, consultez [Compatibilité des versions avec Tableau Prep](https://help.tableau.com/current/prep/fr-ca/prep_conductor_compatibility.htm).

Le tableau suivant présente les fonctionnalités de gestion de flux disponibles avec et sans le Gestion des données et Tableau Prep Conductor activé.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th><span class="mc-variable Variables.DM_sku variable">Gestion des données</span> avec Tableau Prep&nbsp;Conductor activé</th><th>Sans <span class="mc-variable Variables.DM_sku variable">Gestion des données</span></th></tr><tr><td><ul><li><p>Affichez et surveillez les détails de votre flux, y compris l’activité récente dans les pages de <span class="uicontrol">Contenu</span>.</p></li><li>Modifiez votre flux (à partir de la version&nbsp;2020.4).</li><li><p>Affichez les résultats des exécutions de flux et les éventuelles erreurs dans l’onglet <span class="uicontrol">Historique d’exécution</span>.</p></li><li><p>Utilisez les <span class="uicontrol">vues administratives</span> pour surveiller l’activité du serveur et du site, y compris une nouvelle vue qui suit l’historique des performances de flux.</p></li><li><p>Exécuter des flux à l’aide de l’API REST</p></li><li><p>Affichez des alertes détaillées pour les exécutions de flux qui ont échoué.</p></li><li><p>Configurez des alertes de notification par courriel pour envoyer des courriels aux propriétaires de flux et les informer de l’échec de l’exécution du flux et des raisons de cet échec.</p><p>Pour plus d’information sur la configuration des alertes, consultez <a href="https://help.tableau.com/current/online/fr-ca/prep_conductor_monitor_flow.htm">Surveiller l’intégrité et les performances des flux</a>.</p></li></ul></td><td><ul><li><p>Affichez les détails de votre flux, y compris l’activité récente dans les pages de <span class="uicontrol">Contenu</span>.</p></li><li><p>Modifiez votre flux (à partir de la version&nbsp;2020.4).</p></li><li><p>Affichez et modifiez vos connexions dans l’onglet <span class="uicontrol">Connexions</span>.</p></li></ul></td></tr></tbody></table>

## Activation de Tableau Prep Conductor sur Tableau Cloud

Après avoir acheté et obtenu une licence Gestion des données, vous devez activer Prep Conductor sur Tableau Cloud. Pour plus d’information, consultez [](https://help.tableau.com/current/online/fr-ca/prep_conductor_configure_online)[Activer Tableau Prep Conductor sur votre site Tableau Cloud](https://help.tableau.com/current/online/fr-ca/prep_conductor_configure_online.htm) et [Obtenir une licence Gestion des données](https://help.tableau.com/current/online/fr-ca/dm_license.htm)

## Autres articles de cette section