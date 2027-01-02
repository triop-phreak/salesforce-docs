---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 587d1f3223f4d45cd813b689399edd332b7e8dcb079f4e92e542d380285f7e44
title: Mise à niveau du serveur - Recommandations matérielles minimales
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/server-upgrade-prepare-min-HW-recommendations.md
canonical_url: https://help.tableau.com/current/server/fr-ca/server-upgrade-prepare-min-HW-recommendations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e673b8deb0e6c8db4f2092195c6a960112bb693f470514c698a8822015e7da1b
description: Review minimum hardware recommendations before a Tableau Server upgrade.
---
[Passer au contenu principal](#main-content)

# Mise à niveau du serveur - Recommandations matérielles minimales

Pour des fins de production, l’ordinateur sur lequel vous mettez à niveau Tableau Server doit présenter la configuration minimale requise recommandée ou plus. Il s’agit de recommandations générales. Les besoins réels du système pour les installations de Tableau Server peuvent varier en fonction de nombreux facteurs, y compris le nombre d’utilisateurs, et le nombre et la taille des extraits. Si le programme d’installation détermine que votre ordinateur ne répond pas aux recommandations suivantes, un avertissement s’affichera, mais vous pourrez poursuivre l’installation avec le processus d’installation. Les recommandations minimales énumérées ici sont données à titre indicatif. Cependant, les recommandations pour votre environnement peuvent varier. Pour plus d’informations, consultez la section [Recommandations matérielles](https://help.tableau.com/current/server/fr-ca/server_baseline_config.htm#hardware-recommendations) dans la rubrique [Configurations de base recommandées](https://help.tableau.com/current/server/fr-ca/server_baseline_config.htm).

<table class="table--plain"><colgroup><col><col style="width: 214px;"><col><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Type d’installation</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Processeur</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Unité centrale de traitement</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Espace disque disponible</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>Nœud unique</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64&nbsp;bits (chipsets&nbsp;x86_64)</li><li>Doit prendre en charge les ensembles d’instructions SSE4.2 et POPCNT</li><li>Les processeurs ARM ne sont pas pris en charge</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8&nbsp;cœurs (16&nbsp;processeurs virtuels), 2,0&nbsp;GHz ou plus</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Version 2022.3 et versions ultérieures&nbsp;:</p><ul><li>128&nbsp;Go</li></ul><p>Versions 2021.4.0 à la version 2022.1.x&nbsp;:</p><ul><li>64&nbsp;Go</li></ul><p>Version 2021.3.x et versions antérieures&nbsp;:</p><ul><li>32&nbsp;Go</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>50&nbsp;Go</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Si vous ajoutez Tableau Prep Conductor à votre installation Tableau Server, nous vous recommandons d’ajouter un deuxième nœud et de le dédier à l’exécution de Tableau Server Prep Conductor. Ce nœud doit comporter un minimum de 4 cœurs (8 vCPU) et 16 Go de RAM.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Mémoire swap recommandée : paramètre de fichier d’échange par défaut de Windows. </td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Déploiements multinœud et dans toute l’entreprise</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">Communiquez avec Tableau pour obtenir des conseils techniques.</p><p>Les nœuds doivent présenter ou dépasser les recommandations matérielles minimales, sauf dans les cas suivants&nbsp;:</p><ul><li><p>Nœuds Gestionnaire de processus en arrière-plan dédiés exécutant jusqu’à deux instances du gestionnaire de processus en arrière-plan, où 4&nbsp;cœurs peuvent être acceptables.</p></li><li><p>Nœud dédié pour Tableau Prep Conductor&nbsp;: 4 cœurs (8 vCPU) et 16 Go de RAM au minimum.</p></li><li><p>Nœud dédié pour la passerelle indépendante&nbsp;: minimum de 2&nbsp;cœurs (4&nbsp;processeurs virtuels), 8&nbsp;Go de RAM et 100&nbsp;Go d’espace disque disponible.</p></li></ul></td></tr></tbody></table>

**Important :** Il n’est pas possible de vérifier les besoins en espace disque à moins que vous n’initialisez TSM.

- L’espace disque libre est calculé après la décompression du programme d’installation de Tableau Server. Le programme d’installation utilise environ 1 Go d’espace. Vous devrez peut-être allouer de l’espace disque supplémentaire selon divers facteurs, par exemple selon que vous allez utiliser ou non des extraits.
- **Exigences en matière d’espace de stockage réseau pour le stockage de fichiers externe :** si vous prévoyez de configurer [Tableau Server avec le stockage de fichiers externe](https://help.tableau.com/current/server/fr-ca/server_external_filestore_storage.htm), vous devrez estimer la quantité d’espace de stockage à consacrer à votre stockage réseau.
    
    Estimation de la taille de stockage : vous devez prendre en compte la quantité de stockage nécessaire pour la publication et l’actualisation d’extraits. Vous devez également prendre en compte la taille de la sauvegarde du référentiel, sauf si vous choisissez spécifiquement d’effectuer la sauvegarde de votre référentiel séparément, comme décrit dans la rubrique [Option 2 : Sauvegarder le référentiel séparément](https://help.tableau.com/current/server/fr-ca/server_external_filestore_storage_backup_restore.htm#backup-repository-separately).
    
    - Extraits :
        - Considérez le nombre d’extraits qui seront publiés sur Tableau Server et la taille de chaque extrait. Testez vos besoins en publiant plusieurs extraits sur Tableau Server, puis en vérifiant l’espace disque utilisé. Vous pouvez utiliser cette quantité d’espace disque pour vous aider à déterminer le nombre d’extraits qui seront publiés sur Tableau Server dans la durée ainsi que l’augmentation de taille de chaque extrait existant.
        - Considérez l’espace requis par le répertoire temporaire pendant une actualisation d’extrait. Le répertoire temporaire, sur lequel un extrait est stocké pendant une actualisation, peut demander jusqu’à trois fois la taille de fichier finale de l’extrait.
    - Sauvegarde du référentiel :
        - Pour obtenir une estimation des données du référentiel, vérifiez la taille du répertoire `<data directory>/pgsql/data/base`.
        - Pour obtenir la taille exacte des données du référentiel, ouvrez le fichier de sauvegarde et utilisez la taille du fichier `workgroup.pg_dump`.
- Le nombre de cœurs de processeur est basé sur les « cœurs physiques ». Les cœurs physiques peuvent représenter le matériel serveur réel ou des cœurs sur une machine virtuelle. L’hyper-threading est ignoré dans le cadre du comptage des cœurs.
- La RAM affichée est le minimum recommandé pour une installation sur un seul nœud. Votre installation peut fonctionner de manière plus performante avec davantage de RAM, en fonction de l’activité, du nombre d’utilisateurs et des tâches d’arrière-plan, par exemple.

Pour voir la liste complète de recommandations et la configuration minimale requise, consultez [Configuration matérielle minimale requise et recommandée pour Tableau Server](https://help.tableau.com/current/server/fr-ca/server_hardware_min.htm). Pour connaître les spécifications matérielles que Tableau utilise en interne pour tester l’évolutivité, consultez [Recommandations matérielles pour les installations de production](https://help.tableau.com/current/server/fr-ca/server_baseline_config.htm#Hardware).

Pour des recommandations matérielles relatives à Tableau Server dans le nuage, consultez les sections suivantes :

- [Sélection d’un type et d’une taille d’instance AWS](https://help.tableau.com/current/server/fr-ca/ts_aws_virtual_machine_selection.htm)
- [Sélection d’un type et d’une taille de machine virtuelle Google Compute Engine](https://help.tableau.com/current/server/fr-ca/ts_gcp_virtual_machine_selection.htm)
- [Sélection d’un type et d’une taille de machine virtuelle Microsoft Azure](https://help.tableau.com/current/server/fr-ca/ts_azure_virtual_machine_selection.htm)

## Détermination du matériel informatique

Pour déterminer le nombre de cœurs physiques dont dispose un ordinateur, le programme d’installation de Tableau Server interroge le système d’exploitation. Pour consulter les informations sur le matériel détecté par le programme d’installation sur votre ordinateur, ouvrez le fichier `tabadmin.log` dans le dossier suivant sur l’ordinateur où vous installez Tableau Server :

<install directory>\\ProgramData\\Tableau\\Tableau Server\\logs\\tabadmin.log

Dans le fichier `tabadmin.log`, recherchez des lignes semblables à ce qui suit. Ces lignes fournissent des données sur les cœurs physiques et logiques détectés et utilisés par le programme d’installation afin de déterminer le nombre de cœurs utilisés pour les licences.

2015-04-09 14:22:29.533 -0700\_DEBUG\_10.36.2.32:<machine name>\_:\_pid=21488\_0x2cd83560\_\_user=\_\_request=\_\_ Running hardware check

2015-04-09 14:22:29.713 -0700\_DEBUG\_10.36.2.32:<machine name>\_:\_pid=21488\_0x2cd83560\_\_user=\_\_request=\_\_ Detected 12 cores and 34281857024 bytes of memory

2015-04-09 14:22:29.716 -0700\_DEBUG\_10.36.2.32:<machine name>\_:\_pid=21488\_0x2cd83560\_\_user=\_\_request=\_\_ Hardware meets recommended specifications. Default values will be used.

### Détermination manuelle du nombre de cœurs sur votre ordinateur

**Remarque :** cette procédure remplace l’ancienne méthode de détermination du nombre de cœurs à l’aide de WMIC, qui a été mise en obsolescence par Microsoft.

Pour déterminer manuellement le nombre de cœurs physiques dont dispose votre serveur, vous pouvez utiliser Powershell. Cela est utile si vous ne savez pas si votre ordinateur possède la configuration matérielle minimale requise pour l’installation de Tableau Server.

1. Ouvrez Powershell.
2. Entrez la commande suivante, qui répertorie les processeurs logiques et les cœurs physiques :
    
    Get-CimInstance -ClassName Win32\_Processor | Select-Object DeviceID, NumberOfCores, NumberOfLogicalProcessors
    
    ![Une fenêtre d’invite de commande affiche l’ID de l’appareil et le nombre de cœurs de l’UCT d’un ordinateur.](/tableau/current/fr-ca/server/fr-ca/Img/server_hardware_cores-powershell.jpg)
    
    Dans l’exemple ci-dessus, le serveur a un total de 18 cœurs physiques, ce qui donne 36 cœurs logiques.

Poursuivez avec la rubrique [Mise à niveau du serveur - Examen des changements](https://help.tableau.com/current/server/fr-ca/server-upgrade-prepare-whats-changed.htm).