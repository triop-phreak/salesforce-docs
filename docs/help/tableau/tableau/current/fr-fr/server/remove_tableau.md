---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7c149c80f1f6b2f38902edcaf0830e65f4e8c3f0b7086b0e7e9fbe14d809421
title: Supprimer Tableau Server de votre ordinateur
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/remove_tableau.md
canonical_url: https://help.tableau.com/current/server/fr-fr/remove_tableau.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1fa8acacc43bd9194981d5a164f6c63b9fad6f3f32a244d8cde93bc3aab02579
description: Completely remove Tableau Server from a computer using the obliterate script.
---
[Passer au contenu principal](#main-content)

# Supprimer Tableau Server de votre ordinateur

**Avertissement :** les étapes ci-dessous _suppriment complètement_ Tableau Server sur Windows, et suppriment toutes les données, utilisateurs et informations de configuration associés. L’opération inclut tous les fichiers du répertoire `\temp`. Les licences Tableau Server sont également désactivées si vous incluez l’option `-l` lorsque vous exécutez la commande ci-dessous et que l’ordinateur est connecté à Internet.  
  
Une meilleure pratique consiste à copier les fichiers de sauvegarde que vous souhaitez conserver dans un emplacement non associé à Tableau. Ceci préserve les fichiers lorsque vous supprimez Tableau. Pour des raisons de sécurité, il est conseillé de copier tous les fichiers de sauvegarde sur un ordinateur séparé, y compris les fichiers de sauvegarde créés lors de la désinstallation de Tableau. Par défaut, ces fichiers sont créés dans `C:\ProgramData\Tableau\Tableau Server` avec un nom de fichier du type `uninstall-2018.1.tsbak`. En enregistrant les fichiers de sauvegarde sur un ordinateur séparé, vous pourrez réinstaller la version de Tableau Server à l’origine de la sauvegarde et accéder aux données contenues dans la sauvegarde, même après avoir exécuté le script `tableau-server-obliterate.cmd`.

Si vous souhaitez désinstaller un package Tableau Server spécifique pour libérer de l’espace disque (après une mise à niveau par exemple), consultez [Désinstallation de Tableau Server](https://help.tableau.com/current/server/fr-fr/uninstall_server.htm).

Dans le cadre d’une installation standard de Tableau Server, un script est installé, qui vous donne la possibilité de supprimer complètement Tableau et tous les fichiers associés de votre ordinateur. Vous ne devez effectuer cette opération que si vous ne souhaitez pas conserver vos données, votre configuration ou vos fichiers journaux Tableau, ou si vous êtes en contact avec l’assistance technique Tableau Technical et que vous devez réinstaller Tableau Server après une tentative infructueuse d’installation ou de mise à niveau. Le script obliterate ne supprimera pas les pilotes que vous avez installés séparément, même ceux que vous avez installés pour les utiliser avec Tableau Server.

Vous pouvez utiliser le script `tableau-server-obliterate``.cmd` lorsque vous souhaitez supprimer complètement Tableau Server de votre ordinateur. Vous pouvez souhaiter procéder à cette opération pour plusieurs raisons :

- Vous ne souhaitez plus que Tableau Server soit installé sur votre ordinateur. Utilisez le script `tableau-server-obliterate``.cmd` pour supprimer complètement Tableau Server. Si tel est le cas et que l’ordinateur est connecté à Internet, vous pouvez inclure une option `-l` pour désactiver la licence Tableau Server.
- Résolution des problèmes d’installation de Tableau Server : si vous rencontrez des problèmes d’installation de Tableau, vous pouvez utiliser le script `tableau-server-obliterate``.cmd` pour supprimer complètement Tableau Server de votre ordinateur avant de le réinstaller. Cette opération supprime également tous les anciens paramètres ou états et vous permet d’effectuer une réinstallation sur un ordinateur « propre ». Si vous procédez ainsi, vous pouvez laisser l’option `-l` désélectionnée afin de préserver les informations sur l’ordinateur. Lorsque vous omettez l’option `-l`, vous n’avez pas besoin d’activer votre licence pour réinstaller Tableau Server.

> [!IMPORTANT]
> 
> **Important :** vous devez exécuter le script `tableau-server-obliterate.cmd` à partir d’une invite de commande 64 bits. Par exemple, exécutez `cmd.exe` dans le dossier `C:\Windows\System32`. Si vous exécutez le script à partir d’une invite de commande 32 bits, le script ne supprimera pas complètement Tableau, et les installations suivantes peuvent échouer. Pour déterminer si vous exécutez une invite de commande 64 bits, saisissez `echo %processor_architecture%` dans votre fenêtre de commande. Si le résultat inclut « 64 » ( par exemple `AMD64`), l’invite de commande est une invite de 64 bits. Si le résultat inclut « x86 », vous exécutez une invite 32 bits. Pour plus d’informations, reportez-vous à la documentation Microsoft adaptée à vos versions de Windows.

## Action du script tableau-server-obliterate

Le script `tableau-server-obliterate``.cmd` permet de supprimer complètement Tableau Server de votre ordinateur. Cette opération inclut les fichiers, les paramètres système et les configurations, et, si vous le spécifiez, les informations de licence.

Lorsque vous exécutez `tableau-server-obliterate``.cmd`, les étapes suivantes sont appliquées :

- La désinstallation est exécutée pour toutes les versions installées de Tableau Server (désinstallation depuis le Panneau de configuration).
- La plupart du contenu du répertoire de données est supprimé (par défaut `C:\ProgramData\Tableau\Tableau Server`). Les fichiers de sauvegarde et les fichiers journaux sont conservés par défaut. Voir la section ci-dessous, « Préservation des fichiers de sauvegarde et des fichiers journaux Tableau Server ».
- Toutes les entrées de registre associées à Tableau Server sont supprimées.
- Toutes les licences serveur sont désactivées si vous utilisez l’option `-l` et que l’ordinateur est connecté à Internet. Cette option ne fonctionne pas si vous êtes hors ligne.

### Conserver les fichiers de sauvegarde et les fichiers journaux Tableau Server

Avant la version 2020.1, l’exécution du script `tableau-server-obliterate` supprimait tout le contenu du répertoire de données. Depuis la version 2020.1, le comportement par défaut du script `tableau-server-obliterate` a changé : le script copie et enregistre les fichiers de sauvegarde et les fichiers journaux Tableau Server sur le répertoire `logs-temp`. L’emplacement par défaut du répertoire logs-temp est `\ProgramData\Tableau\logs-temp`. Vous pouvez définir des options sur le script pour désactiver cette nouvelle fonctionnalité.

Pour modifier le comportement par défaut et supprimer les fichiers de sauvegarde ou les fichiers journaux, incluez l’une des options suivantes lors de l’exécution du script `tableau-server-obliterate``.cmd`.

- `-k` Ne pas copier les sauvegardes dans le répertoire logs-temp.
- `-g` Ne pas copier les journaux dans le répertoire logs-temp.
- `-a` Ne rien copier dans le répertoire logs-temp.

## Exécution du script tableau-server-obliterate

Vous pouvez supprimer complètement Tableau Server d’un ordinateur, soit en conservant les informations de licence, soit en supprimant les informations de licence en même temps que tous les autres aspects de Tableau Server. Vous pouvez souhaiter conserver les licences si vous comptez réinstaller Tableau Server sur l’ordinateur.

Il peut manquer des fichiers d’une ancienne version de `tableau-server-obliterate``.cmd` dans les nouvelles versions de Tableau Server. Exécutez toujours le script obliterate pour la version de Tableau Server qui est installée sur l’ordinateur.

### Pour supprimer complètement Tableau Server sans supprimer les licences serveur

L’exemple de script dans cette procédure inclut également l’option `-a` de suppression des fichiers de sauvegarde et des fichiers journaux de Tableau Server.

**Remarque :** si vous envisagez de réinstaller Tableau Server et d’[Activer Tableau Server à l’aide du service ATR (Authorization-To-Run)](https://help.tableau.com/current/server/fr-fr/atr_service.htm), nous vous recommandons de supprimer les informations de licence avant de réinstaller et d’activer Tableau Server à l’aide de l’ATR serveur.

1. Sur le nœud initial, ouvrez une invite de commande en tant qu’administrateur.
2. Exécutez le script `tableau-server-obliterate``.cmd` :
    
    Par défaut :`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\``tableau-server-obliterate.cmd -a -y -y -y`
    
    **Remarque :** si vous avez déjà désinstallé Tableau Server à l’aide du Panneau de configuration et que vous souhaitez maintenant le supprimer complètement, exécutez la copie du script `tableau-server-obliterate.cmd` qui se trouve dans le dossier `\Tableau Server\temp` (par défaut : `C:\Program Files\Tableau\Tableau Server\temp`). Si le script ne se trouve pas dans ce répertoire, réinstallez le package Tableau Server puis exécutez le script `tableau-server-obliterate.cmd` depuis le dossier scripts (Par défaut :`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`).  
      
    Vous pouvez également obtenir une copie du script de cet article de la base de connaissances: [Script obliterate non disponible](https://kb.tableau.com/articles/issue/windows-server-obliterate-script-is-not-available-after-running-uninstall?lang=fr-fr).
    
    Si vous avez une installation multinœud (distribuée) de Tableau Server, exécutez le script `tableau-server-obliterate``.cmd` sur chaque nœud du cluster.
3. Redémarrez chaque ordinateur sur lequel vous avez exécuté le script `tableau-server-obliterate``.cmd`.

### Pour supprimer complètement Tableau Server et les licences

L’exemple de script dans cette procédure inclut également l’option `-a` de suppression des fichiers de sauvegarde et des fichiers journaux de Tableau Server.

1. Sur le nœud initial, ouvrez une invite de commande en tant qu’administrateur.
2. Désactivez toutes les clés de produits actives.
    
    `[tsm licenses deactivate](https://help.tableau.com/current/server/fr-fr/cli_licenses_tsm.htm#TSMDeactivate) -k <product_key>`
3. Exécutez le script `tableau-server-obliterate``.cmd` :
    
    Par défaut :`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\``tableau-server-obliterate.cmd -a -y -y -y -l`
    
    L’option `-l` pour le script obliterate supprime tous les fichiers de licence de l’ordinateur si ce dernier est connecté à Internet. Le script tente d’abord de désactiver toutes les licences actives, mais supprimera toutes les informations de licence, que la désactivation aboutisse ou non. C’est pourquoi nous vous recommandons d’exécuter la commande `tsm licenses deactivate` avant d’exécuter le script obliterate.
    
    **Remarque :** si vous avez déjà désinstallé Tableau Server à l’aide du Panneau de configuration et que vous souhaitez maintenant le supprimer complètement, exécutez la copie du script `tableau-server-obliterate.cmd` qui se trouve dans le dossier `\Tableau Server\temp` (par défaut : `C:\Program Files\Tableau\Tableau Server\temp`). Si le script ne se trouve pas dans ce répertoire, réinstallez le package Tableau Server puis exécutez le script `tableau-server-obliterate.cmd` depuis le dossier scripts (Par défaut :`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`).
    
    Si vous avez une installation multinœud (distribuée) de Tableau Server, exécutez le script `` tableau-server-obliterate`.cmd` `` sur chaque nœud du cluster. Vous n’avez pas besoin de désactiver les licences sur des nœuds supplémentaires.
4. Redémarrez chaque ordinateur sur lequel vous avez exécuté le script `tableau-server-obliterate``.cmd`.