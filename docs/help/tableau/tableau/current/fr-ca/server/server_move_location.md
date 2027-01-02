---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cbaeaa329e1024a3227444cf1b1da0981999d91664a07e21218f178fe7a2c031
title: Déplacer Tableau Server vers un autre lecteur
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/server_move_location.md
canonical_url: https://help.tableau.com/current/server/fr-ca/server_move_location.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 605a3429cdf8090130a2b994bad524a2e5fa6080616f185d11aa61cdaa7d9ee7
description: Move Tableau Server to another drive on Windows.
---
[Passer au contenu principal](#main-content)

# Déplacer Tableau Server vers un autre lecteur

Par défaut, Tableau Server sur Windows est installé sur le lecteur système (généralement C:\\). Cela signifie que tous les fichiers de programme et de données sont installés sur ce lecteur. Si vous avez besoin de déplacer Tableau Server vers un lecteur différent (si une nouvelle police exige que vous n’ayez pas de données d’application sur votre lecteur système, par exemple, ou si vous êtes à court d’espace sur le lecteur d’origine), vous pouvez le faire en suivant la procédure ci-dessous. Les étapes, données à titre d’exemple, expliquent comment déplacer Tableau Server d’un lecteur à un autre lecteur sur le même ordinateur. Il se peut qu’elles ne reflètent pas exactement votre installation et votre configuration. Pour savoir comment déplacer Tableau Server vers un nouvel ordinateur, consultez [Migration vers du nouveau matériel](https://help.tableau.com/current/server/fr-ca/upgrade_migrate.htm).

## Avant de commencer

Avant de commencer, assurez-vous de :

- Disposer d’une sauvegarde actuelle de vos données et des ressources de votre installation actuelle, ainsi que des paramètres exportés. Vous en aurez besoin pour restaurer votre installation de Tableau Server sur le nouveau lecteur. Pour plus d’informations sur la création d’une sauvegarde, consultez [Effectuer une sauvegarde et une restauration complètes de Tableau Server](https://help.tableau.com/current/server/fr-ca/backup_restore.htm).
    
    Vous pouvez uniquement restaurer à partir d’une sauvegarde présentant le même type de banque d’identités que le serveur en cours d’exécution. Par exemple, une sauvegarde à partir d’un serveur utilisant l’authentification locale peut être restaurée sur une instance Tableau Server initialisée avec l’authentification locale, mais une sauvegarde depuis un serveur utilisant l’authentification Active Directory ne peut pas être restaurée sur un serveur initialisé avec l’authentification locale.
- Disposer d’informations d’identification pour un accès administrateur sur l’ordinateur Tableau Server. C’est là que l’activité se déroule, et vous devez être connecté à l’ordinateur en tant qu’administrateur.
- Disposer d’une copie du programme d’installation de la version de Tableau Server que vous déplacez. Vous devez installer Tableau Server sur le nouveau lecteur.
- Déterminez les méthodes d’authentification utilisées par votre installation actuelle. Par exemple, si Tableau Server est configuré pour SSL, SAML ou Kerberos, vous devez sauvegarder le certificat ou les fichiers keytab associés séparément, puis les copier sur le nouveau lecteur après avoir réinstallé Tableau Server.
- Connaître et comprendre tous les paramètres et configurations du nœud initial dans votre installation actuelle.

Lorsque vous êtes prêt à déplacer Tableau Server sur un autre lecteur, que vous avez entièrement sauvegardé vos données et toutes vos ressources et enregistré ces fichiers dans un emplacement sûr sur un ordinateur différent :

1. Ouvrez une invite de commande en tant qu’administrateur sur l’ordinateur Tableau Server initial.
2. Modifiez sur le répertoire de scripts (Par défaut :`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`) et exécutez le script obliterate pour supprimer complètement Tableau Server de l’ordinateur :
    
    tableau-server-obliterate.cmd -a -y -y -y
3. Redémarrez l’ordinateur.
4. Installez Tableau Server sur le nouveau lecteur. Pour ce faire, exécutez le programme d'installation. Pour plus de détails, consultez [Installer TSM](https://help.tableau.com/current/server/fr-ca/setup.htm).
5. Activer et enregistrer Tableau Server. Consultez [Activer et enregistrer Tableau Server](https://help.tableau.com/current/server/fr-ca/activate.htm).
    
    Au terme de l’installation, une fenêtre du navigateur s’ouvre et vous invite à créer un premier utilisateur administrateur. Fermez-la sans créer l’utilisateur.
6. Configurer les paramètres du nœud initial. Consultez [Configurer les paramètres du nœud initial](https://help.tableau.com/current/server/fr-ca/config_general.htm)
7. Copiez votre fichier de sauvegarde _.tsbak_ sur l’emplacement de dossier spécifié par la variable `basefilepath.backuprestore`. Par défaut, il s’agit du dossier suivant : `` `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\` ``
    
    **Remarque :** vous pouvez modifier l’emplacement du fichier de sauvegarde. Pour plus d’informations, consultez [Chemins d’accès des fichiers tsm](https://help.tableau.com/current/server/fr-ca/cli_default_filepaths_tsm.htm).
8. Ouvrez une invite de commande en tant qu’administrateur.
9. Arrêter Tableau Server :
    
    `tsm stop`
10. Restaurez votre sauvegarde de données Tableau Server et les ressources que vous avez enregistrées précédemment. Cela inclut la restauration de votre base de données et toutes les ressources à restaurer manuellement, ainsi que l’importation des paramètres que vous avez exportés à partir de l’installation initiale.
    
    Pour plus de détails, consultez [Restauration des principales fonctionnalités de Tableau Server](https://help.tableau.com/current/server/fr-ca/backup_restore.htm#Restorin).
11. Démarrez Tableau Server :
    
    tsm start

## Activation de la clé produit Tableau Server

Vous pouvez activer la même clé produit Tableau Server jusqu’à trois fois. Cela vous permet de tester Tableau Server (dans un environnement de type sandbox ou QA, par exemple), et également d’utiliser Tableau dans un environnement de production. Pour optimiser vos activations, vous devez désactiver votre clé produit lorsque vous supprimez Tableau Server d’un ordinateur, à moins que vous ne réinstalliez Tableau sur le même ordinateur. Vous pouvez ainsi utiliser l’activation sur un autre ordinateur, par exemple si vous déplacez Tableau Server d’un ordinateur ou une machine virtuelle vers un(e) autre, désactivez la clé produit, puis supprimez Tableau de l’ordinateur d’origine. Lorsque vous installez Tableau sur le nouvel ordinateur, vous pouvez activer la clé sans conflit. Si vous utilisez un modèle de licences basées sur les utilisateurs, assurez-vous d’activer une clé Creator ou Explorer, sans quoi vous risquez de perdre l’accès administrateur à Tableau. Si vous supprimez Tableau Server pour le réinstaller sur le même ordinateur, il n’est pas nécessaire de désactiver la clé. Tableau utilisera la clé lors de la réinstallation, par exemple si vous déplacez Tableau d’un lecteur d’un ordinateur vers un autre lecteur sur le même ordinateur. Pour plus d’informations sur la désactivation d’une clé produit, consultez [tsm licenses deactivate](https://help.tableau.com/current/server/fr-ca/cli_licenses_tsm.htm#TSMDeactivate).

Lorsque vous supprimez Tableau Server à l’aide du script obliterate, vous avez la possibilité de désactiver le script et de supprimer les informations de la clé produit Tableau à l’aide d’un commutateur « `-l` ». Cette commande désactivera et supprimera toutes les données de licence de Tableau, y compris Tableau Desktop si vous l’avez installé. Si vous savez que vous souhaitez désactiver la clé, nous vous recommandons de désactiver la clé _avant_ d’exécuter le script. Pour plus d’informations, consultez [Supprimer Tableau Server de votre ordinateur](https://help.tableau.com/current/server/fr-ca/remove_tableau.htm).