---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 044b46f2112961c0572e9696957cf1ae24c2884fbf3c242c419332d947362a62
title: Service de mise en file d’attente de messages externes (RabbitMQ) pour Tableau Resource Monitoring Tool
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/rmt-external-messagequeue.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/rmt-external-messagequeue.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 05d06d86f4efe74120934877543c8f8b24609636219c9f8f9ff6bea56b5dc9df
description: Configure an external RabbitMQ message queue service for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Service de mise en file d’attente de messages externes (RabbitMQ) pour Tableau Resource Monitoring Tool

Tableau Resource Monitoring Tool utilise RabbitMQ comme service de mise en file d’attente de messages pour collecter les données des agents et les transmettre au serveur RMT. Cette information dans la file d’attente est traitée et finalement stockée dans le référentiel RMT (base de données PostgreSQL).

Avant la version 2022.3, le service de mise en file d’attente de messages RabbitMQ était installé automatiquement avec le serveur RMT et c’était la seule configuration disponible. Depuis la version 2022.3 de RMT, vous pouvez reconfigurer le serveur RMT de manière à ce qu’il utilise un service RabbitMQ hébergé en externe. Lorsque le serveur RMT est configuré pour utiliser un service de mise en file d’attente de messages hébergé en externe, nous l’appelons le service de mise en file d’attente de messages externes.

Grâce à l’ajout de cette nouvelle option dans la version 2022.3, le serveur RMT peut être configuré comme suit :

- **Continuer à utiliser le service de mise en file d’attente de messages installé localement :** cela signifie que le logiciel RabbitMQ installé automatiquement avec le serveur RMT sur le même ordinateur sera utilisé comme service de messages pour le serveur RMT, et aucune nouvelle configuration ne sera effectuée.
- **Configurer le serveur RMT pour utiliser un service de mise en file d’attente de messages externes :** cela signifie que le logiciel RAbbitMQ que RMT utilise est hébergé hors du serveur RMT. AWS AMQ est la seule plateforme d’hébergement actuellement prise en charge pour RabbitMQ. Étant donné que tous les messages des agents passent par RabbitMQ, l’hébergement en externe libère les ressources de l’ordinateur où est installé le serveur RMT.

Pour configurer et gérer le service de mise en file d’attente des messages externes, il est important de bien connaître la plateforme AWS AMQ. Nous vous recommandons de consulter la [documentation y relative sur le site AWS](https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/welcome.html). Vous devrez également savoir comment configurer et gérer le service de mise en file d’attente des messages externes pour RMT. Cette rubrique vous fournira ces informations dans les sections ci-dessous.

## Nouvelle installation de Resource Monitoring Tool

