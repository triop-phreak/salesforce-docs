---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0863d37e152a1e3c0e248d0ad83aa58e3290c8978eb8ba64f05c2b4c8f494cc2
title: Configuration matérielle minimale requise et recommandée pour Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_hardware_min.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_hardware_min.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0f89d122c13bf06148394b1ff655352b3b31cdc4d9dcf89ee977ef4a7203c735
description: Minimum hardware requirements and recommendations for Tableau Server.
---
[Passer au contenu principal](#main-content)

# Configuration matérielle minimale requise et recommandée pour Tableau Server

Voici les exigences de configuration matérielle minimale et recommandée matériel s’appliquant à tous les ordinateurs qui exécutent Tableau Server, y compris le matériel physique et les machines virtuelles (VM)  :

- **La configuration minimale requise pour l’installation** reflète le matériel minimum dont votre ordinateur doit disposer pour installer Tableau Server. Nous vous déconseillons d’essayer d’exécuter Tableau Server sur des serveurs avec ces valeurs, même si vous ne faites que tester. Selon les fonctionnalités que vous avez sous licence et que vous utilisez, vous pouvez rencontrer des performances médiocres et une expérience irréaliste. Dans certains cas, Tableau Server peut ne pas démarrer sans au moins 20 Go de mémoire.
    
    Pour le prototypage et les tests de preuve de concept (PoC), nous vous recommandons d’utiliser Tableau Cloud. Cela vous donnera l’occasion de découvrir Tableau Server sur un matériel de taille appropriée.
- **Les recommandations minimales pour la production** vont au-delà des exigences d’installation minimales et représentent la configuration matérielle minimale que vous devez utiliser pour l’installation sur la plupart des nœuds de production. Si votre ordinateur présente la configuration minimale requise pour l’installation, mais ne les excède pas, le programme d’installation vous avertit, mais vous pouvez poursuivre l’installation. Pour certains nœuds dédiés à des tâches et processus spécifiques tels que le gestionnaire de processus en arrière-plan ou Prep, vous pourrez peut-être utiliser des serveurs qui ne répondent pas à cette recommandation minimale.
    
    Les recommandations minimales énumérées ici sont données à titre indicatif. Cependant, les recommandations pour votre environnement peuvent varier. Pour plus d’informations, consultez la section [Recommandations matérielles](https://help.tableau.com/current/server/fr-ca/server_baseline_config.htm#hardware-recommendations) dans la rubrique [Configurations de base recommandées](https://help.tableau.com/current/server/fr-ca/server_baseline_config.htm).

En outre, Tableau Server ne doit pas être installé sur un ordinateur physique ou sur une instance de machine virtuelle qui exécute également des applications intensives en ressources, telles que des bases de données ou des serveurs d’applications, ni sur une instance de machine virtuelle qui utilise des ressources partagées.

**Remarque :** Si vous installez Tableau Server sur un ordinateur répondant aux exigences de configuration minimale mais qui ne comporte pas au moins 8 cœurs et 16 Go de mémoire système, le nombre par défaut de tous les processus installés est conçu pour être réduit à un pour chaque processus. Pour plus d’informations sur les processus, consultez [Limites des processus serveur](https://help.tableau.com/current/server-linux/fr-ca/distrib_process.htm)

Vous recherchez Tableau Server sur Windows? Consultez [Configuration matérielle minimale requise et recommandée pour Tableau Server](https://help.tableau.com/current/server/fr-ca/server_hardware_min.htm "Ouvre la rubrique dans un nouvel onglet de navigateur").

## Configuration matérielle minimale requise pour l’installation

Nous vous recommandons vivement d’effectuer tout test de preuve de concept (PoC) ou tout prototypage à l’aide de Tableau Cloud. Cela garantit que vous vous exécuterez sur des systèmes dotés de ressources adéquates.

L’ordinateur sur lequel vous installez ou mettez à niveau Tableau Server doit répondre à la configuration matérielle minimale requise pour l’installation. Si le programme d’installation détermine que votre ordinateur ne répond pas aux exigences suivantes, vous ne pourrez pas installer Tableau Server. Répondre à ces exigences ne vous garantit pas une bonne expérience de test de Tableau Server

**Configuration matérielle minimale requise**

Ces exigences minimales concernent l’installation de Tableau Server. Elles ne garantissent pas la réussite des tests ou de l’utilisation. Pour les recommandations minimales de production, consultez [Recommandations matérielles minimales de production](#MinRecs).

<table class="table--plain"><colgroup><col style="width: 20%;"><col style="width: 8%;"><col style="width: 10%;"><col style="width: 6%;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><em>Processeur</em></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Unité centrale de traitement</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Espace disque disponible</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td><ul><li>64 bits </li><li>Doit prendre en charge les ensembles d’instructions SSE4.2 et POPCNT</li><li>Les processeurs ARM ne sont pas pris en charge</li></ul></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>4 cœurs (8 vCPU)</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Version 2022.3 et versions ultérieures&nbsp;:</p><ul><li>64&nbsp;Go - nœud initial</li><li>16&nbsp;Go - nœuds supplémentaires</li></ul><p>Version&nbsp;2022.1 et versions antérieures&nbsp;:</p><ul><li>16&nbsp;Go - tous les nœuds</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>15&nbsp;Go</p></td></tr></tbody></table>

- L’espace disque libre est calculé après la décompression du programme d’installation de Tableau Server. Le programme d’installation utilise environ 1 Go d’espace. Vous devrez peut-être allouer de l’espace disque supplémentaire selon divers facteurs, par exemple selon que vous allez utiliser ou non des extraits.
    
    Les bits du serveur principal Tableau Server doivent être installés dans un répertoire contenant au moins 15 Go d’espace disque disponible. Si vous tentez d’installer Tableau Server sur un ordinateur ne disposant pas de suffisamment d’espace, le package Tableau Server sera installé, mais vous ne pourrez pas continuer l’installation. L’emplacement d’installation par défaut est le répertoire `/opt`. Vous pouvez modifier le chemin d’installation de Tableau Server sur les distributions RHEL.
    
    Si vous prévoyez d’utiliser des extraits de données volumineux, vous devrez peut-être allouer de l’espace disque supplémentaire. Vous pouvez spécifier un répertoire différent pour le stockage des données (extraits) durant l’installation.
- Le nombre de cœurs de processeur est basé sur les « cœurs physiques ». Les cœurs physiques peuvent représenter le matériel serveur réel ou des cœurs sur une machine virtuelle. L’hyper-threading est ignoré dans le cadre du comptage des cœurs.

## Recommandations matérielles minimales de production

Pour une utilisation en production, les ordinateurs sur lesquels vous installez ou mettez à niveau Tableau Server doivent, dans la plupart des cas, atteindre ou dépasser les recommandations matérielles minimales. Il s’agit de recommandations générales. Les besoins réels du système pour les installations de Tableau Server peuvent varier en fonction de nombreux facteurs, notamment le nombre d’utilisateurs et le nombre et la taille des extraits, ainsi que les fonctionnalités dont vous disposez sous licence. Si le programme d’installation détermine que votre ordinateur ne répond pas aux recommandations suivantes, un avertissement s’affichera, mais vous pourrez poursuivre l’installation avec le processus d’installation. Pour plus d’informations, consultez les [Recommandations matérielles pour les installations de production](https://help.tableau.com/current/server-linux/fr-ca/server_baseline_config.htm#Hardware).

<table class="table--plain"><colgroup><col><col style="width: 214px;"><col><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Type d’installation</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Processeur</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Unité centrale de traitement</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Espace disque disponible</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>Nœud unique</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64&nbsp;bits (chipsets&nbsp;x86_64)</li><li>Doit prendre en charge les ensembles d’instructions SSE4.2 et POPCNT</li><li>Les processeurs ARM ne sont pas pris en charge</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8&nbsp;cœurs (16&nbsp;processeurs virtuels), 2,0&nbsp;GHz ou plus</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Version 2022.3 et versions ultérieures&nbsp;:</p><ul><li>128&nbsp;Go</li></ul><p>Versions 2021.4.0 à la version 2022.1.x&nbsp;:</p><ul><li>64&nbsp;Go</li></ul><p>Version 2021.3.x et versions antérieures&nbsp;:</p><ul><li>32&nbsp;Go</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>50&nbsp;Go</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Si vous ajoutez Tableau Prep Conductor à votre installation Tableau Server, nous vous recommandons d’ajouter un deuxième nœud et de le dédier à l’exécution de Tableau Server Prep Conductor. Ce nœud doit comporter un minimum de 4 cœurs (8 vCPU) et 16 Go de RAM.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Mémoire swap recommandée :  La racine carrée de la RAM du système ou 8 Go, selon la valeur la plus élevée.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Déploiements multinœud et dans toute l’entreprise</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">Communiquez avec Tableau pour obtenir des conseils techniques.</p><p>Les nœuds doivent présenter ou dépasser les recommandations matérielles minimales, sauf dans les cas suivants&nbsp;:</p><ul><li><p>Nœuds Gestionnaire de processus en arrière-plan dédiés exécutant jusqu’à deux instances du gestionnaire de processus en arrière-plan, où 4&nbsp;cœurs peuvent être acceptables.</p></li><li><p>Nœud dédié pour Tableau Prep Conductor&nbsp;: 4 cœurs (8 vCPU) et 16 Go de RAM au minimum.</p></li><li><p>Nœud dédié pour la passerelle indépendante&nbsp;: minimum de 2&nbsp;cœurs (4&nbsp;processeurs virtuels), 8&nbsp;Go de RAM et 100&nbsp;Go d’espace disque disponible.</p></li></ul></td></tr></tbody></table>

**Important :** Il n’est pas possible de vérifier les besoins en espace disque à moins que vous n’initialisez TSM. Si vous n’avez pas suffisamment d’espace, vous ne serez notifié qu’après l’installation du package Tableau Server.

50 Go d’espace disque disponible, avec un minimum de 15 Go alloués au répertoire `/opt` et le reste au répertoire `/var` pour le stockage des données.

- L’espace disque libre est calculé après la décompression du programme d’installation de Tableau Server. Le programme d’installation utilise environ 1 Go d’espace. Vous devrez peut-être allouer de l’espace disque supplémentaire selon divers facteurs, par exemple selon que vous allez utiliser ou non des extraits.
    
    Les bits du serveur principal Tableau Server doivent être installés dans un répertoire contenant au moins 15 Go d’espace disque disponible. Si vous tentez d’installer Tableau Server sur un ordinateur ne disposant pas de suffisamment d’espace, le package Tableau Server sera installé, mais vous ne pourrez pas continuer l’installation. L’emplacement d’installation par défaut est le répertoire `/opt`. Vous pouvez modifier le chemin d’installation de Tableau Server sur les distributions RHEL.
    
    Si vous comptez utiliser intensivement les extraits, vous devrez peut-être allouer un espace disque supplémentaire. Vous pouvez spécifier un répertoire différent pour le stockage des données (extrait) lors de l’installation.
- **Exigences en matière d’espace de stockage réseau pour le stockage de fichiers externe :** si vous prévoyez de configurer [Tableau Server avec le stockage de fichiers externe](https://help.tableau.com/current/server-linux/fr-ca/server_external_filestore_storage.htm), vous devrez estimer la quantité d’espace de stockage à consacrer à votre stockage réseau.
    
    Estimation de la taille de stockage : vous devez prendre en compte la quantité de stockage nécessaire pour la publication et l’actualisation d’extraits. Vous devez également prendre en compte la taille de la sauvegarde du référentiel, sauf si vous choisissez spécifiquement d’effectuer la sauvegarde de votre référentiel séparément, comme décrit dans la rubrique [Option 2 : Sauvegarder le référentiel séparément](https://help.tableau.com/current/server-linux/fr-ca/server_external_filestore_storage_backup_restore.htm#backup-repository-separately).
    
    - Extraits :
        - Considérez le nombre d’extraits qui seront publiés sur Tableau Server et la taille de chaque extrait. Testez vos besoins en publiant plusieurs extraits sur Tableau Server, puis en vérifiant l’espace disque utilisé. Vous pouvez utiliser cette quantité d’espace disque pour vous aider à déterminer le nombre d’extraits qui seront publiés sur Tableau Server dans la durée ainsi que l’augmentation de taille de chaque extrait existant.
        - Considérez l’espace requis par le répertoire temporaire pendant une actualisation d’extrait. Le répertoire temporaire, sur lequel un extrait est stocké pendant une actualisation, peut demander jusqu’à trois fois la taille de fichier finale de l’extrait.
    - Sauvegarde du référentiel :
        - Pour obtenir une estimation des données du référentiel, vérifiez la taille du répertoire `<data directory>/pgsql/data/base`.
        - Pour obtenir la taille exacte des données du référentiel, ouvrez le fichier de sauvegarde et utilisez la taille du fichier `workgroup.pg_dump`.
- Le nombre de cœurs de processeur est basé sur les « cœurs physiques ». Les cœurs physiques peuvent représenter le matériel serveur réel ou des cœurs sur une machine virtuelle. L’hyper-threading est ignoré dans le cadre du comptage des cœurs.
- La RAM affichée est le minimum recommandé pour une installation sur un seul nœud. Votre installation peut fonctionner de manière plus performante avec davantage de RAM, en fonction de l’activité, du nombre d’utilisateurs et des tâches d’arrière-plan, par exemple.

Pour voir la liste complète de recommandations et la configuration minimale requise, consultez [Configuration matérielle minimale requise et recommandée pour Tableau Server](#). Pour connaître les spécifications matérielles que Tableau utilise en interne pour tester l’évolutivité, consultez [Recommandations matérielles pour les installations de production](https://help.tableau.com/current/server-linux/fr-ca/server_baseline_config.htm#Hardware).

Pour des recommandations matérielles relatives à Tableau Server dans le nuage, consultez les sections suivantes :

- [Sélection d’un type et d’une taille d’instance AWS](https://help.tableau.com/current/server-linux/fr-ca/ts_aws_virtual_machine_selection.htm)
- [Sélection d’un type et d’une taille de machine virtuelle Google Compute Engine](https://help.tableau.com/current/server-linux/fr-ca/ts_gcp_virtual_machine_selection.htm)
- [Sélection d’un type et d’une taille de machine virtuelle Microsoft Azure](https://help.tableau.com/current/server-linux/fr-ca/ts_azure_virtual_machine_selection.htm)