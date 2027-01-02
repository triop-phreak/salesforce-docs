---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2fa2c7ea68214f9214bbbd3548f32ad285bdd8d9c71a2cda519ed8598edd5772
title: Service de file d’attente de messages externe (RabbitMQ) pour Tableau Resource Monitoring Tool
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/rmt-external-messagequeue.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/rmt-external-messagequeue.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d3cefd6a821bb29f29611963c565eb67c6a37f1a2624f6cb82ec1e6bc59c465
description: Configure an external RabbitMQ message queue service for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Service de file d’attente de messages externe (RabbitMQ) pour Tableau Resource Monitoring Tool

Le Tableau Resource Monitoring Tool utilise RabbitMQ comme service de file d’attente de messages pour collecter les données des Agents et les transférer au Serveur RMT. Ces informations de file d’attente sont traitées et éventuellement stockées dans le référentiel RMT (base de données PostgreSQL).

Avant la version 2022.3, le service de file d’attente de messages RabbitMQ était automatiquement installé avec le Serveur RMT et c’était la seule configuration disponible. Depuis la version 2022.3 de RMT, vous pouvez reconfigurer RMT Server de manière à utiliser un service RabbitMQ hébergé en externe. Lorsque RMT Server est configuré pour utiliser un service de file d’attente de messages hébergé en externe, nous l’appelons Service de file d’attente de messages externe.

Avec cette nouvelle option ajoutée dans la version 2022.3, RMT Server peut être configuré des manières suivantes :

- **Continuer à utiliser le service de file d’attente des message externe installé localement :** dans ce cas de figure, la base de données RabbitMQ qui est automatiquement installée avec le Serveur RMT sur la même machine sera utilisée comme référentiel pour le Serveur RMT, et aucune autre modification ne sera apportée à cette configuration.
- **Configurer le Serveur RMT de manière à utiliser un service de file d’attente de messages externe :** cela signifie que RabbitMQ utilisé par RMT est hébergé en externe. Actuellement, seul AWS AMQ est pris en charge en tant que plate-forme d’hébergement pour RabbitMQ. Étant donné que tous les messages des Agents passent par RabbitMQ, l’hébergement en externe libère des ressources de la machine sur laquelle le Serveur RMT est installé.

