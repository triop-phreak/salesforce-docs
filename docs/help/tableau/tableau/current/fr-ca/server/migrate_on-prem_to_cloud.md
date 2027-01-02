---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 226d0437b2ba5f6cdf361c51c2ea16955b997e3e0aceddee50987e65fae565c4
title: Migrer Tableau Server d’un ordinateur sur site vers une machine virtuelle dans le nuage
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/migrate_on-prem_to_cloud.md
canonical_url: https://help.tableau.com/current/server/fr-ca/migrate_on-prem_to_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db9b731e1b7a81957f74f49b21806ce60e20b1191c4c6f1fc11ef4d571e1b61c
description: Migrate Tableau Server from an on-premises computer to a VM in the cloud.
---
[Passer au contenu principal](#main-content)

# Migrer Tableau Server d’un ordinateur sur site vers une machine virtuelle dans le nuage

Vous pouvez migrer Tableau Server d’un ordinateur de votre centre de données vers une machine virtuelle (MV) dans le nuage. Dans le cadre de cette migration, vous devrez déplacer divers données et paramètres de configuration Tableau Server depuis votre ordinateur sur site vers une machine virtuelle dans le nuage où Tableau Server est installé.

**Remarque :** cette opération inclut des étapes que vous devrez peut-être effectuer avec la ligne de commande TSM. Pour utiliser l’interface en ligne de commande TSM, vous avez besoin d’un accès administrateur sur l’un des nœuds de votre installation et d’informations d’identification administrateur TSM pour exécuter des commandes TSM.

### Conditions préalables

Avant de migrer Tableau Server d’un ordinateur sur site vers une machine virtuelle dans le nuage, assurez-vous que les conditions préalables suivantes sont remplies :

- Vous disposez d’un compte et d’un environnement configurés sur votre fournisseur de nuage. Pour plus d’informations, consultez :
    - [Installer Tableau Server sur Amazon Web Services](https://help.tableau.com/current/server/fr-ca/ts_aws_welcome.htm)
    - [Installer Tableau Server sur Google Cloud Platform](https://help.tableau.com/current/server/fr-ca/ts_gcp_welcome.htm)
    - [Installer Tableau Server sur Microsoft Azure](https://help.tableau.com/current/server/fr-ca/ts_azure_welcome.htm)
    - [Installer Tableau Server sur Alibaba Cloud](https://help.tableau.com/current/server/fr-ca/ts_alibaba_welcome.htm)
- Lisez [Préparer la mise à niveau](https://help.tableau.com/current/server/fr-ca/server-upgrade-prepare.htm) et [Sauvegarder les données Tableau Server](https://help.tableau.com/current/server/fr-ca/db_backup.htm) pour préparer la migration.

### Pour migrer Tableau Server vers une MV dans le nuage

1. Assurez-vous qu’il n’y a pas de tâches en arrière-plan en cours d’exécution, telles que des actualisations d’extraits, la publication de classeurs, etc. Si Tableau Server est inactif, notez tous les types de connexion de source de données utilisés afin de pouvoir installer les pilotes appropriés sur la nouvelle instance Tableau Server sur la MV dans le nuage.
2. Arrêtez Tableau Server. À l’invite de commande, entrez :
    
    [`tsm stop`](https://help.tableau.com/current/server/fr-ca/cli_stop_tsm.htm)
3. Une fois que Tableau Server est arrêté, effectuez une sauvegarde complète, en suivant les étapes décrites dans [Préparer la mise à niveau](https://help.tableau.com/current/server/fr-ca/server-upgrade-prepare.htm) et [Sauvegarder les données Tableau Server](https://help.tableau.com/current/server/fr-ca/db_backup.htm). La sauvegarde va vous permettre de restaurer vos données Tableau Server. Vous utiliserez cette sauvegarde pour restaurer vos données Tableau Server sur la machine virtuelle dans le nuage.
4. Déplacez la sauvegarde hors du serveur et stockez-la en toute sécurité. Par exemple, vous pouvez stocker votre sauvegarde sur un stockage dans le nuage, par exemple Amazon S3, Google Drive, etc.
5. Si vous utilisez SSL sur le serveur sur site, faites une copie du dossier SSL. Veillez à noter toutes les règles de sécurité, par exemple, les règles de pare-feu, les ports, etc. pour éviter les problèmes de communication entre les différents éléments de votre infrastructure et votre nouveau Tableau Server sur la MV dans le nuage.
6. Supprimez toutes les entrées DNS à l’aide de l’adresse IP des Tableau Server sur site afin de pouvoir les réaffecter à Tableau Server sur la machine virtuelle dans le nuage.
7. Lancez une MV dans le nuage qui répond aux recommandations Tableau Server.
8. Installez Tableau Server sur la MV dans le nuage. Pour plus d’informations, consultez :
    - [Installer Tableau Server sur Amazon Web Services](https://help.tableau.com/current/server/fr-ca/ts_aws_welcome.htm)
    - [Installer Tableau Server sur Google Cloud Platform](https://help.tableau.com/current/server/fr-ca/ts_gcp_welcome.htm)
    - [Installer Tableau Server sur Microsoft Azure](https://help.tableau.com/current/server/fr-ca/ts_azure_welcome.htm)
    - [Installer Tableau Server sur Alibaba Cloud](https://help.tableau.com/current/server/fr-ca/ts_alibaba_welcome.htm)
9. Une fois l’installation terminée, copiez tous les fichiers SSL vers Tableau Server sur la MV dans le nuage, et restaurez la sauvegarde sur votre nouveau serveur.
10. Configurez Tableau Server sur la MV dans le nuage et installez tous les éléments relatifs à SSH et aux ports.
    
    **Remarque :** Si vous modifiez l’adresse IP/port de la base de données, vous devrez peut-être mettre à jour toutes les données de connexion.
11. Copiez votre fichier de sauvegarde _.tsbak_ sur l’emplacement de dossier spécifié par la variable `basefilepath.backuprestore`. Par défaut, il s’agit du dossier suivant : `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\`.
    
    **Remarque :** vous pouvez modifier l’emplacement du fichier de sauvegarde. Pour plus d’informations, consultez [Chemins d’accès des fichiers tsm](https://help.tableau.com/current/server/fr-ca/cli_default_filepaths_tsm.htm).
12. Ensuite, arrêtez Tableau Server. À l’invite de commande, entrez :
    
    [`tsm stop`](https://help.tableau.com/current/server/fr-ca/cli_stop_tsm.htm)
13. Restaurez vos données en production sans information de configuration vers votre nouvelle installation Tableau Server. À l’invite de commande, entrez :
    
    `[tsm maintenance restore](https://help.tableau.com/current/server/fr-ca/cli_maintenance_tsm.htm#tsm3) -f <filename>`
    
    où `<filename>` est le nom du fichier _.tsbak_ que vous avez copié à l’étape 11.
    
    Pour plus d’informations sur la restauration des données Tableau Server, consultez [Restaurer à partir d’une sauvegarde](https://help.tableau.com/current/server/fr-ca/db_restore.htm).
14. Démarrez le serveur. À l’invite de commande, entrez :
    
    [`tsm start`](https://help.tableau.com/current/server/fr-ca/cli_start_tsm.htm)
15. **Installations distribuées uniquement :** Installez Tableau Server sur les nouvelles machines virtuelles que vous souhaitez ajouter à votre nouveau groupement Tableau Server dans le nuage. Pour plus d’informations, consultez :
    - [Installer et configurer des nœuds supplémentaires](https://help.tableau.com/current/server/fr-ca/install_additional_nodes.htm)
    - [Déploiement automatique de Tableau Server sur AWS dans un environnement distribué](https://help.tableau.com/current/server/fr-ca/ts_aws_multiple_server.htm)
    - [Déploiement automatique de Tableau Server sur Google Cloud Platform dans un environnement distribué](https://help.tableau.com/current/server/fr-ca/ts_gcp_multiple_server.htm)
    - [Déploiement automatique de Tableau Server sur Microsoft Azure dans un environnement distribué](https://help.tableau.com/current/server/fr-ca/ts_azure_multiple_server.htm)
    - [Déploiement automatique de Tableau Server sur Alibaba Cloud dans un environnement distribué](https://help.tableau.com/current/server/fr-ca/ts_alibaba_multiple_server.htm)
16. Testez votre Tableau Server sur votre MV dans le nuage pour vous assurer qu’il fonctionne comme prévu. Si votre Tableau Server fonctionne correctement dans le nuage, vous pouvez désactiver votre clé produit Tableau Server sur site et utiliser cette même clé produit pour activer votre Tableau Server sur la MV dans le nuage.
    
    **Remarque :** Si vous ne disposez pas d’une connexion Internet, vous êtes invité à créer un fichier d’activation hors ligne pour terminer le processus de désactivation. Pour plus d’informations, consultez [Désactiver Tableau Server hors ligne](https://help.tableau.com/current/server/fr-ca/deactivate_off.htm).
17. Il est possible d’activer trois fois la même clé produit Tableau Server : une pour l’environnement de production, une pour l’environnement de test et une pour un environnement QA. Après avoir testé votre nouvelle installation Tableau Server et confirmé qu’elle est prête pour la production, vous devez désactiver votre version de production précédente de Tableau Server, puis la désinstaller. Pour désactiver la version précédente, consultez [tsm licenses deactivate](https://help.tableau.com/current/server/fr-ca/cli_licenses_tsm.htm#TSMDeactivate).
    
    **Remarque :** si vous ne disposez pas d’une connexion Internet, vous êtes invité à créer un fichier d’activation hors ligne pour terminer le processus de désactivation. Pour connaître la procédure, consultez la section [Désactiver Tableau Server hors ligne](https://help.tableau.com/current/server/fr-ca/deactivate_off.htm).