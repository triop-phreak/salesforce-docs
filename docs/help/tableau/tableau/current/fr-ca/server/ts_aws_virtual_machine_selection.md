---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8bf7e06053613480a2f3340b6953b4091dcf72a3a7d54131936efaf6bc8b1720
title: Sélection d’un type et d’une taille d’instance AWS
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/ts_aws_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/fr-ca/ts_aws_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99f97f21579be9335ec9b88137116ecdf851e1d08e2026d7abb7a49423a1b62c
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Sélection d’un type et d’une taille d’instance AWS

## Ceci est un contenu archivé

Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour.

Pour consulter le dernier contenu de déploiement de Tableau Server, consultez le et la section [Déployer](https://help.tableau.com/current/server/fr-ca/install.htm) de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour en savoir plus, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-ca/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-ca/learn/get-started/online-admin)

## Introduction

Le choix de l’instance adaptée à votre charge de travail constitue un facteur important pour la réussite d’un déploiement Tableau Server. Vous avez le choix parmi une large gamme de types d’instances Amazon EC2. Pour une liste complète de tous les types et tailles d’instances disponibles, consultez [Types d’instances Amazon EC2](https://aws.amazon.com/ec2/instance-types/) sur le site Web d’AWS.

Au minimum, une instance Tableau Server 64 bits requiert un processeur 4 cœurs (l’équivalent de 8 vCPU AWS) et 64 Go de RAM. Toutefois, un total de 8 cœurs de processeur (16 vCPU AWS) et 128 Go de RAM sont vivement recommandés par instance de production Amazon EC2.

Un vCPU AWS est un hyperthread unique de cœur Intel Xeon à 2 threads pour les instances M5 , M4, C5, C4, R4 et R4. Pour envisager simplement cette configuration, gardez à l’esprit qu’un vCPU AWS équivaut à la moitié d’un cœur physique. Ainsi, lorsque vous choisissez une taille d’instance Amazon EC2, vous devez doubler le nombre de cœurs que vous avez achetés ou souhaitez déployer. Exemple : Vous avez acheté une licence de 8 cœurs pour Tableau Server (ou vous avez besoin de prendre en charge suffisamment d’utilisateurs actifs où 8 cœurs sont garantis). Vous devez choisir un type d’instance Amazon EC2 équipée de 16 vCPU. Pour plus d’informations sur le nombre de vCPU égal à un cœur physique, consultez [Cœurs physiques par type d’instance Amazon EC2 et RDS DB](https://aws.amazon.com/ec2/physicalcores/) sur le site d’AWS.

Le système d’exploitation Windows identifiera ces 16 vCPU comme 8 cœurs. Il n’y a donc aucune incidence négative au niveau de la licence.

## Types et tailles d’instances typiques pour les environnements de développement, de test et de production

- C5.4xlarge (convient uniquement aux environnements de développement)
- m5.4xlarge (convient uniquement aux environnements de développement ou de test)
- r5.4xlarge (convient aux environnements de développement, de test ou de production)

**Remarque :** l’installation de Tableau Server sur des instances Amazon EC2 T2 n’est pas prise en charge.

Pour une comparaison des performances des différents types d’instances Amazon EC2 qui ont été testés avec Tableau Server, consultez [Tableau à la vitesse d’EC2](https://www.tableau.com/fr-ca/learn/whitepapers/tableau-speed-of-aws-ec2).

### Spécifications recommandées pour une seule instance de production

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Composant/Ressource</th><th colspan="10">Amazon Web Services</th></tr><tr><td><p>Unité centrale de traitement</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>Système d’exploitation</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0&nbsp;-&nbsp;2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server&nbsp;2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-ca/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-ca/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server&nbsp;2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-ca/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-ca/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server&nbsp;2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Note:</strong>&nbsp;Windows Server&nbsp;2022 n’est <em>pas </em>pris en charge dans les versions antérieures à 2023.3.1. Depuis avril&nbsp;2023, les programmes d’installation de toutes les versions de Tableau Server sur Windows antérieures à 2023.3.1 bloqueront l’installation sur Windows&nbsp;2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/fr-ca/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Mémoire</p></td><td colspan="10"><p>128+ Go de RAM (4&nbsp;Go de RAM par vCPU)</p></td></tr><tr><td><p>Espace de stockage</p></td><td colspan="10"><p>Deux volumes&nbsp;:</p><p>Volume de 30-50 GiB pour le système d’exploitation</p><p>Volume de 100 GiB ou plus pour Tableau Server</p></td></tr><tr><td><p>Type de stockage</p></td><td colspan="10"><p>EBS recommandé (SSD (gp2) ou Provisioned IOPS)</p></td></tr><tr><td><p>Latence du disque</p></td><td colspan="10"><p>Inférieure ou égale à 20 ms comme mesuré par le compteur de performances<b> Moyenne disque s/transfert</b> dans Windows.</p></td></tr></tbody></table>