---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a7fa5fa294f3c726607f8386739708b43bb6d15d2ac9ac4a535ceb9d607d4ea
title: Gérer les pools
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_bridge_manage.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_bridge_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: adcf6d8ab42962f7ecee5badaa00585044d2bf28cd84f8c96c175cc002e25c99
description: Manage and monitor pooled Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Gérer les pools

Il existe plusieurs façons de gérer vos clients Bridge mis en pool.

## Surveiller les tâches d’actualisation des données

Vous pouvez surveiller l’activité des clients à l’aide d’une combinaison de la page Travaux et des vues administratives intégrées.

### Requêtes en direct

Pour surveiller l’activité de requête en direct, vous pouvez utiliser la vue administrative [Trafic vers les sources de données connectées à Bridge](https://help.tableau.com/current/online/fr-fr/adminview_bridge_datasources.htm).

### Travaux d’actualisation

Pour surveiller les travaux d’actualisation, vous pouvez utiliser les ressources suivantes :

- Page **Travaux** : la page Travaux peut afficher les travaux d’actualisation Bridge achevés, en cours, en attente, annulés et suspendus qui utilisent les programmations d’actualisation. Pour plus d’informations, consultez [À propos des travaux d’actualisation Bridge](https://help.tableau.com/current/online/fr-fr/server_backgrounder_job_management.htm#bridge).
- Vue administrative **Tâches d’arrière-plan hors extraits** : après l’application d’un filtre Actualiser les extraits via Bridge, cette vue administrative affiche les travaux d’actualisation Bridge qui utilisent des programmations d’actualisation. Pour plus d’informations, consultez [Tâches d’arrière-plan pour les non-extraits](https://help.tableau.com/current/online/fr-fr/adminview_backgrnd_nonextract.htm).
- Vue administrative **Extraits Bridge** : cette vue administrative affiche les travaux d’actualisation Bridge utilisant à la fois les programmation d’actualisation Bridge et les anciennes programmations Bridge. Pour plus d’informations sur cette vue, consultez [Extraits Bridge](https://help.tableau.com/current/online/fr-fr/adminview_bridge_extract.htm).
- **Créer une source de données ou une vue à l’aide des journaux client :** à l’aide des fichiers journaux JSON générés par un client, créez vos propres sources de données et vues pour surveiller les travaux d’actualisation. Pour plus d’informations, consultez la section [Travaux d’actualisation par client](#json) ci-dessous.

### Plusieurs scénarios de connexion

Pour les connexions d’actualisation d’extrait Bridge qui contiennent des sources de données intégrées, vous pouvez vous connecter à plusieurs clients Bridge, et ainsi combiner des données de plusieurs sources et y accéder comme s’il s’agissait d’une source unique. Ce comportement diffère des sources de données publiées.

Plusieurs connexions à des sources de données publiées doivent être attribuées à un seul client Bridge. Les mappages de pools comportant des connexions conflictuelles ne sont pas pris en charge.

**Scénario 1**

Source de données 1 : source de données intégrée pour Snowflake avec une connexion directe à une source de données via Tableau Cloud.

Source de données 2 : source de données publiée pour Snowflake avec une connexion aux bases de données Union sur site.

**Mappage de pools**

- Pour les sources de données intégrées, n’ajoutez pas Snowflake à la Liste d’autorisations de réseau privé. Modifiez le type de connexion à partir de l’onglet Connexions et définissez le type de réseau sur Tableau Cloud.

**Remarque** : vous n’avez pas besoin d’utiliser Bridge si la source de données peut accéder directement à Tableau Cloud.

- Pour les sources de données publiées Snowflake qui ont des connexions d’union aux bases de données sur site, ajoutez la connexion à la Liste d’autorisations de réseau privé, modifiez le type de connexion depuis l’onglet Connexions et définissez le type de réseau sur Réseau privé.

**Scénario 2 : _Non pris en charge_**

- Source de données publiée avec deux connexions : la première connexion est attribuée à pool1et la connexion deux est attribuée à pool2.

Une source de données publiée partagée est acheminée strictement en fonction de son propre projet. Par conséquent, des classeurs distincts situés dans des projets différents qui s’y connectent ne peuvent pas être acheminés vers des pools différents. Pour obtenir un routage séparé vers des pools distincts, publiez une copie de la source de données directement dans le projet de chaque classeur. Pour plus d’informations, consultez la section « Sources de données partagées » de [Gestion des règles de routage](https://help.tableau.com/current/online/fr-fr/routing_rules.htm).

### Travaux d’actualisation par client

Au lieu de surveiller les travaux d’actualisation à l’aide des vues d’administration répertoriées ci-dessus, envisagez de créer vos propres sources de données et vues pour surveiller les actualisations effectuées par un client Bridge. Vous pouvez le faire en utilisant Tableau Desktop pour vous connecter aux fichiers journaux JSON d’un client sur la machine sur laquelle le client s’exécute.

**Remarque :** les fichiers journaux JSON d’un client ne capturent pas les actualisations pour les connexions virtuelles.

Les fichiers journaux JSON sont composés d’objets, « k » et « v ». Les objets « k » capturent les travaux d’actualisation et les objets « v » capturent les détails de l’actualisation. Les actualisations et leurs détails incluent :

- Type d’actualisation - Actualisation Bridger ou ancienne programmation Bridge
- Type et nom de la source de données
- Heure de début et de fin de l’actualisation, durée, temps de chargement et de publication
- Erreurs

#### LiveQueryMetrics

Les clients Bridge enregistrent l’activité des requêtes en direct dans des fichiers journaux `LiveQueryMetrics` distincts :

- Chaque entrée de journal correspond à une seule demande de requêtes en direct et d’actualisations d’extraits de source de données intégrée (EDS).
- Les actualisations d’extraits de sources de données publiées (PDS) n’apparaissent pas ici. Elles sont enregistrées exclusivement dans `ExtractRefreshMetrics`, et les champs de ces deux types de journaux ne correspondent pas un-à-un.
- La durée inclut le temps passé par la requête dans la file d’attente locale du client Bridge.
- `ProcessingTime` mesure uniquement le temps d’exécution actif une fois que la requête a quitté la file d’attente et s’exécute.
- Le champ `Timed-out` n’est jamais défini sur « true ».
- Les identifiants d’utilisateur et de site sont omis de ces journaux.

#### Étape 1 : Avant de commencer

Si vous souhaitez créer une vue à partir des données d’un fichier journal, vous pouvez passer à l’**Étape 2**.

Si les données d’un client se trouvent dans plusieurs fichiers journaux, vous devrez réunir les fichiers. Vous pouvez créer un script pour unir les fichiers journaux localement ou utiliser Tableau Desktop pour effectuer l’union comme décrit dans la procédure ci-dessous.

**Remarques :**

- La procédure décrite ci-dessous suppose que vous exécutez Tableau Desktop sur la même machine que le client.
- Si vous travaillez avec plusieurs fichiers journaux de différents clients dans un pool, outre l’union de plusieurs fichiers journaux pour un client, vous pouvez lier les fichiers journaux de plusieurs clients pour surveiller les actualisations dans un pool.
- La connexion aux fichiers JSON directement depuis la création Web Tableau Cloud n’est actuellement pas prise en charge. Pour plus d’informations, consultez [Creators : se connecter à des données sur le Web](https://help.tableau.com/current/pro/desktop/fr-fr/creator_connect.htm#open-the-connect-to-data-page).

#### Étape 2 : Connexion à des fichiers journaux JSON

Pour créer une source de données et une vue, connectez-vous aux fichiers journaux d’un client à l’aide de Tableau Desktop.

1. Démarrez Tableau Desktop et sous Connexion, sélectionnez Fichier JSON. Procédez comme suit :
    
    1. Dans la boîte de dialogue Sélectionner les niveaux de schéma, sélectionnez le schéma de niveau supérieur pour inclure les détails de l’objet « k » et éventuellement, sélectionnez le schéma de niveau « v » pour inclure les détails de l’objet « v », puis cliquez sur OK.
    2. Accédez au fichier journal auquel vous souhaitez vous connecter (par exemple, C:\\Users\\jsmith\\Documents\\Mon dossier Tableau Bridge\\Logs), sélectionnez-le, puis cliquez sur Ouvrir.
2. (Facultatif) Dans le volet Source de données, cliquez avec le bouton droit sur les fichiers journaux et cliquez sur Convertir en union pour configurer une union. Procédez comme suit :
    
    1. Sélectionnez l’onglet Caractère générique (automatique).
    2. À côté de Rechercher dans, vérifiez que le chemin d’accès affiche le dossier Log du client.
    3. Dans le modèle de correspondance, saisissez ExtractRefreshMetrics\_\* et cliquez sur OK.
3. Cliquez sur l’onglet de feuille pour commencer votre analyse et la création de votre vue.
4. Lorsque vous avez terminé, publiez la source de données et affichez-la séparément dans Tableau Cloud. Pour faire en sorte que votre source de données soit à jour, vous pouvez configurer une (ancienne) programmation d’actualisation Bridge pour la source de données après la publication.

Gardez à l’esprit que les sources de données et les vues que vous créez peuvent changer sans avertissement. En effet, de nouveaux fichiers journaux peuvent être générés, et d’anciens fichiers journaux peuvent être supprimés une fois que certaines limites spécifiques aux journaux sont atteintes. Pour plus d’informations sur ces limites et sur la manière de les ajuster, consultez [Modifier les paramètres du client Bridge](https://help.tableau.com/current/online/fr-fr/to_sync_change_computer_site.htm).

## Gérer les pools et les clients

Dans la section Mise en pool, vous pouvez voir jusqu’à cinq tableaux d’informations relatives à la mise en pool et au client dans votre déploiement Bridge.

**À propos des pools**

Le premier tableau se compose des clients enregistrés sur le site organisés selon les pools auxquels ils sont affectés.

![Boîte de dialogue de mise en pool avec option d’ajout d’un nouveau pool et d’une table avec le nom du pool, les clients du pool, les clients actifs et l’état du pool. ](/tableau/current/fr-fr/online/fr-fr/Img/bridge_pools_extended.png)

Le deuxième tableau, Clients non affectés affiche les clients non affectés à un pool. Dans la plupart des cas, ces clients doivent être affectés à un pool avant de pouvoir équilibrer la charge des requêtes en direct et des travaux d’actualisation d’extraits. Dans d’autres cas, les clients de ce tableau peuvent être dédiés à l’actualisation des sources de données à l’aide des (anciennes) programmations Bridge.

![Une table affiche les clients non attribués, y compris le nom de l’ordinateur, le propriétaire, la version, l’état de la connexion et la date de la dernière connexion.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_pools_unassigned.png)

Le troisième tableau, Pool par défaut, affiche les clients dans le pool par défaut. Les clients configurés pour utiliser la mise en pool avant Bridge 2021.4 sont inclus dans ce pool par défaut. Étant donné que le domaine du pool par défaut ne peut pas être configuré pour accéder à un réseau privé spécifique, nous vous recommandons de réduire sa portée d’accès en créant de nouveaux pools et en les mappant à un domaine spécifique.

![Une table de pool par défaut qui affiche les noms d’ordinateurs, les propriétaires, les versions, l’état de la connexion et l’heure de la dernière connexion.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_pools_default.png)

Les clients que vous voyez dans les trois premières tables peuvent vous fournir les informations suivantes :

- Nom du client, qui est également le nom de l’ordinateur sur lequel le client est installé et s’exécute.
- Nom du propriétaire, qui, dans la plupart des cas, est un administrateur de site. Il s’agit de l’utilisateur qui est authentifié (connecté) sur Tableau Cloud à partir du client.
- L’état du pool, qui s’applique uniquement au premier tableau, peut indiquer 1) s’il y a des clients affectés dans le pool, 2) les clients qui sont connectés et disponibles pour gérer les travaux d’actualisation des données ou 3) si le pool est hors ligne car tous les clients du pool sont déconnectés.
- Version du client :
    
    - Une icône d’avertissement (![Un carré jaune avec un point d’exclamation.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_settings_version_warning.png)) s’affiche dans cette colonne lorsque le client n’exécute pas la version la plus récente de Bridge. Bien que ce ne soit pas obligatoire, nous recommandons fortement la mise à niveau pour tirer parti des dernières mises à jour de sécurité et de fonctionnalités. Pour télécharger la version la plus récente de Bridge, accédez à la page [Téléchargements](https://www.tableau.com/fr-fr/support/releases/bridge) sur le site Web de Tableau.
        
        **Remarque :** l’icône d’avertissement ne s’affiche que lorsqu’un client plus récent est disponible en téléchargement. L’icône d’avertissement n’indique pas qu’il y a des problèmes avec le client ou bien avec les connexions virtuelles ou les sources de données Bridge.
- État de la connexion : pour plus d’informations, consultez la section [État de la connexion client](#status)ci-dessous.
- Dernière connexion : affiche la date et l’heure auxquelles Tableau Cloud a accédé au client en dernier.

#### À propos des règles de routage

Les règles de routage contrôlent quel pool prend en charge les requêtes en direct et les actualisations d’extraits pour un domaine et, éventuellement, pour un ou plusieurs projets. Les règles de routage remplacent la liste d’autorisations du réseau privé. Les entrées existantes de la liste d’autorisations ont été converties en règles Autoriser qui pointent vers les mêmes pools. Gérez-les dans les **Paramètres** du site > **Règles de routage**.

#### Gestion des règles de routage avec les pools

**Types de règles :**

- Une règle Autoriser achemine le trafic correspondant vers un pool choisi.
- Une règle Bloquer empêche totalement Bridge d’acheminer le trafic correspondant. Une règle Bloquer ne se voit attribuer aucun pool et s’applique à l’ensemble du site (vous ne pouvez pas bloquer un domaine uniquement pour des projets spécifiques).

**Définition et unicité de la règle :**

- Chaque règle se compose d’un domaine (ou d’une adresse IP) et d’un ensemble facultatif de projets, y compris les sous-projets imbriqués. Laisser le champ Projets vide correspond à tous les projets sur l’ensemble du site.
- Chaque combinaison de domaine et de projet doit être unique. Cette unicité permet à différents pools de desservir le même domaine pour différents projets.
- Une règle en double ne peut pas être enregistrée et une icône d’avertissement s’affiche dans l’interface jusqu’à ce que la combinaison soit rendue unique.

**Conditions préalables relatives au pool :**

- Avant d’ajouter une règle Autoriser, assurez-vous qu’il existe au moins un pool nommé. Le Pool par défaut reste disponible à des fins de rétrocompatibilité, mais l’utilisation de pools nommés est l’approche recommandée.

**Affichage et organisation :**

- Utilisez la liste déroulante **Afficher par** pour regrouper les règles par Règles de routage, Domaines, Pools ou Type de règle.
- Un avertissement dans la colonne **État** signale des problèmes de configuration (tels qu’un projet référencé qui a été supprimé). Modifiez la règle pour résoudre le problème.

**Portée de l’évaluation :**

- Le routage basé sur le projet évalue le projet contenant la source de données publiée ou la connexion virtuelle, et non le projet du classeur ou du flux qui y accède.
- Le contenu créé sur le Web est mis en correspondance uniquement par domaine.

Pour connaître les étapes et les détails, consultez [Gestion des règles de routage](https://help.tableau.com/current/online/fr-fr/routing_rules.htm).

## État de la connexion client

Dans la liste des clients enregistrés, les cercles colorés et les étiquettes d’état indiquent la _disponibilité_ du client pour la prise en charge des tâches d’actualisation des données.

- Vert ou « Connecté » : un état vert ou Connecté indique que le client est connecté et _disponible_ pour prendre en charge les requêtes en direct et les actualisations d’extraits.
- Rouge ou « Déconnecté » : un état rouge ou Déconnecté peut signaler l’une des rares conditions ayant entraîné la déconnexion temporaire du client. Dans le scénario le plus fréquent, le client lui-même ne s’exécute pas ou n’a pas été en mesure d’établir la communication avec Tableau Cloud après son lancement. Vous pouvez survoler l’état avec la souris pour voir une infobulle décrivant la condition.
    
    **Remarques :** lorsqu’un client est dans un état déconnecté, il se peut que les requêtes en direct soient interrompues. Dans des cas comme celui-ci, il est possible que les vues qui dépendent de sources de données ou de connexions virtuelles. avec des requêtes en direct ne s’affichent pas correctement tant que le problème n’est pas résolu.

Les états décrits ci-dessus reflètent l’état que vous voyez dans le client et correspondent à cet état.

![Une fenêtre Tableau Bridge affiche un état de connexion « Connecté », avec des options pour « Batters (TestV1) » et « Mariners Only (Batters—TestV1) ».](/tableau/current/fr-fr/online/fr-fr/Img/bridge_client_status.png)

### Contrôles d’intégrité et rapports d’état

- **Rapports d’état** : les clients Bridge plus récents envoient une mise à jour d’état toutes les 5 secondes, que Tableau Cloud met en cache pendant 5 secondes.
- **Délai d’expiration du contrôle d’intégrité** : si le cache expire sans nouvelle mise à jour, Cloud déclenche une vérification avec un délai d’expiration de 4 secondes. Si le client ne répond pas à temps, Cloud le marque comme « Déconnecté ». Aucune de ces valeurs n’est configurable.
- **WebSocket keep-alive** : le ping WebSocket de 20 secondes maintient uniquement la connexion ouverte. Il ne sert pas de contrôle d’intégrité.

#### Comportement des clients déconnectés

- **Appartenance au pool** : les clients déconnectés restent dans leur pool, mais ne reçoivent aucune nouvelle demande.
- **Récupération automatique** : les clients reviennent automatiquement lorsqu’ils se reconnectent, signalent leur état ou répondent à une vérification d’état.
- **Retards de transfert de résultats volumineux** : les réponses d’état peuvent être retardées lorsqu’un client envoie des résultats volumineux (transmis en continu sur une seule connexion par blocs de 8 Mo sous forme de requêtes distinctes), ce qui déclenche temporairement un état Déconnecté.

#### Renouvellement de la connexion

- **Renouvellement périodique** : Bridge renouvelle périodiquement sa connexion WebSocket.
- **Transition en douceur** : l’ancienne connexion est marquée comme déconnectée (et non le client lui-même). L’ancienne connexion continue de traiter ses demandes en cours pendant 2 heures maximum, tandis que la nouvelle connexion prend immédiatement en charge les nouvelles demandes.