---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 19317a56c07b04f1ba3ef3847e26e276006ffcf9af71eafdd093bf00d850e21b
title: Sélection d’un type et d’une taille de machine virtuelle Google Compute Engine
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/ts_gcp_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/fr-fr/ts_gcp_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d8b8852437f4d38e17c3b7dfefc0fcb51ae6ab17a62fa7d1cdb99f71cf27f82
description: Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Sélection d’un type et d’une taille de machine virtuelle Google Compute Engine

## Ceci est un contenu archivé

Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour.

Pour le contenu le plus récent sur le déploiement de Tableau Server, consultez la section [Déployer](https://help.tableau.com/current/server/fr-fr/install.htm) de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour plus d’informations, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-fr/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-fr/learn/get-started/online-admin)

## Introduction

Google Cloud Platform propose de nombreux types de machines virtuelles (VM) Google Compute Engine (GCE) dans différentes tailles. Le choix d’une VM adaptée à votre charge de travail constitue un facteur important pour la réussite d’un déploiement Tableau Server. Vous avez le choix parmi une large gamme de VM. Pour une liste complète de tous les types et tailles de VM disponibles, consultez la page [Types de machines](https://cloud.google.com/compute/docs/machine-types) sur le site Web de Google.

Il est important de sélectionner une VM capable d’exécuter Tableau Server. La machine virtuelle doit être conforme aux recommandations matérielles de Tableau Server (8 cœurs et 128 Go de RAM au minimum).

Au minimum, une instance 64 bits de Tableau Server requiert un processeur 4 cœurs (l’équivalent de 8 vCPU Google Compute Engine) et 64 Go de RAM. Toutefois, il est vivement recommandé d’utiliser un total de 8 cœurs de processeur (16 vCPU Google Compute Engine) et 128 Go de RAM par VM de production Google Compute Engine.

Le système d’exploitation Windows identifiera ces 16 vCPU comme 8 cœurs. Il n’y a donc aucune incidence négative au niveau de la licence.

## Types et tailles de VM typiques pour les environnements de développement, de test et de production

- n2-standard-16

## Spécifications recommandées pour une seule instance de production

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Composant/Ressource</th><th colspan="10">Google Cloud Platform</th></tr><tr><td><p>Processeur</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>Système d’exploitation</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-fr/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-fr/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-fr/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-fr/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Remarque&nbsp;:</strong>&nbsp;Windows Server 2022 n’est <em>pas </em>pris en charge dans les versions antérieures à 2023.3.1. Depuis avril&nbsp;2023, les programmes d’installation de toutes les versions de Tableau Server sur Windows antérieures à la version&nbsp;2023.3.1. bloquent l’installation sur Windows&nbsp;2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-fr/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Mémoire</p></td><td colspan="10"><p>128+&nbsp;Go de RAM (4&nbsp;Go de RAM par vCPU)</p></td></tr><tr><td><p>Espace de stockage</p></td><td colspan="10"><p>Deux volumes :</p><p>Volume de 30-50 GiB pour le système d’exploitation</p><p>Volume de 100 GiB ou plus pour Tableau Server</p></td></tr><tr><td><p>Type de stockage</p></td><td colspan="10"><p>Disque SSD persistant SSD, 200 Go++</p><p>Pour plus d’informations sur les disques SSD persistants, consultez <a href="https://cloud.google.com/compute/docs/disks/">Options de stockage</a> sur le site Web Google Cloud Platform.</p></td></tr><tr><td><p>Latence du disque</p></td><td colspan="10"><p>Inférieure ou égale à 20 ms comme mesuré par le compteur de performances<b> Moyenne disque s/transfert</b> dans Windows.</p></td></tr></tbody></table>