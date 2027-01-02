---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bac8e61c07af7cb28a0145dc480b46961660fe96ffdd1d6729c6870b2baa4419
title: Fichiers journaux et emplacement des fichiers journaux Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/logs_loc.md
canonical_url: https://help.tableau.com/current/server/fr-ca/logs_loc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b6d72eb7c08d1b5cd6351e3b7fa75ba24338dbec463c2e63463c1ff3e643de5
description: Understand Tableau Server log files and their locations.
---
[Passer au contenu principal](#main-content)

# Fichiers journaux et emplacement des fichiers journaux Tableau Server

Tableau Server crée automatiquement des fichiers journaux. Chaque service qui s’exécute dans le cadre de Tableau Server génère ses propres fichiers journaux. Ces fichiers journaux contiennent des renseignements sur les événements du serveur, les actions du service ou du processus, et ce qui se passe en cas d’erreurs ou d’avertissements. L’étendue des données contenues dans les fichiers journaux dépend du service qui écrit les fichiers journaux, des niveaux d’enregistrement définis et de ce qui se passe sur le serveur.

Vous recherchez Tableau Server sur Linux? Consultez [Emplacements des fichiers journaux du serveur](http://onlinehelp.tableau.com/current/server-linux/fr-ca/logs_loc.htm).

Les fichiers journaux peuvent vous aider à identifier et à résoudre les problèmes rencontrés par Tableau Server. Dans certains cas, les administrateurs système peuvent consulter les fichiers journaux et trouver des indices sur ce qui se passe, mais dans la plupart des situations, c’est à l’assistance Tableau que les fichiers journaux Tableau Server seront les plus utiles. Lorsque vous créez une demande d’assistance, il peut vous être demandé d’envoyer des fichiers journaux depuis votre serveur.

**Remarque :** Les répertoires et fichiers journaux spécifiques générés par Tableau Server dépendent de la version du serveur que vous exécutez et des processus que vous avez configurés. De nouveaux services et processus sont ajoutés régulièrement pour prendre en charge les nouvelles fonctionnalités. Pour plus de détails sur les processus ou les services pour lesquels vous pouvez trouver des fichiers journaux, consultez [Processus Tableau Server](https://help.tableau.com/current/server/fr-ca/processes.htm).

## Fichiers journaux Tableau Server sur un groupement actif

Il est recommandé de ne pas modifier ou supprimer des fichiers journaux dans une installation Tableau Server active. Ces opérations peuvent provoquer un comportement inattendu ou un arrêt du serveur. La plupart des fichiers journaux Tableau Server sont écrits dans un emplacement sur le répertoire de données. Certains fichiers journaux sont écrits sur d’autres emplacements.

La façon la plus simple et la plus sûre de recueillir et de visualiser les fichiers journaux du serveur consiste à créer une archive de fichiers journaux, qui est une collection compressée de fichiers journaux de tous les nœuds d’un groupement. Si vous pensez avoir besoin d’anciens fichiers journaux pour une raison quelconque, par exemple, pour comparer avec de nouveaux fichiers journaux après avoir fait une mise à niveau, ou pour les envoyer à l’assistance Tableau lors de la résolution d’un problème de serveur, créez une archive zip et déplacez les archives vers un emplacement sûr extérieur à votre infrastructure Tableau Server. Pour plus d’informations sur les fichiers journaux dans une archive de fichiers journaux, consultez [Fichiers journaux du serveur dans une archive compressée](#ServerLogsInArchve).

Les fichiers journaux peuvent prendre beaucoup d’espace, en particulier sur un serveur très utilisé. Vous pouvez utiliser la commande [tsm maintenance cleanup](https://help.tableau.com/current/server/fr-ca/cli_maintenance_tsm.htm#cleanup) pour supprimer les fichiers journaux que vous ne voulez plus ou dont vous n’avez plus besoin. Par contre, si vous pensez avoir besoin de vos fichiers journaux existants, envisagez de les archiver avant le nettoyage.

### Emplacement principal des fichiers journaux sur une installation Tableau Server active

La plupart des ficheirs journaux Tableau Server sont écrits sur le stockage de données, par défaut `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`. Des sous-dossiers sont créés pour chaque instance d’un service, dont le nom inclut le nom de service et le code de version. Par exemple :

C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\logs\\backgrounder

### Emplacement des fichiers de configuration sur une installation Tableau Server active

En plus des fichiers journaux pour chaque service ou processus, un `config` sous-dossier contient des données de configuration sur le service.

C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\config\\backgrounder

L’assistance Tableau peut vous demander de rassembler certains d’entre eux si vous vous adressez à eux pour un problème de serveur. Le contenu peut être analysé par l’assistance.

### Fichiers journaux qui ne sont pas écrits à l’emplacement principal

Quelques fichiers journaux ne font pas partie de l’ensemble principal de fichiers journaux et sont écrits sur des emplacements autres que les dossiers de fichiers journaux habituels :

- Le fichier journal TSM. Le fichier `tsm.log` se trouve dans `C:\Users\<user>\.tableau\tsm` .
- Fichier journal d’installation. Par défaut, le fichier `app-install.log` se trouve dans `C:\ProgramData\Tableau\Tableau Server\logs`.
- Le fichier journal de mise à niveau. Par défaut, le fichier `app-upgrade.log` se trouve dans `C:\ProgramData\Tableau\Tableau Server\logs`.
- Fichiers journaux des interpréteurs de commandes. Les scripts Tableau Server se trouvent dans le répertoire de scripts (Par défaut :`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`) et un grand nombre d’entre eux génèrent des fichiers journaux à chaque fois qu’un script est exécuté. Ces fichiers journaux de scripts sont enregistrés sur :
    
    <install\_drive>\\<install\\path>\\logs\\
    
    par défaut :
    
    C:\\ProgramData\\Tableau\\Tableau Server\\logs

## Fichiers journaux du serveur dans une archive compressée

Il peut arriver que vous souhaitiez consulter des fichiers journaux Tableau Server, ou avoir besoin de les envoyer à l’assistance Tableau si vous avez un problème avec votre serveur. Utilisez la commande `[tsm maintenance ziplogs](https://help.tableau.com/current/server/fr-ca/cli_maintenance_tsm.htm#tsm4ziplogs)` pour créer une archive compressée des fichiers journaux à partir de tous les nœuds de votre installation. Par défaut, les archives de fichiers journaux de Tableau Server sont enregistrées dans un fichier compressé appelé `logs.zip`, mais vous pouvez spécifier un nom de fichier différent lorsque vous créez l’archive. Vous pouvez enregistrer et ouvrir l’archive sur un ordinateur local, ou l’envoyer à l’équipe d’assistance Tableau.

Lorsque vous décompressez l’archive, un répertoire est créé pour chaque nœud du groupement, et ce répertoire contient des sous-répertoires pour chaque service ou processus en utilisant cette convention de nommage :

<service\_name>\_<instance>.<version>.<build>

S’il y a plusieurs instances d’un service sur un nœud, il y aura plusieurs répertoires pour ce service, un pour chaque instance. Par exemple, si vous avez deux gestionnaires de processus en arrière-plan sur un nœud, vous verrez des répertoires de ce type :

backgrounder\_0.<version>.<build>
backgrounder\_1.<version>.<build>

Les répertoires et fichiers journaux spécifiques du fichier zip dépendent de la version de Tableau Server que vous utilisez et des processus que vous avez configurés. Pour plus de détails sur les processus ou les services pour lesquels vous pouvez trouver des fichiers journaux, consultez [Processus Tableau Server](https://help.tableau.com/current/server/fr-ca/processes.htm).

## Fichiers temporaires

Tous les fichiers commençant par exe\_ dans le dossier ci-dessous sont des fichiers Tableau Server et peuvent être supprimés.

`C:\ProgramData\Tableau\Tableau Server\temp`