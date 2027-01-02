---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1cdb9e6e263e32900a73bdfec7742704b015a3d5b433047975a29f4c8aa29078
title: Avant l’installation...
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/requ.md
canonical_url: https://help.tableau.com/current/server/fr-ca/requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8dcb1f0cd74e1580ee23aae55a938b3a6bcdc7d15ba55220010bf4ad73d37023
description: Understand requirements and recommendations before installing Tableau Server.
---
[Passer au contenu principal](#main-content)

# Avant l’installation...

**Remarque :** Vous pouvez trouver des détails supplémentaires sur les spécifications techniques pour Tableau Server sur le site Web de Tableau, [ici](http://www.tableau.com/fr-ca/products/techspecs#server "Spécifications techniques de Tableau Server").

Cette rubrique décrit les exigences et les recommandations que vous devez prendre en compte avant d’installer Tableau Server dans un environnement de production.

- Si vous êtes peu familier de Tableau Server et que vous souhaitez le déployer dans votre organisation, nous vous conseillons de commencer par déployer Tableau Server en tant que serveur unique dans un environnement de test. Le moyen le plus simple d’effectuer une installation sur un seul serveur consiste à suivre les étapes de la section [Lancer l’installation](https://help.tableau.com/current/server/fr-ca/jumpstart.htm).
- Si vous déployez Tableau Server dans un groupement distribué, vérifiez [Configuration requise par les environnements distribués](https://help.tableau.com/current/server/fr-ca/distrib_requ.htm) en plus de la configuration requise et des recommandations décrites dans cette rubrique.

## Validation de votre plan de déploiement de serveur

Avant de vous engager à installer un nouveau déploiement Tableau Server dans votre organisation, assurez-vous d’évaluer soigneusement vos options. Pour la plupart des organisations, Tableau Cloud fournira une solution d’analyse plus fiable, performante et rentable par rapport à l’auto-hébergement de Tableau Server. Pour plus d’informations sur la viabilité de Tableau Cloud pour votre organisation, consultez ce billet de blogue : [Should I move my analytics to the cloud?](https://www.tableau.com/fr-ca/blog/should-i-move-my-analytics-cloud)

Vous utilisez déjà Tableau Server et souhaitez migrer vers Tableau Cloud? Consultez [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm).

## Recommandations matérielles pour les installations de production

La liste suivante décrit les recommandations matérielles _minimales_ pour une utilisation en production, une installation à nœud unique de Tableau Server :

**Important :** Ce sont les recommandations minimales, et elles peuvent ne pas correspondre aux exigences de votre installation et de votre organisation. Par exemple, plusieurs facteurs peuvent affecter les besoins en espace disque, par exemple selon que vous publierez ou non des extraits, selon les flux, et le nombre de classeurs sur Tableau Server. Pour plus d’informations sur ce qui peut avoir un impact sur les besoins en espace disque libre, consultez [Exigences d’espace disque](https://help.tableau.com/current/server/fr-ca/requ_diskspace.htm).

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

Pour les déploiements dans le nuage public sur Amazon Web Services et Google Cloud Platform, leur « vCPU » est en fait une hyper-unité d’exécution du processeur, et non un cœur de processeur complet. Lors du dimensionnement des instances de nuage, vous aurez besoin de deux fois plus de vCPU que les exigences de processeur indiquées pour Tableau Server (8 vCPU requis pour une installation d’essai minimale, 16 vCPU pour une installation sur un nœud unique).

## Configuration système requise

Les systèmes d’exploitation Microsoft Windows Server 64 bits suivants sont pris en charge

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0&nbsp;-&nbsp;2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server&nbsp;2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-ca/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-ca/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server&nbsp;2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-ca/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-ca/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server&nbsp;2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Note:</strong>&nbsp;Windows Server&nbsp;2022 n’est <em>pas </em>pris en charge dans les versions antérieures à 2023.3.1. Depuis avril&nbsp;2023, les programmes d’installation de toutes les versions de Tableau Server sur Windows antérieures à 2023.3.1 bloqueront l’installation sur Windows&nbsp;2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-ca/Img/greencheckmark.png" alt=""></td></tr></tbody></table>

Tous les nœuds d’un groupement à plusieurs nœuds doivent utiliser le même type de système d’exploitation et la même version majeure de ce système d’exploitation. Par exemple, tous les nœuds Windows Server 2022 .

Vous ne pouvez pas installer une instance multinœud de Tableau Server sur une combinaison de nœuds Linux et Windows.

## Répertoire d’installation

Par défaut, Tableau Server est installé sur le lecteur système. Le lecteur sur lequel Windows est installé est le lecteur système. Dans la plupart des cas, le lecteur système est le lecteur C:\\. Dans ce cas par défaut, Tableau Server est installé dans les répertoires suivants :

- `C:\Program Files\Tableau\Tableau Server\packages`
- `C:\ProgramData\Tableau\Tableau Server`

Ne spécifiez pas un lien symbolique ou un emplacement de répertoire de données sur un volume NFS (Network File System).

### Emplacements d’installation non par défaut

Plutôt que d’installer sur le lecteur système, certaines organisations installent les applications sur un lecteur séparé. Lors de l’installation (ou pendant une installation automatisée), vous pouvez spécifier un emplacement d’installation différent. Si vous sélectionnez un lecteur d’installation ou un emplacement de dossier différent lors de l’installation, le répertoire de données pour Tableau Server sera installé sur le même chemin d’accès. Cela signifie que si vous installez sur un emplacement non par défaut, le chemin d’accès par défaut `` `C:\ProgramData\Tableau\Tableau Server` `` ne sera pas créé.

En cas d’installation sur un emplacement non par défaut, vous devez prendre en considération les points suivants :

- Vous devrez peut-être configurer les autorisations Exécuter en tant que service manuellement. Si vous n’utilisez pas le compte local prédéfini, NetworkServices, comme compte Exécuter en tant que service, vous devrez définir des autorisations pour le compte que vous allez utiliser. Vous devez définir ces autorisations après avoir installé Tableau Server. Consultez [Vérifier les autorisations de dossier](https://help.tableau.com/current/server/fr-ca/runas_confirm_read_ex.htm).
- Les fichiers journaux sont enregistrés sur `<installation path or drive>\data\tabsvc\logs`. Le chemin d’accès `` `C:\ProgramData\Tableau\Tableau Server`\data\tabsvc\logs `` dans une installation par défaut est converti en `<installation path or drive>\data\tabsvc\logs`.
- Vous devrez peut-être spécifier le même emplacement lorsque vous mettez à niveau vers des versions plus récentes de Tableau Server. Pour plus d’informations sur la mise à niveau, consultez [Présentation de la mise à niveau de Tableau Server](https://help.tableau.com/current/server/fr-ca/upgrade.htm).
    
    **Remarque :** Si vous exécutez Tableau Server sur une machine virtuelle, soit localement, soit dans le nuage, gardez à l’esprit les complications potentielles en matière de licence. Ceci s’applique que vous exécutiez Tableau Server de manière autonome ou en groupement. Si vous mettez simplement à niveau Tableau Server sur la machine virtuelle, vous n’avez pas besoin de prendre des mesures supplémentaires en matière de licence. Si vous envisagez de cloner la MV pour créer un nouvel environnement de production ou de test à mettre à niveau, vous devez désactiver toutes les licences Tableau Server avant le clonage. Si vous ne le faites pas, le nouvel environnement de MV peut se retrouver avec une licence non approuvée, et toute tentative de mise à niveau échouera.
    
    Pour cloner une MV, vérifiez que Tableau est sans licence (toutes les licences sont désactivées). Après avoir cloné la MV, activez la licence Tableau sur la MV clonée et poursuivez avec la mise à niveau.
- Lors de l’installation d’une instance multinœud de Tableau Server, l’emplacement d’installation (chemin) doit être le même sur chaque nœud.

## Tableau Prep Conductor

Tableau Prep Conductor est l’un des processus de Tableau Server. Il exécute un flux, vérifie les informations d’identification de connexion et envoie des alertes en cas d’échec d’un flux. Tableau Prep Conductor utilise les fonctions de programmation et de suivi de Tableau Server. Vous pouvez ainsi automatiser l’exécution des flux et mettre à jour la sortie du flux, plutôt que de vous connecter à Tableau Prep Builder pour exécuter manuellement des flux individuels à mesure que vos données changent.

La licence Tableau Prep Conductor est distincte et disponible par le biais de la licence Gestion des données. Pour plus d’informations sur les licences Tableau Prep Conductor, consultez [Obtenir une licence Gestion des données](https://help.tableau.com/current/server/fr-ca/dm_license.htm).

Il est recommandé d’activer Tableau Prep Conductor sur un nœud dédié. Pour plus d’informations :

- Si vous installez une nouvelle version de Tableau Server, consultez [Étape 1 (Nouvelle installation) : Installer Tableau Server avec Tableau Prep Conductor](https://help.tableau.com/current/server/fr-ca/prep_conductor_new_install.htm).
- Si vous ajoutez Tableau Prep Conductor à une installation existante de Tableau Server, consultez [Étape 1 (Installation existante) : Tableau Prep Conductor](https://help.tableau.com/current/server/fr-ca/prep_conductor_add_to_existing_install.htm).

## Exigences supplémentaires

Veillez à ce que votre environnement réponde également aux exigences supplémentaires suivantes :

**Nom d’hôte**

- Tableau Server doit être capable de résoudre le nom d’hôte à une adresse IP, soit en utilisant le serveur de nom de domaine (DNS), soit avec un fichier hôte local sur l’ordinateur exécutant Tableau Server. Par défaut, les fichiers hôtes sont stockés sur `\Windows\System32\Drivers\etc\hosts`.
- Le nom d’hôte du serveur ne doit pas changer après le démarrage de Tableau Services Manager lors du processus d’installation. Cela peut par exemple se produire si vous utilisez le paquet cloud-init pour initialiser un ordinateur virtuel, et que vous installez Tableau Server sur cet ordinateur virtuel.
- Les noms d’hôte qui incluent des tirets bas (\_) ne sont pas pris en charge par Tableau Server.

**Réactivité du DNS**

Les serveurs de noms de domaine configurés pour les nœuds Tableau Server doivent répondre rapidement et de manière fiable aux recherches d’enregistrements A et AAAA pour les noms d’hôte utilisés lors de la résolution à l’exécution. Cela inclut le renvoi rapide de réponses négatives (par exemple, SXDOMAIN) lorsqu’un nom d’hôte n’est pas enregistré. La lenteur des réponses DNS ou le dépassement des délais d’attente peut entraîner des retards de connexion et d’exécution des requêtes.

**Adresse IP statique**

L’ordinateur sur lequel vous installez Tableau Server doit avoir une adresse IPv4 ou IPv6 statique.

Si IPv4 et IPv6 sont tous deux activés ou si plusieurs cartes réseau (NIC) sont utilisées, il peut en résulter un comportement inattendu. Pour en savoir plus, consultez les articles suivants :

- **Pour les déploiements Tableau Server exécutés sous Windows Server 2019 :** les modifications apportées au comportement de la configuration IPv6 de Windows Server 2019 peuvent avoir pour effet de donner la priorité à IPv6 par rapport à IPv4. Pour vérifier la priorité de IPv6, consultez l’article [Les adresses IP de Tableau Server ont changé et les services TSM ne s’affichent pas tous correctement](https://help.salesforce.com/s/articleView?id=001474911&type=1) dans la base de connaissances de Tableau et mettez à jour les paramètres de votre ordinateur.
- **Lorsque plusieurs cartes réseau NIC sont utilisées :** dans les déploiements où plusieurs cartes réseau sont utilisées, consultez la section [Résoudre les problèmes liés à l’état de processus incohérents](https://help.tableau.com/current/server/fr-ca/trouble_inconsistent_process_status.htm) pour connaître les meilleures pratiques.

**Pilotes de base de données**

Pour vous connecter à des sources de données spécifiques, vous devez avoir installé les pilotes de base de données corrects sur l’ordinateur sur lequel vous installez Tableau Server. Pour plus d’informations, consultez [Pilotes de base de données](https://help.tableau.com/current/server/fr-ca/dbdriver.htm).

**Ports disponibles**

TSM et Tableau Server ont chacun besoin d’un port TCP disponible pour que vous puissiez y accéder. TSM utilise par défaut le port 8850, et le service de passerelle Tableau Server utilise par défaut le port 80. Nous vous recommandons vivement de veiller à ce que les ports 8850 et 80 ne soient pas utilisés sur votre système avant l’installation de Tableau Server. Si ces ports ne sont pas disponibles, les ports TSM et de passerelle peuvent être remappés de manière dynamique aux différents numéros de port, et il n’existe actuellement pas d’interface indiquant le port auxquels ils ont été remappés.

Si vous installez Tableau Server sur un ordinateur qui exécute également IIS (déploiement non recommandé), vous devez modifier le numéro du port de la passerelle de Tableau pour éviter tout conflit avec IIS. Vous pouvez spécifier un numéro de port de passerelle différent pendant le processus d’installation.

Consultez [Ports de Tableau Services Manager](https://help.tableau.com/current/server/fr-ca/ports.htm).

**Configuration du pare-feu local**

Si vous exécutez un pare-feu sur l’ordinateur sur lequel vous installerez Tableau Server, vous devez ouvrir les ports par défaut suivants pour le trafic Tableau Server. Tous les numéros de port, à l’exception du port 443, peuvent être modifiés.

<table class="simple-table" style=""><colgroup><col style="width: 10%;"><col style="width: 10%;"><col style="width: 50%;"><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">Port</th><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">TCP/UDP</th><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">Utilisé par ...</th><th colspan="2" class="TableStyle-Basic-Border-HeadD-Column1-Header1">TYPE D’INSTALLATION</th></tr><tr class="TableStyle-Basic-Border-Head-Header1"><th style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">Toutes installations</th><th style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadD-Column1-Header1"><p>Distribué/Haute disponibilité</p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">80</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Passerelle</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">443</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SSL. Lorsque Tableau Server est configuré pour SSL, le serveur d’applications redirige les demandes vers ce port. Ne modifiez pas ce port.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8850</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Services Manager.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8060</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Base de données PostgreSQL.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8061</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Port de vérification de la sauvegarde PostgreSQL</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><strong>X</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8000-9000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Plage de ports réservée par défaut pour le mappage dynamique des processus Tableau</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><b>X</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">27000-27009</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Plage de ports utilisée par Tableau Server pour le service de licence. Cette plage doit être ouverte sur le nœud exécutant le service de licence et accessible à partir d’autres nœuds. Par défaut, le nœud initial exécute le service de licence.</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;">&nbsp;</td></tr></tbody></table>

Consultez [Ports de Tableau Services Manager](https://help.tableau.com/current/server/fr-ca/ports.htm)

Pour des informations sur la configuration du pare-feu Windows local, consultez la documentation sur le produit Microsoft.

**Administrateur local**

Le compte que vous utilisez pour exécuter le programme d’installation doit appartenir au groupe Administrateurs locaux sur l’ordinateur Windows où Tableau Server est installé.

Par défaut, vous devez également utiliser un compte doté de droits d’administrateur local pour exécuter les outils de l’interface utilisateur Web et de l’interface en ligne de commande Tableau Services Manager (TSM). Toutefois, une fois que vous avez installé Tableau Server, vous pouvez spécifier un groupe Windows pour l’administration TSM. Consultez [Configurer un groupe d’administration TSM personnalisé](https://help.tableau.com/current/server/fr-ca/security_tsm_admin_group.htm).

Utilisez TSM pour configurer les composants Tableau Server s’appuyant sur un accès au niveau du système d’exploitation, par exemple les processus, l’authentification, les fichiers journaux, les licences et les alertes. Voir [Authentification TSM](https://help.tableau.com/current/server/fr-ca/tsm_overview.htm#Authenti).

L’administration spécifique à Tableau, par exemple l’importation d’utilisateurs, la création de sites, la création Web, etc., est effectuée par les administrateurs Tableau Server. Vous pouvez configurer ces comptes administratifs en attribuant des rôles aux utilisateurs après l’installation. Le compte d’administrateur Tableau Server initial est créé dans le cadre du processus d’installation. Consultez [Ajouter un compte Administrateur](https://help.tableau.com/current/server/fr-ca/startup.htm).

**Compte Exécuter en tant que service**

Le compte Exécuter en tant que service pour l’exécution du service Tableau Server est utile si vous utilisez l’authentification NT avec des sources de données ou si vous prévoyez d’effectuer un emprunt d’identité SQL Server. Pour plus d’informations, consultez [Compte Exécuter en tant que service](https://help.tableau.com/current/server/fr-ca/runas.htm) et [Emprunt d’identité dans SQL Server](https://help.tableau.com/current/server/fr-ca/impers.htm).

Dans certaines organisations, la stratégie de sécurité ou autres solutions de gestion du système sont utilisées pour normaliser les autorisations et les comptes sur les serveurs d’applications. Si votre entreprise utilise une solution de ce type, veillez à configurer le système afin de gérer les autorisations de dossier requises par le compte Exécuter en tant que service. Consultez [Vérifier les autorisations de dossier](https://help.tableau.com/current/server/fr-ca/runas_confirm_read_ex.htm).

**Logiciel antivirus**

Le logiciel antivirus qui analyse les répertoires utilisés par Tableau Server peut interférer avec l’installation et l’utilisation continue de Tableau Server. Dans certains cas, cela peut entraîner des échecs d’installation, des problèmes de démarrage de Tableau Server ou des incidences sur les performances. Si vous prévoyez de lancer un logiciel antivirus sur l’ordinateur exécutant Tableau Server, suivez les recommandations de la [Base de connaissances](http://kb.tableau.com/articles/howto/improving-performance-by-using-antivirus-exclusions?lang=fr-ca).

_Passez à l’étape suivante : [Installer et configurer Tableau Server](https://help.tableau.com/current/server/fr-ca/install_config_top.htm)._