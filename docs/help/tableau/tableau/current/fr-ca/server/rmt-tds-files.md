---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6392ddf2468e492b2e15ea4668f674550a7158cb44deabee0c817c180e8d4f93
title: Explorer les données de surveillance à l’aide des fichiers de source de données Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/rmt-tds-files.md
canonical_url: https://help.tableau.com/current/server/fr-ca/rmt-tds-files.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a2ffe7fd5548da07c520db3d351be84214369d32cf04bc48c4eb1463f13743f6
description: Explore Resource Monitoring Tool monitoring data using Tableau data source files.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Explorer les données de surveillance à l’aide des fichiers de source de données Tableau

Tableau Resource Monitoring Tool inclut des graphiques intégrés que vous pouvez utiliser pour surveiller et analyser l’intégrité et les performances de Tableau Server. Les données Tableau Resource Monitoring Tool peuvent être téléchargés sous forme de fichiers de source de données Tableau (.tds) pour une exploration dans Tableau Desktop. Vous pouvez télécharger les fichiers à partir du menu **Admin** à l’aide de l’interface Web Resource Monitoring Tool. Cette méthode fonctionne pour les configurations de référentiel locales et externes.

![Menu déroulant d’administration sur Tableau Server.](/tableau/current/fr-ca/server/fr-ca/Img/rmt-tds-menu.png)

Voici une liste des fichiers de source de données Tableau (.tds) que vous pouvez télécharger :

- **Tâches en arrière-plan :** Inclut des données sur les tâches planifiées du gestionnaire de processus en arrière-plan, par exemple les actualisations d’extraits, les abonnements et les flux.
- **Requêtes de données :** Informations sur toutes les requêtes exécutées par Tableau Server.
- **Demandes de passerelle :** Requêtes HTTP gérées par Tableau Server incluant les détails de session du serveur VizQL.
- **Incidents :** Incidents enregistrés par Resource Monitoring Tool.
- **Performances du serveur :** Informations sur le matériel et les processus Tableau Server qui sont recueillies par Resource Monitoring Tool.
- **Entités Tableau :** Informations sur les sites, les projets, les classeurs et les vues Tableau Server recueillies par Resource Monitoring Tool.

## Exigences

- Le chiffrement utilisé est SCRAM-SHA-256 qui est pris en charge par Tableau Desktop 2020.4 et les versions ultérieures.

## Active l’accès à la base de données PostgreSQL de Resource Monitoring Tool

Le fichier source de données Tableau (.tds) contient une connexion à la base de données PostgreSQL Resource Monitoring Tool. Avant de pouvoir vous connecter au fichier .tds téléchargé, vous devez activer l’accès de l’utilisateur `readonly` à la base de données PostgreSQL Resource Monitoring Tool. Une fois que l’utilisateur `readonly` a accès, vous pouvez utiliser le nom d’utilisateur et le mot de passe `readonly` pour vous connecter à la base de données PostgresSQL Resource Monitoring Tool à partir du fichier .tds dans Tableau Desktop.

### Resource Monitoring Tool 2022.3 et versions ultérieures :

#### Resource Monitoring Tool avec référentiel local :

1. Sur l’ordinateur du serveur RMT, activez l’accès à la base de données PostgreSQL Resource Monitoring Tool pour l’utilisateur `readonly` :
    
    `rmtadmin data-access ReadOnly`
2. Redémarrez la base de données PostgreSQL Resource Monitoring Tool pour que le changement de configuration prenne effet :
    
    `rmtadmin restart --db`
3. Récupérez le mot de passe de l’utilisateur `readonly` :
    
    `rmtadmin get db.readOnlyPassword`

#### Resource Monitoring Tool avec référentiel externe :

Vous devez configurer l’instance RDS pour autoriser l’accès à partir de Tableau Desktop. Récupérez le nom d’utilisateur et le mot de passe pour la base de données PostgreSQL Resource Monitoring Tool et utilisez-les pour télécharger les fichiers .tds. Pour plus d’informations, consultez la [documentation sur le site AWS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ConnectToPostgreSQLInstance.html).

### Resource Monitoring Tool 2022.2 et versions antérieures :

1. Ouvrez le fichier `postgresql.conf` dans un éditeur de texte. Par défaut, le fichier se trouve dans : `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\data\postgresql<version>`
2. Mettez à jour `Listen_addresses = 'localhost'` à`Listen_addresses = '*'`.
    
    **Remarque :** Vous devez supprimer le ’`#`’ de cette ligne.
3. Ouvrez le fichier `pg_hba.conf` dans un éditeur de texte. Ce fichier se trouve également dans le même répertoire que le fichier `postresql.conf`. Par défaut, le fichier se trouve dans : `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\data\postgresql<version>`
4. Ajoutez ce qui suit à la fin du fichier `pg_hba.conf` puis enregistrez le fichier :
    
    `host all all 0.0.0.0/0 scram-sha-256`
    
    `host all all ::/0 scram-sha-256`
5. Redémarrez la base de données PostgreSQL Resource Monitoring Tool pour que les changements de configuration prennent effet :
    
    `rmtadmin restart --db`
6. Récupérez le mot de passe de l’utilisateur `readonly` :
    
    `rmtadmin get db.readOnlyPassword`

## Connectez-vous aux fichiers RMT .tds depuis Tableau Desktop

Une fois l’accès à la base de données PostgreSQL Resource Monitoring Tool activé pour l’utilisateur `readonly`, vous pouvez vous connecter aux fichiers .tds téléchargés depuis Tableau Desktop.

1. Dans Tableau Desktop, accédez à **Fichier > Ouvrir** et sélectionnez le fichier .tds téléchargé depuis l’interface Web Resource Monitoring Tool.
    
    **Remarque :** vous devrez peut-être installer les pilotes de la base de données PostgreSQL. Vous pouvez télécharger les pilotes à l’adresse [www.tableau.com/fr-ca/support/drivers](http://www.tableau.com/fr-ca/support/drivers).
    
    Si Tableau Desktop ne se connecte pas automatiquement à la base de données Postgres Resource Monitoring Tool après avoir ouvert le fichier .tds, vous devrez peut-être entrer manuellement le nom d’utilisateur et le mot de passe `readonly` dans la fenêtre de modification de connexion de Tableau Desktop.

## Qui peut le faire?

Administrateur Resource Monitoring Tool ou utilisateur Resource Monitoring Tool ayant un rôle serveur **Télécharger les fichiers TDS**.