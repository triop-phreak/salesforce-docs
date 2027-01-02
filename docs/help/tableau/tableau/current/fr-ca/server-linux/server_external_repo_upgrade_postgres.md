---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7566a94d95c60e29c3577537db8cfe7484095d02bd8331f141cf2f024635de2
title: Mettre à niveau Tableau Server avec un référentiel externe pour une nouvelle version majeure de PostgreSQL
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_external_repo_upgrade_postgres.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_external_repo_upgrade_postgres.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 874b29ebb5fb1c86033b15392e7f7b02e0d392b4ff689f18e4f15ca177c268a0
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Mettre à niveau Tableau Server avec un référentiel externe pour une nouvelle version majeure de PostgreSQL

**Important :** Depuis la version 2026.3, Tableau Server installe des services requérant l’extension pgvector dans la base de données PostgreSQL (référentiel). Cette extension est déjà installée depuis Tableau Server version 2026.2. Toutefois, avec un référentiel externe, il faudra peut-être installer et configurer vous-même l’extension pgvector. Pour plus d’informations, consultez [À propos de Tableau Server et de l’extension pgvector dans PostgreSQL](https://help.tableau.com/current/server-linux/fr-ca/server_repository_pgvector.htm).

En cas de changement dans les exigences de version majeure PostgreSQL pour Tableau Server, vous devez suivre quelques instructions spécifiques pour assurer le succès de votre mise à niveau Tableau Server. Par exemple, Tableau Server 2020.4 exige que le référentiel utilise la version 12 de PostgreSQL. Il s’agit d’un changement de version majeure par rapport à la version PostgreSQL 9.x utilisée dans les versions de Tableau Server antérieures à 2020.4. Donc, si vous mettez à niveau d’une version antérieure de Tableau Server à la version 2020.4 ou ultérieure, vous devez prendre les mesures décrites dans les sections suivantes pour terminer la mise à niveau.

Cette rubrique inclut également la compatibilité du produit entre PostgreSQL et Tableau Server.

## Avant la mise à niveau

Vous ne pouvez pas effectuer une mise à niveau sur place pour mettre à jour la version de PostgreSQL de votre instance PostgreSQL DB existante sur Amazon RDS ou Azure Database pour PostgreSQL DB. Au lieu de cela, vous devez créer une nouvelle instance et pointer Tableau Server vers la nouvelle instance pendant la mise à niveau. Utilisez les informations suivantes pour créer une nouvelle instance et préparer la mise à niveau :

1. Créez une nouvelle instance de l’instance de base de données PostgreSQL :
    1. [Créer une instance de base de données PostgreSQL sur AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/fr-ca/server_external_repo_configure_RDS.htm)
    2. [Créer une instance Azure Database PostgreSQL sur Azure](https://help.tableau.com/current/server-linux/fr-ca/server_external_repo_configure_Azure.htm)
    3. [Créer une instance PostgreSQL sur Google Cloud](https://help.tableau.com/current/server-linux/fr-ca/server_external_repo_configure_gcp.htm)
    4. [Créer une base de données PostgreSQL en tant qu’installation autonome](https://help.tableau.com/current/server-linux/fr-ca/server_external_repo_configure_standalone.htm)
2. Les connexions SSL ne sont **pas** obligatoires mais recommandées. Si vous souhaitez configurer des connexions SSL pour les communications entre Tableau Server et le référentiel externe, procédez comme suit :
    - **Amazon RDS :** consultez [Utilisation de SSL pour chiffrer la connexion à une instance de base de données](https://docs.aws.amazon.com/fr-ca/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL).
    - **Azure Database :** consultez [Configurer la connectivité TLS dans Azure Database pour PostgreSQL](https://docs.microsoft.com/fr-ca/azure/postgresql/concepts-ssl-connection-security).
    - **Instance Google Cloud :** voir [Configuration des certificats SSL/TLS](https://www.google.com/url?q=https://cloud.google.com/sql/docs/postgres/configure-ssl-instance&sa=D&source=docs&ust=1635271250769000&usg=AOvVaw3YRZJ0JQdXSkhNjdOxhuww)
    - **Instance PostgreSQL autonome :** consultez [Configurer SSL](https://help.tableau.com/current/server-linux/fr-ca/server_external_repo_configure_standalone.htm#configure-ssl).
3. Créez un fichier de configuration pour la nouvelle instance que vous avez créée à l’étape 1.
    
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
        
        - **Amazon RDS :** utilisez « rails » comme nom d’utilisateur. Il s’agit de l’utilisateur que vous avez spécifié lors de la création de l’instance RDS.
            
            > [!IMPORTANT]
            > 
            > Vous devez utiliser « rails » comme masterUsername. Ceci est nécessaire pour que le référentiel externe fonctionne correctement avec Tableau Server.
        - **Azure Database, instance de Google Cloud ou instance de PostgreSQL autonome :** choisissez un nom d’utilisateur qui répond à vos exigences. Nous vous recommandons d’utiliser **postgres** comme nom d’utilisateur Administrateur. Si vous choisissez d’utiliser un nom d’utilisateur différent, assurez-vous que le nom d’utilisateur ne commence pas par **pg** ou **azure**. Le nom d’utilisateur ne peut pas non plus être **rails**, **tblwgadmin**, **tableau**, **readonly** ou **tbladminviews**.
    - **masterPassword :** il s’agit du même mot de passe que vous avez spécifié lors de la création de l’instance de base de données PostgreSQL.
    - **host :** il s’agit du point de terminaison de votre instance de base de données PostgreSQL.
    - **port :** port de base de données que vous avez spécifié lors de la création de l’instance de base de données PostgreSQL. Le port par défaut pour PostgreSQL est 5432.

## Mises à niveau de Tableau Server

**Remarque :** si vous utilisez le référentiel externe Tableau Server, vous devez mettre à niveau Tableau Server à l’aide de l’option de ligne de commande.

Ce qui suit sont les étapes de haut niveau pour la configuration des paramètres du référentiel externe lors de l’exécution du script de mise à niveau.

Pour une procédure complète du processus de mise à niveau de Tableau Server, consultez [Mise à niveau depuis des versions antérieures](https://help.tableau.com/current/server-linux/fr-ca/sug_plan.htm).

1. Sur Tableau Server, ouvrez une invite de commande en tant qu’administrateur.
    
    **Remarque :** Vous devez ouvrir un nouveau volet de commande car le programme d’installation met à jour le chemin d’accès à la nouvelle installation.
2. Accédez au dossier de scripts de votre nouvelle installation.
    
    Par défaut :
    
    `/opt/tableau/tableau_server/packages/scripts.<version_code>/`
3. Exécutez le script de mise à niveau et spécifiez le fichier de configuration et le certificat SSL :
    
    `upgrade-tsm --external-repository-config-file=<json config file> --external-repository-cert-file=<SSL certificate file>`

## Compatibilité du produit

Le tableau ci-dessous répertorie la version de PostgreSQL qui est prise en charge avec Tableau Server. Utilisez ce tableau pour déterminer la version de PostgreSQL à installer pour votre référentiel externe.

  
**Prise en charge d’Amazon RDS :** le référentiel externe utilisant Amazon RDS est pris en charge avec Tableau Server version 2019.3 et ultérieure.  
**Prise en charge de base de données Azure :** le référentiel externe utilisant l’instance de base de données Azure est pris en charge avec Tableau Server version 2020.4 et ultérieure.

**Prise en charge de Google Cloud :** le référentiel externe utilisant une instance de Google Cloud SQL est pris en charge sur Tableau Server version 2021.4 et ultérieure.  
**Prise en charge de l’instance PostgreSQL autonome :** le référentiel externe utilisant une installation autonome de la base de données PostgreSQL est pris en charge avec Tableau Server version 2021.2 et ultérieure.

Prise en charge de la plateforme Google Cloud : le référentiel externe utilisant une instance PostgreSQL sur la plateforme Google Cloud est pris en charge sur Tableau Server versions 2021.4 et ultérieures.

**Remarque:** la version compatible maximale pour toute version de Tableau Server est la version majeure minimale ou toute mise à jour mineure de celle-ci. Par exemple, si la version compatible minimale de PostgreSQL est 17.7, la version compatible maximale est 17.x où <x> est égal ou supérieur à 7.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Version de Tableau Server</th><th>Versions compatibles minimales de PostgreSQL</th></tr><tr><td><p>2022.3.0 - 2022.3.7</p><p>2023.1.0 - 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17 - 2022.1.19<p>2022.3.8 - 2022.3.19</p><p>2023.1.5 - 2023.1.15</p><p>2023.3.0 - 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 - 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 - 2024.2.13<p>2025.1.0 - 2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 - 2024.2.16 <p>2025.1.7 - 2025.1.9</p></td><td>15,13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 - 2025.3.5</p></td><td>15.14</td></tr><tr><td>2025.3.6</td><td>15,16</td></tr><tr><td><p>2026.2.x - 2026.3.x</p></td><td>17,7</td></tr></tbody></table>

Compatibilité héritée

Le tableau ci-dessous comprend deux colonnes :

1. la version de PostgreSQL livrée avec Tableau Server, qui est la version installée avec Tableau Server pour les référentiels locaux.
2. Toutes les versions PostgreSQL alternatives prises en charge pour le référentiel externe.

**Remarques :**  
\- Pour les versions de PostgreSQL antérieures à la version 10, les deux premiers chiffres indiquent la version majeure, et la version mineure est représentée par le dernier chiffre. Par exemple, dans la version 9.4.1, 9.4 indique la version majeure et le .1 indique la version mineure.  
\- Pour les versions de PostgreSQL 10 ou ultérieures, le premier chiffre indique la version majeure, et la version mineure est représentée par le dernier chiffre. Par exemple, dans la version 11.1, 11 est la version majeure et .1 est la version mineure.  
\- Il est toujours possible d’utiliser, avec le référentiel externe, une version de PostgreSQL avec une version majeure égale à, et une version mineure supérieure à la version Postgres livrée avec Tableau Server, ainsi que toutes les versions plus anciennes explicitement autorisées.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr style="height: 35px;"><td>Version de Tableau Server</td><td>Version de PostgreSQL (livrée avec Tableau Server)</td><td>Versions PostgreSQL alternatives prises en charge pour le référentiel externe</td></tr><tr><td>2019.3 - 2019.3.3</td><td>9.6.11</td><td><p>9.6.x, où x est supérieur à 11</p></td></tr><tr><td>2019.3.4 - 2019.3.10</td><td>9.6.15</td><td>9.6.x, où x est supérieur à 15</td></tr><tr><td>2019.3.11 - 2019.3.14</td><td>9.6.17</td><td>9.6.15 ou 9.6.x, où x supérieur à 17</td></tr><tr><td>2019.4 - 2019.4.1</td><td>9.6.14</td><td>9.6.x, où x est supérieur à 14</td></tr><tr><td>2019.4.2 - 2019.4.6</td><td>9.6.15</td><td>9.6.x, où x est supérieur à 15</td></tr><tr><td>2019.4.7 - 2019.4.13</td><td>9.6.17</td><td>9.6.15 ou 9.6.x, où x est supérieur à 17</td></tr><tr><td>2020.1 - 2020.1.6</td><td>9.6.15</td><td>9.6.x, où x est supérieur à 15</td></tr><tr><td>2020.1.7 - 2020.3.2</td><td>9.6.17</td><td>9.6.15 ou 9.6.x, où x est supérieur à 17</td></tr><tr><td>2020.4 - 2021.4</td><td>12.8</td><td><p>12.8 ou 12.x, où x est supérieur à 8</p></td></tr><tr><td>2022.1 et versions ultérieures</td><td>13.3</td><td>13.3 ou 13.x où x est supérieur à 3</td></tr></tbody></table>

## Qui peut le faire?

Les administrateurs Tableau Server peuvent mettre à niveau et configurer Tableau Server.