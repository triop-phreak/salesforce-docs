---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: def74714fd72cd52b11f54da83fa2827716c227e51c2e2f1b63885decf5a111b
title: Sélection d’un type et d’une taille de machine virtuelle Microsoft Azure
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/ts_azure_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/fr-ca/ts_azure_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3479cc8b051e8fcc5aaae37b5c5477c9dc36b8eeaaa45c3e3b0e74635c5537f6
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Sélection d’un type et d’une taille de machine virtuelle Microsoft Azure

## Ceci est un contenu archivé

Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour.

Pour consulter le dernier contenu de déploiement de Tableau Server, consultez le et la section [Déployer](https://help.tableau.com/current/server/fr-ca/install.htm) de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour en savoir plus, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-ca/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-ca/learn/get-started/online-admin)

## Introduction

Microsoft Azure propose de nombreux types d’images VM dans différentes tailles. Le choix d’une image VM adaptée à votre charge de travail constitue un facteur important pour la réussite d’un déploiement Tableau Server. Vous avez le choix parmi une large gamme d’images VM Microsoft Azure. Pour obtenir une liste complète de tous les types et tailles d’image de machine virtuelle disponibles, consultez [Série de machines virtuelles](https://azure.microsoft.com/fr-ca/pricing/details/virtual-machines/series/) sur le site Web de Microsoft Azure.

Il est important de sélectionner une image capable d’exécuter Tableau Server. L’image VM doit être conforme aux [recommandations matérielles](http://www.tableau.com/fr-ca/products/techspecs#server) de Tableau Server (8 cœurs et 128 Go de RAM au minimum). Nous vous recommandons de choisir une instance prenant en charge le [Stockage Premium](https://docs.microsoft.com/fr-ca/azure/storage/common/storage-premium-storage) Azure.

Au minimum, une instance Tableau Server 64 bits requiert un processeur 4 cœurs (l’équivalent de 8 vCPU Azure) et 64 Go de RAM. Toutefois, il est vivement recommandé d’utiliser un total de 8 cœurs de processeur (16 vCPU Azure) et 128 Go de RAM pour une seule machine virtuelle de production Microsoft Azure.

## Types et tailles de VM typiques pour les environnements de développement, de test et de production

- Série D – D13, D14, D16
- Série DS – DS13, DS14

**Remarque :** nous vous recommandons d’utiliser la série DS avec Stockage Premium qui est plus adaptée aux bases de données et autres applications à hautes performances. En général, les instances D16s\_v3 ou DS13\_V2 sont un bon choix. À des fins de test ou de démonstration, vous pouvez juger qu’une machine virtuelle à quatre cœurs (par exemple la DS13\_V2) est suffisante.

Utilisez deux ou trois disques dans la configuration RAID 0 pour obtenir suffisamment d’opérations d’entrée/sortie par seconde (IOPS) sur un seul volume pour assurer un débit disque élevé. Deux disques agrégés en un seul volume fournissent des performances suffisamment élevées pour un nœud supplémentaire n’hébergeant pas repo. Si vous exécutez Tableau Server sur un seul ordinateur, utilisez trois lecteurs agrégés en tant qu’un seul volume (RAID 0) pour fournir des performances disque améliorées, étant donné qu’un plus grand nombre d’opérations disque auront lieu sur cet ordinateur.

## Spécifications recommandées pour une seule instance de production

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Composant/Ressource</th><th colspan="10">Microsoft Azure</th></tr><tr><td><p>Unité centrale de traitement</p></td><td colspan="10"><p>16 cœurs vCPU</p></td></tr><tr><td><p>Système d’exploitation</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0&nbsp;-&nbsp;2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server&nbsp;2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-ca/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-ca/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server&nbsp;2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-ca/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-ca/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server&nbsp;2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Note:</strong>&nbsp;Windows Server&nbsp;2022 n’est <em>pas </em>pris en charge dans les versions antérieures à 2023.3.1. Depuis avril&nbsp;2023, les programmes d’installation de toutes les versions de Tableau Server sur Windows antérieures à 2023.3.1 bloqueront l’installation sur Windows&nbsp;2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-ca/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Mémoire</p></td><td colspan="10"><p>128+ Go de RAM (4&nbsp;Go de RAM par vCPU)</p></td></tr><tr><td><p>Espace de stockage</p></td><td colspan="10"><p>Deux volumes&nbsp;:</p><p>Volume de 30-50 GiB pour le système d’exploitation</p><p>Volume de 100 GiB ou plus pour Tableau Server</p></td></tr><tr><td><p>Type de stockage</p></td><td colspan="10"><p>Stockage Premium P20 (512 Go)++</p><p>Pour plus d’informations, consultez <a href="https://docs.microsoft.com/fr-ca/azure/storage/common/storage-premium-storage" target="_blank">Stockage Premium hautes performances et disques gérés pour machines virtuelles</a> sur le site Web de Microsoft Azure.</p></td></tr><tr><td><p>Latence du disque</p></td><td colspan="10"><p>Inférieure ou égale à 20 ms comme mesuré par le compteur de performances<b> Moyenne disque s/transfert</b> dans Windows.</p></td></tr></tbody></table>