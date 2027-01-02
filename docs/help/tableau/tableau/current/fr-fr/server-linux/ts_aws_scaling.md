---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c742f72f50cf2b3c4534ce4920f81feec4b3fa3396d79010203f6a51acf1337
title: Évolutivité de Tableau Server sur AWS
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ts_aws_scaling.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ts_aws_scaling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc112086a4177b3363acd8b11e686466f8e651262d4bd173a6c033a5d7cb14dd
description: Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Évolutivité de Tableau Server sur AWS

## Ceci est un contenu archivé

Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour.

Pour le contenu le plus récent sur le déploiement de Tableau Server, consultez la section [Déployer](https://help.tableau.com/current/server-linux/fr-fr/install.htm) de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour plus d’informations, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-fr/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-fr/learn/get-started/online-admin)

## Introduction

Tableau Server est conçu pour une évolutivité verticale lorsque vous ajoutez des cœurs de processeur et de la mémoire, et pour une évolutivité horizontale lorsque vous ajoutez des serveurs. Cette architecture vous permet d’optimiser l’utilisation des ressources informatiques tout en vous donnant la possibilité d’une évolutivité massive.

Pour créer de la redondance, vous devez ajouter d’autres serveurs qui hébergent des instances des processus Référentiel et Répertoire de fichiers, et d’autres processus. Dans ce scénario, vous devez isoler le serveur initial sur son propre nœud, et il devrait, dans l’idéal, exécuter aussi peu de processus de serveur que possible.

**Remarque :** bien que vous puissiez diviser une licence de 8 cœurs sur deux ordinateurs à 4 cœurs, nous vous recommandons une évolutivité par incréments d’ordinateurs à 8 cœurs uniquement.

## Équilibrage de charge

Dans AWS, Elastic Load Balancing (ELB) distribue automatiquement le trafic des applications entrantes sur plusieurs instances Amazon EC2 sur le cloud. Ceci vous permet d’obtenir des niveaux supérieurs de tolérance de panne dans vos applications, et fournit directement la quantité de capacité d’équilibrage de charge nécessaire pour distribuer le trafic des applications.

Vous pouvez utiliser ELB pour répartir les demandes sur plusieurs passerelles dans un cluster Tableau Server. Dans la figure ci-dessous, les trois nœuds disposent de passerelles qui servent à router des requêtes vers les processus serveur disponibles. À la différence du processus de référentiel, il n’existe pas de processus de passerelle passive ou de veille. Toutes les passerelles sont actives. Lorsque vous ajoutez un équilibreur de charge à un cluster Tableau Server, l’URL à laquelle les utilisateurs de Tableau accèdent appartient à l’équilibreur de charge, et non au Tableau Server initial.

![Un organigramme illustrant l’architecture d’équilibrage de charge sur trois instances Tableau Serveur.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ts_aws_elb.png)

## Haute disponibilité

Maintenant que vous avez fourni la redondance pour le répertoire de fichiers, le référentiel et la passerelle en ajoutant des nœuds supplémentaires, vous pouvez créer de la redondance pour l’instance Tableau Server initiale. Pour cela, créez une sauvegarde du Tableau Server initial. Bien que le serveur de sauvegarde doive être sous licence pendant l’installation, il n’est pas comptabilisé comme faisant partie des trois environnements autorisés par le contrat de licence de l’utilisateur final (CLUF) de Tableau.

Pour configurer la haute disponibilité, vous devez exécuter un cluster de basculement. Si vous configurez la haute disponibilité, le serveur Tableau Server initial peut exécuter un petit nombre de processus Tableau Server ou aucun. Pour plus d’informations, consultez [Haute disponibilité](https://help.tableau.com/current/server/fr-fr/distrib_ha.htm) dans l’aide de Tableau Server.