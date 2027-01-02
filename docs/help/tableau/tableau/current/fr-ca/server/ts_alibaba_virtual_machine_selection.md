---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3819157a19e25baa8c6be7d70a9080f932405c3dabf2d60b1061d4dd97b95649
title: Sélection d’un type et d’une taille d’instance Alibaba ECS
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/ts_alibaba_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/fr-ca/ts_alibaba_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b08ee5e604d7d15adbc7e6486b9d942e910520faa36a2f3e413510e6886f8bc1
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Sélection d’un type et d’une taille d’instance Alibaba ECS

## Ceci est un contenu archivé

Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour.

Pour consulter le dernier contenu de déploiement de Tableau Server, consultez le et la section [Déployer](https://help.tableau.com/current/server/fr-ca/install.htm) de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour en savoir plus, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-ca/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-ca/learn/get-started/online-admin)

## Introduction

Alibaba Cloud offre de nombreux types d’instances de différentes tailles. Le choix de l’instance adaptée à votre charge de travail constitue un facteur important pour la réussite d’un déploiement Tableau Server. Vous avez le choix parmi une large gamme d’instances. Pour une liste complète de tous les types et tailles d’instances disponibles, consultez [Options de types d’instances](https://www.alibabacloud.com/help/doc-detail/25378.htm) sur le site Web d’Alibaba.

Il est important de sélectionner une instance capable d’exécuter Tableau Server. L’instance doit être conforme aux recommandations matérielles de Tableau Server (8 cœurs et 128 Go de RAM au minimum).

Au minimum, une instance Tableau Server 64 bits requiert un processeur 4 cœurs (l’équivalent de 8 vPCU sur une instance Alibaba Cloud Elastic Compute Service (ECS)) et 64 Go de RAM. Toutefois, un total de 8 cœurs de processeur (16 vCPU sur une instance ECS) et 128 Go de RAM sont vivement recommandés par instance de production ECS.

Le système d’exploitation Windows identifiera ces 16 vCPU comme 8 cœurs. Il n’y a donc aucune incidence négative au niveau de la licence.

## Types et tailles d’instances typiques pour les environnements de développement, de test et de production

- ecs.c5.4xlarge
- ecs.g5.4xlarge
- ecs.r5.4xlarge

**Remarque :** certains types d’instances peuvent ne pas être disponibles dans toutes les régions.

## Spécifications recommandées pour une seule instance de production

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Composant/Ressource</th><th colspan="10">Alibaba Cloud</th></tr><tr><td><p>Unité centrale de traitement</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>Système d’exploitation</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0&nbsp;-&nbsp;2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server&nbsp;2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-ca/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-ca/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server&nbsp;2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-ca/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-ca/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server&nbsp;2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Note:</strong>&nbsp;Windows Server&nbsp;2022 n’est <em>pas </em>pris en charge dans les versions antérieures à 2023.3.1. Depuis avril&nbsp;2023, les programmes d’installation de toutes les versions de Tableau Server sur Windows antérieures à 2023.3.1 bloqueront l’installation sur Windows&nbsp;2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-ca/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Mémoire</p></td><td colspan="10"><p>128+ Go de RAM (4&nbsp;Go de RAM par vCPU)</p></td></tr><tr><td><p>Espace de stockage</p></td><td colspan="10"><p>Deux volumes&nbsp;:</p><p>Volume de 30-50 GiB pour le système d’exploitation</p><p>Volume de 100 GiB ou plus pour Tableau Server</p></td></tr><tr><td><p>Type de stockage</p></td><td colspan="10"><p>Disque SSD Cloud</p><p>Pour plus d’informations sur les disques SSD Cloud, consultez <a href="https://www.alibabacloud.com/help/doc-detail/25383.htm" target="_blank">Disques Cloud et stockage partagé en bloc</a> sur le site Web d’Alibaba.</p></td></tr><tr><td><p>Latence du disque</p></td><td colspan="10"><p>Inférieure ou égale à 20 ms comme mesuré par le compteur de performances<b> Moyenne disque s/transfert </b>dans Windows.</p><p>Pour plus d’informations sur la latence du disque dans Alibaba Cloud et sa relation avec IOPS, consultez <a href="https://www.alibabacloud.com/help/doc-detail/25382.htm" target="_blank">Paramètres de stockage et test de performances</a> sur le site Web d’Alibaba.</p></td></tr></tbody></table>