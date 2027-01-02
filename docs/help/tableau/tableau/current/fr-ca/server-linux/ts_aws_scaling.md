---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2591d8d470bf4bb7ea88f6e776d38ce38fddbf7fecab3377292a6b4ab0e8d35
title: Évolutivité de Tableau Server sur AWS
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/ts_aws_scaling.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/ts_aws_scaling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 39ae2f0e88ccd6e532d6b80b04e821b200fd38f9c76ac198dc2b2df56be7557e
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Évolutivité de Tableau Server sur AWS

## Ceci est un contenu archivé

Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour.

Pour consulter le dernier contenu de déploiement de Tableau Server, consultez le [déploiement](https://help.tableau.com/current/server-linux/fr-ca/install.htm) et la section de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour en savoir plus, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-ca/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-ca/learn/get-started/online-admin)

## Introduction

Tableau Server est conçu pour une évolutivité verticale lorsque vous ajoutez des cœurs de processeur et de la mémoire, et pour une évolutivité horizontale lorsque vous ajoutez des serveurs. Cette architecture vous permet d’optimiser l’utilisation des ressources informatiques tout en vous donnant la possibilité d’une évolutivité massive.

Pour créer de la redondance, vous devez ajouter d’autres serveurs qui hébergent des instances des processus Référentiel et stockage de fichiers, et d’autres processus. Dans ce scénario, vous devez isoler le serveur initial sur son propre nœud, et il devrait, dans l’idéal, exécuter aussi peu de processus de serveur que possible.

**Remarque :** Bien que vous puissiez diviser une licence de 8 cœurs sur deux ordinateurs à 4 cœurs, nous vous recommandons une évolutivité par incréments d’ordinateurs à 8 cœurs uniquement.

## Équilibrage de charge

Dans AWS, Elastic Load Balancing (ELB) distribue automatiquement le trafic des applications entrantes sur plusieurs instances Amazon EC2 dans le nuage. Ceci vous permet d’obtenir des niveaux supérieurs de tolérance de panne dans vos applications, et fournit directement la quantité de capacité d’équilibrage de charge nécessaire pour distribuer le trafic des applications.

Vous pouvez utiliser ELB pour répartir les demandes sur plusieurs passerelles dans un groupement Tableau Server. Dans la figure ci-dessous, les trois nœuds disposent de passerelles qui servent à router des requêtes vers les processus serveur disponibles. À la différence du processus de référentiel, il n’existe pas de processus de passerelle passive ou de veille. Toutes les passerelles sont actives. Lorsque vous ajoutez un équilibreur de charge à un groupement Tableau Server, l’URL à laquelle les utilisateurs de Tableau accèdent appartient à l’équilibreur de charge, et non au Tableau Server initial.

![Un organigramme illustrant l’architecture d’équilibrage de charge sur trois instances Tableau Server.](/tableau/current/fr-ca/server-linux/fr-ca/Img/ts_aws_elb.png)

## Haute disponibilité

Maintenant que vous avez fourni la redondance pour le stockage de fichiers, le référentiel et la passerelle en ajoutant des nœuds supplémentaires, vous pouvez créer de la redondance pour l’instance Tableau Server initiale. Pour cela, créez une sauvegarde du Tableau Server initial. Bien que le serveur de sauvegarde doive être sous licence pendant l’installation, il n’est pas comptabilisé comme faisant partie des trois environnements autorisés par le contrat de licence de l’utilisateur final (CLUF) de Tableau.

Pour configurer la haute disponibilité, vous devez exécuter un groupement de basculement. Si vous configurez la haute disponibilité, le serveur Tableau Server initial peut exécuter un petit nombre de processus Tableau Server ou aucun. Pour plus d’informations, consultez [Haute disponibilité](https://help.tableau.com/current/server/fr-ca/distrib_ha.htm) dans l’aide de Tableau Server.