Pour configurer et gérer le service de file d’attente de messages externe, vous devez avoir une bonne compréhension de la plate-forme AWS AMQ. Nous vous recommandons de consulter la [Documentation sur le site AWS](https://docs.aws.amazon.com/fr_fr/amazon-mq/latest/developer-guide/welcome.html). Vous devrez également savoir comment configurer et gérer le service de file d’attente de messages externe pour RMT. Cette rubrique vous fournira ces informations dans les sections ci-dessous.

## Nouvelle installation de Resource Monitoring Tool

Les instructions fournies dans cette section s’appliquent à une nouvelle installation de Resource Monitoring Tool . Si vous avez une installation existante et que vous souhaitez déplacer votre RabbitMQ local vers une configuration hébergée en externe, consultez la section [Installations existantes de Tableau Resource Monitoring Tool](#Existing) dans cette rubrique.

Utilisez les étapes suivantes pour installer Tableau Resource Monitoring Tool et reconfigurer le Serveur RMT de manière à utiliser un service de file d’attente de messages externe :

1. **Créez Amazon AMQ pour RabbitMQ** pour héberger le service de file d’attente de messages externe avec les recommandations suivantes :
    
    - Utilisez le moteur RabbitMQ comme type de moteur. Pour connaître la version de RabbitMQ, consultez la section Compatibilité des produits.
    - Utilisez la même version par défaut que celle utilisée lorsque RabbitMQ est installé localement. Pour plus d’informations, consultez le tableau de compatibilité des produits.
    - Utilisez un broker à instance unique.
    - Spécification de l’instance : mq.m5.large, 2 processeurs virtuels/8 GiB de RAM.
    - Créez un nom d’utilisateur/mot de passe RabbitMQ.
    
    Pour en savoir plus, consultez [Utilisation d’Amazon MQ pour RabbitMQ](https://docs.aws.amazon.com/fr_fr/amazon-mq/latest/developer-guide/working-with-rabbitmq.html) sur le site de documentation d’AWS.
2. **Testez la connexion du Serveur RMT** au broker de messages en copiant l’URL de la console Web RabbitMQ depuis la page AWS MQ et collez-la dans un navigateur Web sur le Serveur RMT. Connectez-vous via le nom d’utilisateur et le mot de passe que vous avez créés lors de la configuration du broker.
3. Suivez les instructions de cette rubrique pour **installer le Serveur RMT**, mais **ignorez les étapes de création d’un environnement. Vous y viendrez plus tard après avoir configuré le Serveur RMT de manière à ce qu’il utilise le référentiel externe.**
4. Exécutez la commande rmtadmin setup comme suit pour configurer le service de file d’attente de messages externe RabbitMQ :
    
    `rmtadmin master-setup --mq-config=external --mq-server=aws_amq_servername --mq-vhost='/' --mq-port=5671 --mq-username=aws_amq_username --mq-password='aws_amq_password' --mq-tls-certificate-host=aws_amq_servername`
5. Créez maintenant un environnement et téléchargez le fichier bootstrap.
    
    - Exécutez la commande suivante pour créer un environnement : `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
    - Téléchargez le fichier bootstrap pour enregistrer les Agents : `rmtadmin bootstrap-file --env=<myenvironment> --filename<The absolute or relative path including the file name>`
        
        Les étapes sont décrites en détail dans la rubrique [Installer le Serveur RMT à la ligne de commande](https://help.tableau.com/current/server-linux/fr-fr/rmt-admin-master-install-cli.htm).
6. Réenregistrez les Agents sur les nœuds Tableau Server en suivant les instructions de la rubrique [Installer l’Agent à la ligne de commande](https://help.tableau.com/current/server-linux/fr-fr/rmt-admin-agent-install-cli.htm).

## Installations existantes de Tableau Resource Monitoring Tool

Dans cette version, pour configurer le service de messagerie externe, vous devrez essentiellement commencer par une nouvelle installation de Tableau Resource Monitoring Tool en suivant les étapes décrites dans la [section ci-dessus](#New).

## Meilleures pratiques de mise à niveau

Voici les étapes générales que vous devez suivre si vous souhaitez effectuer une mise à niveau vers une version 2022.3 ou ultérieure et migrer vers l’utilisation d’un service de file d’attente de messages externe en même temps.

**Migration avec recréation de l’environnement :**

1. Mettez à niveau le Serveur RMT et tous les Agents vers la version 2022.3 ou ultérieure
2. Créez un service broker pour Amazon AMQ.
3. Configurez le Serveur RMT pour qu’il utilise le service de file d’attente de messages externe
4. Recréez des environnements et réenregistrez tous les Agents
5. Recréez toutes les configurations personnalisées.

**Remarque** : vous allez perdre certaines données de traitement des événements et du matériel et vous devrez également reconfigurer les seuils d’incident.

### Étapes de mise à niveau avec l’activation de TLS pour RabbitMQ

Étant donné que les agents des versions antérieures à 2022.3 communiquent à l’aide d’une connexion non chiffrée au service de file d’attente de messages RabbitMQ, lors de la mise à niveau vers la version 2022.3 ou ultérieure, ces agents doivent être mis à jour de manière à utiliser les nouveaux détails de connexion sécurisée. Voici les étapes à suivre :

1. Après avoir terminé les étapes de mise à niveau décrites dans la section ci-dessus, arrêtez tous les agents en exécutant la commande suivante :
    
    `rmtadmin stop --agent`
2. Téléchargez le fichier bootstrap de l’environnement en exécutant la commande suivante :
    
    `rmtadmin bootstrap-file --env<myenvironment> --filename <The absolute or relative path including the file name>`
3. Exécutez la commande suivante sur chaque machine sur lequel l’Agent est installé :
    
    `rmtadmin rotate-mq-certificate <BOOTSTRAP_FILE> --username=<RMT Server Username> --password-file=<RMT Server Password file name>`
4. Redémarrez chaque ordinateur d’Agent après avoir exécuté avec succès la commande `rmtadmin rotate-mq-certificate`.

## Compatibilité produit

Ce tableau répertorie uniquement les versions 2022.3 et ultérieures de RMT, car la file d’attente de messages externe n’est disponible qu’à partir de la version 2022.3 et ultérieure.

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td>Version RMT</td><td>Version RabbitMQ livrée avec RMT</td><td>Prise en charge de la version RabbitMQ pour le service de file d’attente de messages externe</td></tr><tr><td>22.3</td><td>3.10.5</td><td>3.10.5</td></tr></tbody></table>

## Qui dispose des autorisations nécessaires ?

Pour installer Resource Monitoring Tool, vous devez avoir tous les éléments suivants :

- Compte utilisateur avec accès sudo complet.
- Rôle sur le site d’administrateur Tableau Server.
- Compte administrateur Resource Monitoring Tool.