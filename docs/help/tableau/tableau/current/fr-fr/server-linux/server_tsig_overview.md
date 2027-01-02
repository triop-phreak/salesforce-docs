---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: adf641865702a8ebb325233a622fd33fd38d171355f092ecfba375185aa73832
title: Tableau Server Independent Gateway
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server_tsig_overview.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server_tsig_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b8931c89402aac35de7ef1d7082174e1420d50c319550b86d881281dfb7af0e
description: Overview of Tableau Server Independent Gateway reverse proxy and load balancer.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Tableau Server Independent Gateway

Cette rubrique fournit une vue d’ensemble de Tableau Server Independent Gateway.

Independent Gateway est un serveur proxy inverse et un équilibreur de charge basé sur Apache httpd. Il utilise la même version d’Apache httpd que le processus de passerelle Tableau Server interne au cluster Tableau Server, mais il convient au déploiement dans une DMZ réseau. Parce que Independent Gateway fait partie de Tableau Server, il est géré par TSM et ne nécessite pas de configuration séparée.

Sa configuration a une connaissance complète de la topologie des composants Tableau Server accessibles de manière externe et est mise à jour lorsque la topologie du cluster change. Après un simple processus d’installation d’Independent Gateway, les choix de configuration sont effectués de manière centralisée à l’aide des éléments de configuration de Tableau Services Manager (TSM).

Avec cette fonctionnalité, Tableau Server peut maintenant être configuré de deux façons :

- Installez Tableau Server dans une installation autonome. Tout proxy inverse doit être installé et géré séparément.
- Installez Tableau Server et installez Independent Gateway en tant que proxy inverse géré par Tableau Server (version 2022.1 et ultérieure).

## Pourquoi utiliser Independent Gateway ?

L’utilisation d’Independent Gateway présente les avantages suivants par rapport à l’installation d’un proxy inverse distinct :

- **Entièrement pris en charge :** lndependent Gateway fait partie d’une installation Tableau Server et est entièrement pris en charge par Tableau.
- **Conscient de Tableau Server :** lorsque vous utilisez un proxy inverse distinct, il doit être mis à jour lorsque la topologie de Tableau Server change. Independent Gateway est pleinement conscient de tous les composants Tableau Server pouvant être appelés de manière externe, et est mis à jour lorsque ceux-ci changent.

## Gestion d’Independent Gateway

### Gestion des licences

Pour utiliser Independent Gateway, vous devez disposer des capacités Advanced Management dans Tableau Server. Aucune gestion de licence n’est effectuée sur le nœud Independent Gateway. Pour plus d’informations, consultez [À propos de Tableau Advanced Management sur Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/itm_intro.htm). Si vous n’avez pas activé une clé Advanced Management ou si la licence a expiré, vous verrez le comportement suivant :

- Si vous essayez de configurer Tableau Server avec Independent Gateway, l’opération échouera.
- Si vous utilisez déjà Independent Gateway et que la licence Advanced Management expire, le serveur échouera au redémarrage.

### Sauvegarde et restauration

Independent Gateway n’a aucun impact sur la sauvegarde ou la restauration. Une sauvegarde ou une restauration de Tableau Server n’inclura aucune information ou configuration pour Independent Gateway. Si vous utilisez la sauvegarde pour créer une nouvelle installation de Tableau, vous devrez installer, configurer et activer séparément Independent Gateway pour la nouvelle installation de Tableau Server.

### Considérations sur la haute disponibilité

Vous pouvez installer plusieurs instances d’Independent Gateway pour fournir une haute disponibilité robuste sur votre proxy inverse. Vous pouvez également souhaiter augmenter le nombre de nœuds Independent Gateway si vous avez un grand nombre de sessions client accédant à Tableau.

Tous les nœuds doivent utiliser le même système d’exploitation. Pour plus d’informations, consultez [Configuration logicielle requise pour un serveur multinœud](https://help.tableau.com/current/server-linux/fr-fr/distrib_requ.htm#DistribPrereqOS).

## Topologie

Lorsque vous configurez Tableau Server avec Independent Gateway, vous n’avez plus besoin d’installer et de configurer un proxy inverse séparé. Independent Gateway apparaîtra sur la page d’état de TSM en tant que service externe.

**Remarque :** la page d’état et la sortie d’état sur la CLI n’afficheront qu’une seule instance d’Independent Gateway, même si vous avez installé plusieurs nœuds Independent Gateway.

## Suivant

[Installer Tableau Server avec Independent Gateway](https://help.tableau.com/current/server-linux/fr-fr/server_tsig_new_install.htm)

## Autres articles de cette section