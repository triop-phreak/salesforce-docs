---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6dd8aa68b1aba0f833a931879447d43752a7dacd2a16136da1c63e817c99011c
title: Limites des processus serveur
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/distrib_process.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/distrib_process.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 362a827bc275b91b29ef62ad70549e7c0f73718c84388fd873e4d2134f9d8ce9
description: Change server process instance limits using the service.max_procs configuration option.
---
[Passer au contenu principal](#main-content)

# Limites des processus serveur

Lorsque vous reconfigurez des processus pour Tableau Server, vous ne pouvez augmenter le nombre d’instance de processus que dans une quantité limitée. Par défaut, la limite est définie sur huit. Si votre ordinateur comporte suffisamment de mémoire RAM et de cœurs de processeur, et que vous souhaitez dépasser cette limite, vous pouvez la modifier à l’aide de l’option de configuration `service.max_procs`. Dans Tableau, il est recommandé que, pour chaque instance de processus, la machine exécutant le processus dispose d’au moins 1 Go de RAM et un cœur logique de processeur physique.

Pour modifier le nombre maximal de processus autorisés :

1. Entrez la commande suivante où `number` est le nombre maximal d’instances de processus à autoriser :
    
    `tsm configuration set -k service.max_procs -v <number>`
    
    Par exemple :
    
    `tsm configuration set -k service.max_procs -v 10`
2. Ensuite, saisissez :
    
    `tsm pending-changes apply`
    
    Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/fr-ca/cli_pending-changes.htm#pending-changes-apply).