Les instructions fournies dans cette section concernent une nouvelle installation de Resource Monitoring Tool. Si vous aviez déjà installé RabbitMQ et vous souhaitez déplacer votre RabbitMQ local vers une configuration hébergée en externe, consultez la section [Installations existantes de Tableau Resource Monitoring Tool](#Existing) de cette rubrique.

Suivez les étapes suivantes pour installer le Resource Monitoring Tool de Tableau et reconfigurer le serveur RMT pour utiliser un service de mise en file d’attente de messages externes :

1. **Créez Amazon AMQ pour Rabbit MQ** pour héberger le service de mise en file d’attente de messages externes avec les recommandations suivantes :
    
    - Pour le type de moteur, utilisez un moteur RabbitMQ Pour connaître la version de RabbitMQ, consultez la section Compatibilité des produits.
    - Utilisez la même version par défaut que celle utilisée lors d’une installation locale de RabbitMQ. Pour plus d’information, consultez le tableau de compatibilité des produits.
    - Utilisez un courtier à instance unique
    - Spécification de l’instance : mq.m5.large, 2 vCPU / 8 Go de RAM.
    - Créez un nom d’utilisateur et un mot de passe RabbitMQ
    
    Pour en savoir plus, consultez [Utiliser Amazon MQ pour Rabbit MQ](https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/working-with-rabbitmq.html) sur le site Documentation d’AWS.
2. **Testez la connexion entre le serveur RMT** et le courtier de messages en copiant l’URL de la console Web RabbitMQ depuis la page AWS MQ et en la collant dans un navigateur Web sur le serveur RMT. Connectez-vous en utilisant le nom d’utilisateur et le mot de passe créés lors de la configuration du courtier
3. Suivez les instructions de cette rubrique pour **installer le serveur RMT**, mais **ignorez les étapes de création d’un environnement.** **Vous le ferez plus tard après avoir configuré le serveur RMT pour utiliser le référentiel externe.**
4. Exécutez le fichier de configuration rmtadmin comme suit pour configurer le service de mise en file d’attente de messages externes Rabbit MQ.
    
    `rmtadmin master-setup --mq-config=external --mq-server=aws_amq_servername --mq-vhost='/' --mq-port=5671 --mq-username=aws_amq_username --mq-password='aws_amq_password' --mq-tls-certificate-host=aws_amq_servername`
5. Maintenant, créez un environnement et téléchargez le fichier bootstrap.
    
    - Exécutez la commande suivante pour créer un environnement : `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
    - Téléchargez le fichier bootstrap pour enregistrer les agents : `rmtadmin bootstrap-file --env=<myenvironment> --filename<The absolute or relative path including the file name>`
        
        Les étapes sont décrites en détail dans la rubrique [Installer le Serveur RMT à la ligne de commande](https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-master-install-cli.htm).
6. Réenregistrez les agents sur les nœuds Tableau Server en suivant les instructions de la rubrique [Installer l’Agent à la ligne de commande](https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-agent-install-cli.htm).

## Installations existantes de Tableau Resource Monitoring Tool

Dans cette version, pour configurer le service de messagerie externe, vous devrez en principe commencer par une nouvelle installation de Tableau Resource Monitoring Tool en suivant les étapes décrites dans la [section ci-dessus](#New).

## Meilleures pratiques en matière de mise à niveau

Vous devez suivre les étapes générales ci-après si vous souhaitez passer à la version 2022.3 ou une version ultérieure et migrer parallèlement vers l’utilisation d’un service de mise en file d’attente de messages externes.

**Migration avec recréation de l’environnement :**

1. Mettez à niveau le serveur RMT et tous les agents vers la version 2022.3 ou ultérieure.
2. Créez un service de courtier Amazon AMQ.
3. Configurez le serveur RMT pour qu’il utilise le service de mise en file d’attente de messages externes.
4. Recréez les environnements et réenregistrez tous les Agents
5. Recréez les configurations personnalisées.

**Remarque :** vous perdrez certaines données relatives au traitement des événements et de matériel et vous devrez également reconfigurer les seuils d’incidents.

### Étapes de mise à niveau avec l’activation de TLS pour RabbitMQ

Étant donné que les agents des versions antérieures à 2022.3 communiquent à l’aide d’une connexion non chiffrée au service de file d’attente de messages RabbitMQ, lors de la mise à niveau vers la version 2022.3 ou ultérieure, ces agents doivent être mis à jour pour utiliser les nouveaux détails de connexion sécurisée. Les étapes pour ce faire sont les suivantes :

1. Après avoir terminé les étapes de mise à niveau décrites dans la section ci-dessus, arrêtez tous les agents en exécutant la commande suivante :
    
    `rmtadmin stop --agent`
2. Téléchargez le fichier de démarrage de l’environnement en exécutant la commande suivante :
    
    `rmtadmin bootstrap-file --env<myenvironment> --filename <The absolute or relative path including the file name>`
3. Exécutez la commande suivante sur chacun des ordinateurs où l’agent est installé :
    
    `rmtadmin rotate-mq-certificate <BOOTSTRAP_FILE> --username=<RMT Server Username> --password-file=<RMT Server Password file name>`
4. Redémarrez chaque ordinateur Agent après avoir exécuté avec succès la commande `rmtadmin rotate-mq-certificate`.

## Compatibilité du produit

Ce tableau répertorie uniquement les versions 2022.3 et ultérieures de RMT, car la file d’attente de messages externes n’est disponible qu’à partir de la version 2022.3 et ultérieure.

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td>Version RMT</td><td>Version de RabbitMQ livrée avec RMT</td><td>Versions de RabbitMQ prises en charge pour le service de mise en file d’attente de messages externes</td></tr><tr><td>22,3</td><td>3.10.5</td><td>3.10.5</td></tr></tbody></table>

## Qui peut le faire?

Pour installer Resource Monitoring Tool, vous devez avoir tous les éléments suivants :

- Compte utilisateur avec accès sudo complet.
- Rôle sur le site d’administrateur Tableau Server.
- Compte administrateur Resource Monitoring Tool.