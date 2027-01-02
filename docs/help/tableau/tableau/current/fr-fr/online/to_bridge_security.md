---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c9fac64bc8099d0e58eeb724a043414153a95f13390ea3dc3d9e47e8d76c92f
title: Sécurité de Bridge
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_bridge_security.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_bridge_security.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d692fe5c690e8e5a26042af1c03a45562bcaec50edabeb2f9edb03b2eab5e1a
description: Understand the security design of Tableau Bridge.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Sécurité de Bridge

Tableau Bridge met en œuvre les concepts de sécurité suivants :

- Toutes les communications sont initiées derrière le pare-feu du réseau privé et ne nécessitent donc pas que vous gériez des exceptions supplémentaires.
- Les données en transit, entre Tableau Bridge et Tableau Cloud, sont chiffrées.
- Les informations d’identification pour la base de données sont stockées sur l’ordinateur à l’aide du Gestionnaire des informations d’identification Windows si la source de données est configurée pour utiliser les anciennes programmations Bridge. Pour les programmations d’actualisation, les informations d’identification sont transmises au client sélectionné pour effectuer l’actualisation.

Vous trouverez des informations plus détaillées sur la sécurité Bridge dans les sections ci-dessous.

## Sécurité de transmission

**Remarque** : Tableau Bridge utilise le port 443 pour les demandes Internet sortantes vers Tableau Cloud et le port 80 pour les demandes sortantes de validation de certificat.

Tableau Bridge initie une communication bidirectionnelle sécurisée avec votre environnement Tableau Cloud à l’aide d’une connexion WebSocket (wss://). La connexion WebSocket est persistante et coordonne le téléchargement des données entre Bridge et Tableau Cloud. Tous les utilisateurs sont authentifiés et autorisés avant que la connexion soit établie, et toutes les entrées sont validées comme provenant de sources fiables dans Tableau Cloud.

## Authentification

Il existe deux points d’authentification principaux pour Bridge : Tableau Cloud et les données de réseau privé.

Si le client n’est pas lié ou si vous effectuez une mise à niveau vers une nouvelle version, vous n’avez pas besoin de vous reconnecter. Dans ce scénario, Bridge utilise le jeton existant enregistré localement dans le magasin d’informations d’identification Windows.

Si le client est arrêté ou si l’option Quitter de la barre des tâches Windows est utilisée, vous devez vous reconnecter et fournir vos informations d’identification. Cela crée un nouveau jeton d’actualisation qui est enregistré dans le magasin d’informations d’identification Windows.  

Vous pouvez vérifier les jetons dans le gestionnaire des informations d’identification et rechercher _TABLEAU\_CONNECTIONS\_online.tableau.com_ dans les informations d’identification génériques.

### Tableau Cloud

Pour se connecter à Tableau Cloud, un utilisateur Tableau Cloud doit entrer les informations d’identification via le client Bridge.

Après que 1) les informations d’identification ont été saisies, 2) un jeton d’autorisation est renvoyé par Tableau Cloud. 3) Le jeton est stocké sur l’ordinateur sur lequel le client s’exécute à l’aide du Gestionnaire des informations d’identification du système d’exploitation Windows. Bridge utilise le jeton pour effectuer diverses tâches telles que le téléchargement d’informations sur la programmation d’actualisation d’un extrait.

![Un diagramme illustre le parcours des informations d’identification utilisateur depuis une machine vers Tableau Cloud.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_security_auth_cloud_overview_sz.png)

### Données de réseau privé

Pour accéder aux données de réseau privé, certaines sources de données ou connexions virtuelles requièrent une authentification à l’aide des informations d’identification pour la base de données. Selon le type de connexion du contenu, le client gère les informations d’identification pour la base de données de l’une des manières suivantes :

- Pour **les connexions en direct et les connexions aux extraits utilisant les programmations d’actualisation**, les informations d’identification pour la base de données sont envoyées au moment de la demande et utilisent une connexion TLS 1.2.
- Pour **les connexions aux extraits utilisant les anciennes programmations Bridge**, si votre source de données exige des informations d’identification pour la base de données, ces informations doivent être saisies par le client directement. Les informations d’identification pour la base de données sont stockées sur l’ordinateur à l’aide du Gestionnaire des informations d’identification du système d’exploitation Windows. Le client envoie les informations d’identification pour la base de données à la base de données, qui se trouve également derrière le pare-feu du réseau privé, lors de l’actualisation programmée.

Le client prend en charge la sécurité basée sur le domaine (Active Directory) et les informations d’identification nom d’utilisateur/mot de passe pour accéder aux données de réseau privé.

## Modifications apportées au pare-feu du réseau privé

Le client Bridge n’exige pas d’apporter des modifications au pare-feu du réseau privé. Le client y parvient en n’établissant que des connexions sortantes à Tableau Cloud. Pour autoriser les connexions sortantes, le client utilise les protocoles suivants selon le type de connexion utilisé par la contenu :

