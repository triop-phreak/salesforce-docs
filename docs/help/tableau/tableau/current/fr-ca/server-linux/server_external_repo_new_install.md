---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a60dc0854d96bd7205f2cc66eeb909e5befd7f20c552e7017656e0846cceadf
title: Installer Tableau Server avec le référentiel externe PostgreSQL
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_external_repo_new_install.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_external_repo_new_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fbc2b8b6cb47f5612317e8df68fb044cb5444027b38edd23bb569c3be48ed874
description: Install Tableau Server with an external PostgreSQL repository.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Installer Tableau Server avec le référentiel externe PostgreSQL

Cette rubrique décrit comment installer et configurer Tableau Server de manière à utiliser un service externe pour le référentiel Tableau Server.

## Avant l’installation

- Vous devez avoir activé Advanced Management sur votre Tableau Server.Pour plus d’informations sur Advanced Management, consultez [À propos de Tableau Advanced Management sur Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/itm_intro.htm).
- Votre environnement Tableau Server doit être l’un des services suivants :
    
    - Services en nuage public :
        - Services en nuage AWS.Pour plus d’informations sur les installations de Tableau Server sur AWS, consultez [Installer Tableau Server sur Amazon Web Services](https://help.tableau.com/current/server-linux/fr-ca/ts_aws_welcome.htm).
        - Services en nuage Azure.Pour plus d’informations sur les installations de Tableau Server sur Azure, consultez [Installer Tableau Server sur Microsoft Azure](https://help.tableau.com/current/server/fr-ca/ts_azure_welcome.htm).
        - Services en nuage Google.Pour plus d’informations sur l’installation de Tableau Server sur Google Cloud, consultez [Installer Tableau Server pour la santé sur la plateforme Google Cloud](https://help.tableau.com/current/server/fr-ca/ts_gcp_welcome.htm).
    - Sur site : Il s’agit de Tableau Server exécuté sur le matériel situé dans votre organisation ou entreprise, et non sur un nuage public.
- Vous devez avoir une instance de base de données PostgreSQL installée et prête.Vous aurez également besoin du point de terminaison de votre instance de base de données PostgreSQL.
    
    - Tableau Server sur **AWS**
        - Pour une option de serveur entièrement géré, à l’aide d’Amazon RDS, suivez les instructions détaillées dans [Créer une instance de base de données PostgreSQL sur AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/fr-ca/server_external_repo_configure_RDS.htm).
        - Pour une option de serveur autogéré : utilisez AWS EC2 et [Créer une base de données PostgreSQL en tant qu’installation autonome](https://help.tableau.com/current/server-linux/fr-ca/server_external_repo_configure_standalone.htm).
    - Tableau Server sur **Azure :**
        - Pour une option de serveur entièrement géré à l’aide d’Azure DB, consultez [Créer une instance Azure Database PostgreSQL sur Azure](https://help.tableau.com/current/server-linux/fr-ca/server_external_repo_configure_Azure.htm).
        - Pour une option de serveur autogéré, utilisez Azure VM et [Créer une base de données PostgreSQL en tant qu’installation autonome](https://help.tableau.com/current/server-linux/fr-ca/server_external_repo_configure_standalone.htm).
    - Tableau Server sur **Google Cloud :**
        - Pour une option de serveur entièrement géré utilisant une instance Google Cloud PostgreSQL, suivez les instructions de [Créer une instance PostgreSQL sur Google Cloud](https://help.tableau.com/current/server-linux/fr-ca/server_external_repo_configure_gcp.htm).
        - Pour une option de serveur autogéré, utilisez Google Cloud VM et [Créer une base de données PostgreSQL en tant qu’installation autonome](https://help.tableau.com/current/server-linux/fr-ca/server_external_repo_configure_standalone.htm).[Créer une base de données PostgreSQL en tant qu’installation autonome](https://help.tableau.com/current/server-linux/fr-ca/server_external_repo_configure_standalone.htm)
    - Si vous effectuez cette installation sur site, consultez [Créer une base de données PostgreSQL en tant qu’installation autonome](https://help.tableau.com/current/server-linux/fr-ca/server_external_repo_configure_standalone.htm)
- Téléchargez le certificat SSL :
    
    Des connexions sécurisées entre Tableau Server et le référentiel externe ne sont **pas** requises, mais sont recommandées.
    
    Si vous souhaitez configurer des connexions SSL pour les communications entre Tableau Server et le référentiel externe, procédez comme suit :
    
    - Amazon RDS : consultez [Utilisation de SSL pour chiffrer la connexion à une instance de base de données](https://docs.aws.amazon.com/fr-ca/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL).
    - Base de données Azure pour PostgreSQL : consultez [Configurer la connectivité TLS dans Azure Database pour PostgreSQL](https://docs.microsoft.com/fr-ca/azure/postgresql/concepts-ssl-connection-security).
    - Base de données Google Cloud : voir [Configurer les certificats SSL/TLS.](https://cloud.google.com/sql/docs/postgres/configure-ssl-instance#enforcing-ssl)
    - Base de données PostgreSQL autonome : le certificat CA que vous avez utilisé pour configurer SSL pour la base de données doit être copié sur le nœud initial de Tableau Server.Pour plus d’informations sur la configuration de SSL pour votre base de données PostgreSQL, consultez [Configurer SSL](https://help.tableau.com/current/server-linux/fr-ca/server_external_repo_configure_standalone.htm#configure-ssl).

## Installer et configurer Tableau Server

### Étape 1 : Créer un fichier de configuration

Créez un fichier json avec les paramètres de configuration suivants :

{
 "flavor":"<flavor name>",
 "masterUsername":"<admin user name>",
 "masterPassword":"<password>", 
 "host":"<instance host name>",
 "port":5432
}

- **flavor :** il s’agit du type de service externe que vous allez utiliser pour le référentiel Tableau Server.
    
    - Amazon RDS : utilisez « rds »
    - Base de données Azure : utilisez « azure »
    - Base de données Google Cloud : utilisez « gcp »
    - Base de données PostgreSQL autonome : utilisez « generic »
- **masterUsername :**
    
    - Amazon RDS : utilisez « rails » comme nom d’utilisateur.Il s’agit de l’utilisateur que vous avez spécifié lors de la création de l’instance RDS.
        
        > [!IMPORTANT]
        > 
        > Vous devez utiliser « rails » comme masterUsername.Ceci est nécessaire pour que le référentiel externe fonctionne correctement avec Tableau Server.
    - Base de données Azure, instance Google Cloud PostgreSQL ou base de données PostgreSQL autonome : choisissez un nom d’utilisateur qui répond à vos besoins.Nous vous recommandons d’utiliser **postgres** comme nom d’utilisateur Administrateur.Si vous choisissez d’utiliser un nom d’utilisateur différent, assurez-vous que le nom d’utilisateur ne commence pas par **pg** ou **azure**.Le nom d’utilisateur ne peut pas non plus être **rails**, **tblwgadmin**, **tableau**, **readonly** ou **tbladminviews**.
- **masterPassword :** il s’agit du même mot de passe que vous avez spécifié lors de la création de l’instance de base de données PostgreSQL.
- **host :** il s’agit du point de terminaison de votre instance de base de données PostgreSQL.
- **port :** port de base de données que vous avez spécifié lors de la création de l’instance de base de données PostgreSQL.

### Étape 2 : Installer Tableau Server et configurer le référentiel externe

**Avec l’interface en ligne de commande TSM :**

1. [Installer et initialiser TSM](https://help.tableau.com/current/server-linux/fr-ca/setup.htm) : suivez les instructions « Utiliser l’interface en ligne de commande TSM » fournies dans cette rubrique et suivez les étapes 1 à 5 pour exécuter le programme d’installation et installer TSM.
2. [Activer et enregistrer Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/activate.htm) : fournissez la clé Tableau Server et la clé Advanced Management dans l’étape d’activation.Vous devrez exécuter la commande suivante deux fois, d’abord avec la clé produit Tableau Server et ensuite avec la clé produit Advanced Management :
    
    `tsm licenses activate -k <product key>`
3. [Configurer les paramètres du nœud initial](https://help.tableau.com/current/server-linux/fr-ca/config_general.htm) : suivez les instructions « Utiliser l’interface en ligne de commande TSM » fournies dans la rubrique pour configurer les paramètres du nœud initial.
    
    > [!IMPORTANT]
    > 
    > Important!N’exécutez pas l’étape **Initialiser et démarrer Tableau Server** lorsque vous configurez le nœud initial.Après avoir terminé les autres étapes de la rubrique [Configurer les paramètres du nœud initial](https://help.tableau.com/current/server-linux/fr-ca/config_general.htm), revenez à cette page et suivez les autres instructions.
4. Configurez Tableau Server pour utiliser le référentiel externe en utilisant les commandes suivantes :

- Spécifiez les paramètres du référentiel externe en utilisant le fichier json que vous avez créé à l’étape précédente :
    
    `tsm topology external-services repository enable -f <filename>.json -c <ssl certificate file>`
    
    Le fichier json est le fichier que vous avez créé à la première étape avec les paramètres de configuration.
    
    **Remarque :** le certificat SSL n’est nécessaire que si vous utilisez des connexions chiffrées entre Tableau Server et le référentiel externe.Si ce n’est pas une nécessité pour vous, vous devez spécifier l’option --no-ssl.Dans ce cas, la commande tsm se présente ainsi :  
    `tsm topology external-services repository enable -f <filename>.json --no-ssl`
- Appliquez les modifications :
    
    `tsm pending-changes apply`

### Étape 3 : Terminer tsm Initialize

Pour initialiser et démarrer Tableau Server :

`tsm initialize --start-server --request-timeout 1800`

### Étape 4 : Terminer l’installation

[Ajouter un compte Administrateur](https://help.tableau.com/current/server-linux/fr-ca/startup.htm) et terminez l’installation.

## Qui peut le faire?

Les administrateurs Tableau Server peuvent installer et configurer Tableau Server.