---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c12a74fbcb6faa828f36e0515d2148a5c0832d5bbcfa4d9bd7159145890fd07
title: Surveillance du matériel
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/blueprint/bp_hardware_monitoring.md
canonical_url: https://help.tableau.com/current/blueprint/fr-ca/bp_hardware_monitoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b04f5b3685b9dbb1a34e435deacd15adecd2bb606f23ea9be1b53ed4528c314
description: Blueprint guidance on routinely monitoring the hardware underlying Tableau Server for capacity and reliability.
---
[Passer au contenu principal](#main-content)

# Surveillance du matériel

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité vous permettant d’approfondir et d’améliorer la façon dont votre organisation utilise les données pour générer de l’impact. Pour commencer votre voyage, faites notre [évaluation](https://www.tableau.com/fr-ca/learn/webinars/tableaus-blueprint-self-assessment).

La fiabilité et les performances d’une application dépendent de celles du matériel sur lequel elle est installée. Il est important que l’infrastructure sous-jacente de votre déploiement Tableau Server soit régulièrement surveillée pour éviter les contraintes de capacité afin de ne pas surcharger le système, qu’il s’agisse de serveurs physiques ou de machines virtuelles, sur site ou dans le nuage. Les administrateurs système doivent surveiller l’UC, l’utilisation de la mémoire, les E/S de stockage, l’espace de stockage et l’utilisation de la bande passante du réseau.

## Tableau Server

Depuis Tableau 2019.3, l’outil [Resource Monitoring Tool](https://help.tableau.com/current/server/fr-ca/rmt-intro.htm) est offert en tant que composant du module [Tableau Advanced Management](https://help.tableau.com/current/server/fr-ca/itm_intro.htm) et donne un aperçu complet de l’état de Tableau Server, grâce à une interface utilisateur Web pour toutes les fonctionnalités. L’[agent Resource Monitoring Tool](https://help.tableau.com/current/server/fr-ca/rmt-concepts.htm#agent-service) s’exécute sur chacun des nœuds de votre groupement Tableau pour surveiller l’utilisation du matériel, les performances et les activités. Les données recueillies sont ensuite rassemblées par le [serveur principal Resource Monitoring Tool](https://help.tableau.com/current/server/fr-ca/rmt-concepts.htm#master-service). Processeur, mémoire, file d’attente de disque et réseau sont échantillonnés en utilisant WMI plusieurs fois par seconde pour produire des moyennes. Un événement Environment Down, qui est enregistré comme critique, est surveillé à un intervalle de 15 secondes par défaut et suit une règle de trois prises. Si l’état est hors ligne, ou s’il n’y a pas de réponse dans les 30 secondes qui suivent, pour trois requêtes d’interrogation consécutives, alors un incident critique est créé. Pour plus d’information, consultez les articles sur les [performances](https://help.tableau.com/current/server/fr-ca/rmt-charts.htm#performance) et les [pannes d’environnement](https://help.tableau.com/current/server/fr-ca/rmt-incidents-environment-down.htm).

![Présentation des environnements de Resource Monitoring Tool de Tableau.](/tableau/current/fr-ca/blueprint/fr-ca/Img/rmt-charts-environment-overview-performance.png)

RECOMMANDATIONS DE PRATIQUES EXEMPLAIRES :

Pour maintenir une marge de manœuvre suffisante et réduire la probabilité de contraintes de ressources, calculez les valeurs suivantes en fonction des spécifications de votre matériel et définissez les [seuils d’incidents matériels](https://help.tableau.com/current/server/fr-ca/rmt-incidents-hardware.htm) du Resource Monitoring Tool sur ce qui suit :

- UC supérieur à 80 % pendant 5 minutes
- Moins de 25 % de la mémoire disponible
- Moins de 20 % du disque disponible

Selon votre approche de surveillance d’entreprise, la surveillance matérielle peut être effectuée avec un service de surveillance d’entreprise basé sur un agent ou avec [PerfMon](https://help.tableau.com/current/server/fr-ca/perf_collect_perfmon.htm) sous Windows ([exemple de classeur](https://help.tableau.com/current/server/fr-ca/perf_analyze_sample_workbook.htm)). Les administrateurs Linux utiliseront les outils sysstat ou vmstat pour collecter des données à analyser dans un classeur similaire à la version Windows. Lors du déploiement sur des plateformes virtuelles, telles que VMware, HyperV ou Citrix, ou dans le nuage public, y compris [AWS](https://docs.aws.amazon.com/fr_ca/AWSEC2/latest/UserGuide/monitoring_ec2.html) (CloudWatch), [Microsoft Azure](https://docs.microsoft.com/fr-ca/azure/virtual-machines/windows/monitor) (Azure Portal) et [Google Cloud Platform](https://cloud.google.com/products/management/) (Google Stackdriver), ces plate-formes ont leurs propres utilitaires pour surveiller l’intégrité de leurs machines virtuelles. Ces outils permettent généralement de surveiller automatiquement votre infrastructure et de vous alerter lorsque vos seuils prédéfinis d’utilisation de 75 à 85 % sont dépassés.

Alternativement, [TabMon](https://github.com/tableau/TabMon) est un outil en source libre gratuit pour la surveillance des groupements Tableau Server. TabMon fournit une sortie structurée qui est analysée avec Tableau Desktop. Pour plus d’information, regardez [A Tour of the TabMon Sample Workbook](https://www.youtube.com/watch?v=62fZ3py0ZDA) qui montre comment surveiller l’UC, l’utilisation de la mémoire, les E/S de stockage, l’espace de stockage et la bande passante du réseau au niveau du processus Tableau Server. Cette information vous aidera à comprendre quand mettre à l’échelle Tableau Server. Dans le fichier TabMon.config, vous devez surveiller toutes les 300 secondes et conserver les données à intervalles de 30 jours pour gérer la taille de la base de données.

## Tableau Cloud

Étant donné que Tableau Cloud est une plateforme d’analytique offerte sous forme de logiciel-service, il a l’avantage d’être géré et optimisé par Tableau. Si vous vous connectez à des données sur site, l’activité et la disponibilité de Tableau Bridge doivent être surveillées. En tant qu’administrateur de site, vous pouvez surveiller le client Tableau Bridge de différentes façons :

- Surveillez le [trafic vers les sources de données](https://help.tableau.com/current/online/fr-ca/adminview_bridge_datasources.htm) avec des connexions en direct, grâce à la vue administrative intégrée.
- [Surveillez l’état des clients sur la page de paramétrage du site.](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm#understand-client-status)
- Surveillez les [performances des extraits Tableau Bridge](https://help.tableau.com/current/online/fr-ca/adminview_bridge_extract.htm) à l’aide de la vue administrative intégrée.
- Définissez des propriétaires de source de données afin qu’ils reçoivent des notifications pour les actualisations d’extraits.

Il convient de noter qu'en cas d'échec des sources de données, ce sont les propriétaires de source de données qui sont prévenus par courriel. Cette particularité se révèle importante pour le modèle de gestion centralisée, où les propriétaires des clients Tableau Bridge sont aussi les administrateurs de site. Il est généralement attendu d’eux qu’ils participent à l’identification et à la résolution des problèmes. Les propriétaires de source de données qui ne sont pas propriétaires de clients Tableau Bridge, quant à eux, configurent en général un transfert automatique des courriels à l’intention des administrateurs de site, afin de les tenir informés des problèmes, puisqu’ils ne reçoivent pas de notification automatique.

En tant que publicateur de sources de données, vous pouvez procéder de différentes manières si vous estimez que le traitement d’un extrait prend trop de temps. Les actualisations d’extraits par Tableau Bridge s’effectuent en deux étapes. Les extraits sont tout d’abord récupérés localement avec Tableau Bridge, puis envoyés à Tableau Cloud afin de les mettre en ligne. Pour déterminer ce qui cause votre problème, il peut s’avérer judicieux de récupérer le même extrait depuis Tableau Desktop et de comparer la durée de traitement avec celle de Tableau Bridge. Toute anomalie doit être signalée à votre personne-ressource chez Tableau afin d’analyser et de corriger votre problème.