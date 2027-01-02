---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93e252c084ea204ef0ef1971df27c64a2b9b62497377af8c27afbd99bbd31c33
title: Gérer les pools
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/to_bridge_manage.md
canonical_url: https://help.tableau.com/current/online/fr-ca/to_bridge_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff2a0f347aa9c2b0e9cf94dc977a1ea702ce1584c51459f35fff696c076917b9
description: Manage and monitor pooled Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Gérer les pools

Il existe plusieurs façons de gérer vos clients Bridge mis en pool.

## Surveiller les tâches d’actualisation des données

Vous pouvez surveiller l’activité des clients à l’aide d’une combinaison de la page Tâches et des vues administratives intégrées.

### Requêtes en direct

Pour surveiller l’activité de requête en direct, vous pouvez utiliser la vue administrative [Trafic vers les sources de données connectées à Bridge](https://help.tableau.com/current/online/fr-ca/adminview_bridge_datasources.htm).

### Tâches d’actualisation

Pour surveiller les tâches d’actualisation, vous pouvez utiliser les ressources suivantes :

- Page **Tâches :** la page Tâches peut afficher les tâches d’actualisation Bridge achevées, en cours, en attente, annulées et suspendues qui utilisent les programmations d’actualisation Bridge.Pour plus d’informations, consultez [À propos des travaux d’actualisation Bridge](https://help.tableau.com/current/online/fr-ca/server_backgrounder_job_management.htm#bridge).
- Vue administrative **Tâches en arrière-plan hors extraits :** après filtrage sur Actualiser les extraits par Bridge, cette vue administrative affiche les tâches d’actualisation Bridge qui utilisent des programmations d’actualisation.Pour plus d’informations, consultez [Tâches en arrière-plan hors extraits](https://help.tableau.com/current/online/fr-ca/adminview_backgrnd_nonextract.htm).
- Vue administrative **Extraits Bridge :** cette vue administrative affiche les tâches d’actualisation Bridge utilisant à la fois les programmations d’acutalisation Bridge et les anciennes programmations Bridge.Pour plus d’informations sur cette vue, consultez [Extraits Bridge](https://help.tableau.com/current/online/fr-ca/adminview_bridge_extract.htm).
- **Créer une source de données ou une vue à l’aide des fichiers journaux client :** À l’aide des fichiers journaux JSON générés par un client, créez vos propres sources de données et vues pour surveiller les tâches d’actualisation.Pour plus d’informations, consultez la section [Tâches d’actualisation par client](#json) ci-dessous.

### Plusieurs scénarios de connexion

Pour les connexions d’actualisation d’extraits Bridge qui contiennent des sources de données intégrées, vous pouvez vous connecter à plusieurs clients Bridge, permettant ainsi de combiner des données provenant de plusieurs sources et d’y accéder comme s’il s’agissait d’une source unique.Ce comportement diffère des sources de données publiées.

Plusieurs connexions à des sources de données publiées doivent être attribuées à un seul client Bridge.Les mappages de pool comportant des connexions conflictuelles ne sont pas pris en charge.

**Scénario 1**

Source de données 1 : source de données intégrée pour Snowflake qui dispose d’une connexion directe à une source de données via Tableau Cloud.

Source de données 2 : source de données publiée pour Snowflake qui dispose d’une connexion permettant de réunir des bases de données sur site.

**Mapping du pool**

- Pour les sources de données intégrées, n’ajoutez pas Snowflake à la Liste d’autorisations de réseaux privés.Modifiez le type de connexion à partir de l’onglet Connexions et choisissez le type de réseau Tableau Cloud.

**Remarque** : Vous n’avez pas besoin d’utiliser Bridge si la source de données peut accéder à Tableau Cloud directement.

- Pour les sources de données publiées Snowflake qui disposent de connexions d’union à des bases de données sur site, ajoutez la connexion à la Liste d’autorisations de réseaux privés, modifiez le type de connexion dans l’onglet Connexions et choisissez le type de réseau Réseau privé.

**Scénario 2 : _Non pris en charge_**

- Source de données publiée disposant de deux connexions : la première connexion est attribuée à pool1 et la deuxième est attribuée à pool2.

L’acheminement d’une source de données publiée partagée dépend étroitement de son propre projet.Par conséquent, plusieurs classeurs situés dans des projets distincts qui s’y connectent ne peuvent pas être acheminés vers des pools différents.Pour acheminer séparément vers des pools distincts, publiez directement dans le projet de chaque classeur une copie de la source de données.Pour plus d’informations, consultez la section « Sources de données partagées » de [Gérer les règles de routage](https://help.tableau.com/current/online/fr-ca/routing_rules.htm).

### Tâches d’actualisation par client

Au lieu de surveiller les tâches d’actualisation à l’aide des vues d’administration répertoriées ci-dessus, envisagez de créer vos propres sources de données et vues pour surveiller les actualisations effectuées par un client Bridge.Vous pouvez le faire en utilisant Tableau Desktop pour vous connecter aux fichiers journaux JSON d’un client sur la machine sur laquelle le client s’exécute.

**Remarque :** Les fichiers journaux JSON d’un client ne capturent pas les actualisations pour les connexions virtuelles.

Les fichiers journaux JSON sont composés d’objets, « k » et « v ».Les objets « k » capturent les tâches d’actualisation et les objets « v » capturent les détails de l’actualisation.Les actualisations et leurs détails incluent :

- Type de programmation - actualisation Bridge ou ancienne actualisation Bridge
- Type et nom de la source de données
- Heure de début et de fin de l’actualisation, durée, temps de téléversement et de publication
- Erreurs

#### LiveQueryMetrics

Les clients Bridge enregistrent l’activité des requêtes en direct dans des fichiers journaux `LiveQueryMetrics` distincts :

- Chaque entrée du journal correspond à une seule requête pour les requêtes en direct et les actualisations d’extrait de source de données intégrée (EDS).
- Les actualisations d’extrait de source de données publiée (PDS) ne s’affichent pas ici; elles sont enregistrées exclusivement dans `ExtractRefreshMetrics`. De plus, les champs entre ces deux types de fichiers journaux ne correspondent pas un à un.
- La durée inclut le temps d’attente de la requête dans la file d’attente locale du client Bridge.
- `ProcessingTime` ne mesure que le temps d’exécution actif lorsque la demande quitte la file d’attente et s’exécute.
- Le champ `Timed-out` n’est jamais défini sur true.
- Les identifiants d’utilisateur et de site sont manquants dans ces fichiers journaux.

#### Étape 1 : Avant de commencer

Si vous souhaitez créer une vue à partir des données d’un fichier journal, vous pouvez passer à l’**Étape 2**.

Si les données d’un client se trouvent dans plusieurs fichiers journaux, vous devrez réunir les fichiers.Vous pouvez créer un script pour unir les fichiers journaux localement ou utiliser Tableau Desktop pour effectuer l’union comme décrit dans la procédure ci-dessous.

**Remarques :**

- La procédure décrite ci-dessous suppose que vous exécutez Tableau Desktop sur la même machine que le client.
- Si vous travaillez avec plusieurs fichiers journaux de différents clients dans un ensemble, outre l’union de plusieurs fichiers journaux pour un client, vous pouvez lier les fichiers journaux de plusieurs clients pour surveiller les actualisations dans un ensemble.
- La connexion aux fichiers JSON directement depuis la création Web Tableau Cloud n’est actuellement pas prise en charge.Pour plus d’informations, consultez [Creators : se connecter à des données sur le Web](https://help.tableau.com/current/pro/desktop/fr-ca/creator_connect.htm#open-the-connect-to-data-page).

#### Étape 2 : Connexion à des fichiers journaux JSON

Pour créer une source de données et une vue, connectez-vous aux fichiers journaux d’un client à l’aide de Tableau Desktop.

1. Démarrez Tableau Desktop et sous Connexion, sélectionnez Fichier JSON.Procédez comme suit :
    
    1. Dans la boîte de dialogue Sélectionner les niveaux de schéma, sélectionnez le schéma de niveau supérieur pour inclure les détails de l’objet « k » et éventuellement, sélectionnez le schéma de niveau « v » pour inclure les détails de l’objet « v », puis cliquez sur OK.
    2. Accédez au fichier journal auquel vous souhaitez vous connecter (par exemple, C :\\Users\\jsmith\\Documents\\Mon référentiel Tableau Bridge\\Fichiers journaux), sélectionnez-le, puis cliquez sur Ouvrir.
2. (Facultatif) Dans la page Source de données, cliquez avec le bouton droit sur les fichiers journaux et cliquez sur Convertir en union pour configurer une union.Procédez comme suit :
    
    1. Sélectionnez l’onglet Caractère générique (automatique).
    2. À côté de Rechercher dans, vérifiez que le chemin d’accès affiche le dossier Fichier journal du client.
    3. Dans le modèle de correspondance, saisissez ExtractRefreshMetrics\_\* et cliquez sur OK.
3. Cliquez sur l’onglet de feuille pour commencer votre analyse et la création de votre vue.
4. Lorsque vous avez terminé, publiez la source de données et affichez-la dans Tableau Cloud séparément.Pour vous assurer que votre source de données est gardée à jour, vous pouvez configurer une (ancienne) programmation Bridge pour la source de données après la publication.

Gardez à l’esprit que les sources de données et les vues que vous créez peuvent changer sans avertissement. En effet, de nouveaux fichiers journaux peuvent être générés, et d’anciens fichiers journaux peuvent être supprimés une fois que certaines limites spécifiques aux fichiers journaux sont atteintes.Pour plus d’informations sur ces limites et sur la manière de les ajuster, consultez [Modifier les paramètres du client Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_change_computer_site.htm).

## Gérer les pools et clients

Dans la section Mise en pool, vous pouvez voir jusqu’à cinq tables d’information associée à la mise en pool et aux clients dans votre déploiement Bridge.

**À propos des pools**

La première table est constituée des clients enregistrés sur le site et répartis en fonction des pools auxquels ils sont affectés.

![Boîte de dialogue de mise en commun avec l’option Ajouter un nouveau pool et une nouvelle table avec le nom du pool, les clients du pool, les clients actifs et l’état du pool.](/tableau/current/fr-ca/online/fr-ca/Img/bridge_pools_extended.png)

La deuxième table, Clients non affectés, affiche les clients qui ne sont pas affectés à un pool.Dans la plupart des cas, ces clients doivent être affectés à un pool avant de pouvoir équilibrer la charge des requêtes en direct et des tâches d’actualisation d’extrait.Dans d’autres cas, les clients de cette table peuvent être dédiés à l’actualisation des sources de données à l’aide d’(anciennes) programmations Bridge.

![Une table affiche les clients non affectés, y compris le nom de l’ordinateur, le propriétaire, la version, l’état de la connexion et la date de dernière connexion.](/tableau/current/fr-ca/online/fr-ca/Img/bridge_pools_unassigned.png)

La troisième table, Pool par défaut, affiche les clients dans le pool par défaut.Les clients configurés pour utiliser la mise en pool avant Bridge 2021.4 sont inclus dans ce pool par défaut.Le domaine du pool par défaut ne pouvant pas être configuré pour accéder à un réseau privé spécifique, nous vous recommandons de réduire son champ d’accès en créant de nouveaux pools et en les associant à des domaines spécifiques.

![Une table de pool par défaut qui affiche les noms des ordinateurs, les propriétaires, les versions, l’état de la connexion et l’heure de la dernière connexion.](/tableau/current/fr-ca/online/fr-ca/Img/bridge_pools_default.png)

Les clients que vous voyez dans les trois premières tables peuvent vous fournir les renseignements suivants :

- Nom du client, également appelé nom de l’ordinateur, est le nom de la machine sur laquelle le client est installé et s’exécute.
- Nom du propriétaire, qui, dans la plupart des cas, est un administrateur de site.Il s’agit de l’utilisateur qui est authentifié (connecté) sur Tableau Cloud à partir du client.
- État du pool, s’applique uniquement à la première table : peut indiquer 1) si des clients sont affectés dans le pool, 2) si des clients sont connectés et disponibles pour gérer les tâches d’actualisation des données, ou 3) si le pool est hors ligne car tous les clients du pool sont déconnectés.
- Version du client :
    
    - Une icône d’avertissement (![Un carré jaune avec un point d’exclamation.](/tableau/current/fr-ca/online/fr-ca/Img/bridge_settings_version_warning.png)) s’affiche dans cette colonne lorsque le client n’exécute pas la version la plus récente de Bridge.Bien que ce ne soit pas obligatoire, nous recommandons fortement la mise à niveau pour tirer parti des dernières mises à jour de sécurité et de fonctionnalités.Pour télécharger la version la plus récente de Bridge, accédez à la page [Téléchargements](https://www.tableau.com/fr-ca/support/releases/bridge) sur le site Web de Tableau.
        
        **Remarque :** l’icône d’avertissement ne s’affiche que lorsqu’un client plus récent est disponible en téléchargement.L’icône d’avertissement n’indique pas qu’il y a des problèmes avec le client, les sources de données Bridge connexes ou les connexions virtuelles.
- État de la connexion : pour plus d’informations, consultez la section [État de la connexion client](#status) ci-dessous.
- Dernière connexion: affiche la date et l’heure auxquelles Tableau Cloud a accédé au client en dernier.

#### À propos des règles de routage

Les règles de routage déterminent quel pool prend en charge les requêtes en direct et les actualisations d’extrait pour un domaine et, éventuellement, pour un ou plusieurs projets.Les règles de routage remplacent la liste d’autorisations de réseau privé.Les entrées existantes de la liste d’autorisations ont été converties en règles d’autorisation qui ciblent les mêmes pools.Gérez-les dans les **Paramètres** > **Règles de routage** du site.

#### Gérer les règles de routage avec les pools

**Types de règles :**

- Une règle d’autorisation permet d’acheminer le trafic correspondant vers un pool choisi.
- Une règle de blocage empêche totalement Bridge d’acheminer le trafic correspondant.Une règle de blocage n’est associée à aucun pool et s’applique à l’échelle du site (il est impossible de bloquer un domaine pour certains projets uniquement).

**Définition et unicité des règles :**

- Chaque règle comprend un domaine (ou une adresse IP), ainsi qu’un ensemble facultatif de projets incluant les sous-projets imbriqués.Si le champ Projets reste vide, la règle s’applique à tous les projets du site.
- Chaque combinaison de domaine et de projet doit être unique.Cette unicité permet à différents pools de prendre en charge le même domaine pour des projets distincts.
- Une règle en double ne peut pas être enregistrée, et une icône d’avertissement s’affiche dans l’interface jusqu’à ce que la combinaison soit unique.

**Conditions préalables du pool :**

- Avant d’ajouter une règle d’autorisation, vérifiez qu’il existe au moins un pool nommé.Le pool par défaut est conservé par souci de rétrocompatibilité, mais nous recommandons d’utiliser des pools nommés.

**Afficher et organiser :**

- La liste déroulante « **Afficher par** » vous permet de regrouper les règles selon les règles de routage, les domaines, les pools ou le type de règle.
- Un avertissement dans la colonne **État** indique un problème de configuration (comme un projet référencé qui a été supprimé).Modifiez la règle pour résoudre ce problème.

**Portée de l’évaluation :**

- Le routage par projet évalue le projet où se trouve la source de données publiée ou la connexion virtuelle interrogée, et non le projet du classeur ou du flux qui l’utilise.
- Pour le contenu créé sur le Web, seul le domaine est pris en compte.

Pour connaître les étapes et les détails, consultez [Gérer les règles de routage](https://help.tableau.com/current/online/fr-ca/routing_rules.htm).

## État de la connexion client

Lorsque des clients sont répertoriés, les carrés colorés et les étiquettes d’état indiquent la _disponibilité_ du client pour la prise en charge des tâches d’actualisation des données.

- Vert ou « Connecté » : un état vert ou Connecté indique que le client est connecté et _disponible_ pour prendre en charge les requêtes en direct et les actualisations d’extraits.
- Rouge ou « Déconnecté » : un état rouge ou Déconnecté peut signaler l’une des rares conditions ayant entraîné la déconnexion temporaire du client.Dans le scénario le plus fréquent, le client lui-même ne s’exécute pas ou n’a pas été en mesure d’établir la communication avec Tableau Cloud après son lancement.Survolez l’état avec la souris pour voir une infobulle qui décrit la condition.
    
    **Remarques :** lorsqu’un client est dans un état déconnecté, il se peut que les requêtes en direct soient interrompues.Dans des cas comme celui-ci, les vues qui dépendent des sources de données ou des connexions virtuelles avec des requêtes en direct peuvent mal s’afficher jusqu’à ce que le problème soit résolu.

Les états décrits ci-dessus reflètent l’état que vous voyez dans le client et correspondent à cet état.

![Un volet Tableau Bridge affiche un état de connexion « Connecté », avec les options « Batters (TestV1) » et « Mariners Only (Batters—TestV1) ».](/tableau/current/fr-ca/online/fr-ca/Img/bridge_client_status.png)

### Contrôles d’intégrité et rapports d’état

- **Rapports d’état** : les clients Bridge plus récents envoient une mise à jour d’état toutes les cinq secondes, et Tableau Cloud la met en cache pendant cinq secondes.
- **Délai d’expiration du contrôle d’intégrité** : si le cache expire sans une nouvelle mise à jour, Cloud déclenche un contrôle avec un délai d’expiration de quatre secondes.Si le client ne répond pas dans le délai prévu, Cloud lui attribue l’état Déconnecté.Aucune des deux valeurs n’est configurable.
- **Maintien actif WebSocket** : le ping WebSocket de 20 secondes sert uniquement à maintenir la connexion ouverte.Il ne s’agit pas d’un contrôle d’intégrité.

#### Comportement des clients déconnectés

- **Appartenance au pool** : les clients déconnectés restent dans leur pool, mais ne reçoivent aucune nouvelle requête.
- **Reprise automatique** : les clients réintègrent automatiquement le pool dès qu’ils se reconnectent, signalent leur état ou font l’objet d’une vérification d’état.
- **Transferts différés des résultats volumineux** : les réponses d’état peuvent être différées lorsqu’un client envoie des résultats volumineux (transmis en flux sur une seule connexion par blocs de 8 Mo sous forme de requêtes distinctes), ce qui déclenche temporairement un état Déconnecté.

#### Renouvellement de la connexion

- **Renouvellement périodique** : Bridge renouvelle périodiquement sa connexion WebSocket.
- **Transition progressive** : l’ancienne connexion est marquée comme « Déconnectée » (et non le client lui-même).L’ancienne connexion continue de traiter ses requêtes en cours pendant un maximum de 2 heures, tandis que la nouvelle connexion accepte immédiatement les nouvelles requêtes.