- Pour **les connexions en direct et les connexions aux extraits utilisant les programmations d’actualisation**, des WebSockets sécurisés (wss://).
- Pour **les connexions aux extraits utilisant les (anciennes) programmations Bridge,** HTTP Secure (https://).

## Accès aux données du réseau privé

Les connexions aux données du réseau privé sont initiées par le client Bridge pour le compte de Tableau Cloud. Le processus d’initiation de la connexion dépend du type de contenu et du type de connexion.

- Pour les **sources de données avec connexions en direct ou connexions virtuelles**, le client 1) établit une connexion permanente à un service Tableau Bridge, qui fait partie du client résidant sur Tableau Cloud, à l’aide de WebSockets sécurisés (wss://). Le client attend ensuite une réponse de Tableau Cloud avant 2) d’envoyer une requête en direct aux données de réseau privé. Le client 3) transmet la requête aux données de réseau privé, puis 4) renvoie les données de réseau privé à l’aide de 5) la même connexion persistante.
    
    ![Un diagramme du processus de connexion entre le client Tableau Bridge et le service Tableau Bridge pour l’accès aux données du réseau privé.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_security_live_cloud_sz.png)
- Pour **les sources de données avec connexions aux extraits utilisant les programmations d’actualisation**, le client 1) établit une connexion permanente à un service Tableau Bridge, qui fait partie du client résidant sur Tableau Cloud, à l’aide de WebSockets sécurisés (wss://). Le client attend ensuite que Tableau Cloud envoie une demande de nouvelles programmations d’actualisation. Lorsque le client reçoit les demandes, 2) le client contacte Tableau Cloud via une connexion sécurisée (https://) pour obtenir les fichiers de source de données (.tds). 3/4) Ensuite, le client se connecte aux données de réseau privé à l’aide des informations d’identification intégrées dans la demande de travail. Le client 5) crée un extrait de données puis 6) republie l’extrait sur Tableau Cloud en utilisant le service Tableau Bridge. Les étapes 2 à 6 peuvent s’exécuter en parallèle pour permettre l’exécution de plusieurs demandes d’actualisation.
    
    ![Affichage d’un diagramme de la connexion entre un client Tableau Bridge, Tableau Cloud et une base de données de réseau privé.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_security_online_cloud-sz.png)
- Pour **les sources de données avec connexions aux extraits utilisant les (anciennes) programmations Bridge**, le client 1) contacte Tableau Cloud en utilisant une connexion sécurisée (https://) pour les nouvelles programmations d’actualisation et les nouveaux fichiers de sources de données (.tds). Si 2) ces informations sont disponibles, au moment de l’heure programmée, 3/4) le client se connecte aux données de réseau privé en utilisant les informations d’identification stockées. Le client 5) crée un extrait de données puis 6) republie l’extrait sur Tableau Cloud en utilisant un service Tableau Bridge. Le service Tableau Bridge fait partie du client qui réside sur Tableau Cloud.
    
    ![Un diagramme d’un client Tableau Bridge interagissant avec un réseau de données.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_security_extract_cloud_sz.png)

## Filtrage du proxy de transfert

Pour que vos données soient transmises uniquement à Tableau Cloud, nous vous recommandons d’implémenter le filtrage basé sur le domaine aux connexions sortantes (filtrage de proxy de transfert) depuis le client Bridge. Après la connexion sortante initiale, la communication est bidirectionnelle.

Tableau Bridge ne prend pas en charge l’authentification directe ni l’authentification par proxy manuel.

La liste suivante contient les noms de domaine partiellement qualifiés que Bridge utilise pour les connexions sortantes :

- **\*.online.tableau.com**
- **\*.compute-1.amazonaws.com,** nom d’hôte DNS public de VPC Amazon, qui prend la forme ec2-<public-ipv4-address>.compute-1.amazonaws.com, pour la région us-east-1
- **\*.compute.amazonaws.com,** nom d’hôte DNS public de VPC Amazon, qui prend la forme ec2-<public-ipv4-address>.compute.amazonaws.com, pour toutes les autres régions (en dehors de us-east-1)
- (Facultatif) **\*.salesforce.com**, **id.tableau.com** et **identity.idp.tableau.com** si l’authentification multifacteur (MFA) avec l’authentification Tableau (Tableau avec MFA) est activée pour votre site et que votre environnement utilise des proxies qui empêchent les clients d’accéder à d’autres services nécessaires
- (Facultatif) **crash-artifacts-747369.s3.amazonaws.com**, utilisé pour recevoir des rapports de vidage après incident
- (Facultatif) **s3-us-west-2-w.amazonaws.com**, utilisé pour recevoir des rapports de vidage après incident
- (Facultatif) **s3-w-a.us-west-2.amazonaws.com**, utilisé pour recevoir des rapports de vidage après incident
- (Facultatif) **bam.nr-data.net**, utilisé pour les plates-formes analytiques Web de New Relic
- (Facultatif) **js-agent.newrelic.com**, envoie des données de performances à New Relic