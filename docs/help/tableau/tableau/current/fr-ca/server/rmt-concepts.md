---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 836fffded03c399a5b407e618b845e2a0ae7c1a8ac04788efc9b5564862e8e60
title: Concepts
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/rmt-concepts.md
canonical_url: https://help.tableau.com/current/server/fr-ca/rmt-concepts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4f666d628207ad491a35e91b31743b6637c2dcd878796eee3380fbcac365d0c2
description: Understand core Resource Monitoring Tool concepts and terminology.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Concepts

Ce document explique brièvement certains des concepts Tableau Resource Monitoring Tool de base et définit une terminologie que vous rencontrerez souvent.

Nous veillons à mettre en œuvre l’une des valeurs fondamentales de notre entreprise, à savoir l’égalité, et à cette fin, nous avons modifié la terminologie afin d’être le plus inclusifs possible. Cependant, il peut arriver que vous continuiez à voir les termes dans les commandes et options de l’interface en ligne de commande, et dans d’autres instances. Pour plus d’informations, consultez [À propos de l’Aide de Tableau](https://help.tableau.com/current/tableau/fr-ca/about-tableau-help.htm).

## Agent

L’Agent Resource Monitoring Tool doit s’exécuter en tant que service d’arrière-plan sur chacun de vos serveurs Tableau. Il doit être installé sur tous les nœuds d’une installation Tableau Server que vous souhaitez surveiller.

L’Agent est un processus léger qui surveille l’activité de Tableau et les performances générales du serveur sur lequel il est installé. Il remonte cette information au Serveur Resource Monitoring Tool.

## Serveur Resource Monitoring Tool (Serveur RMT)

Le Serveur Resource Monitoring Tool héberge l’application Web avec laquelle les utilisateurs interagissent. Il effectue également une grande partie du traitement en arrière-plan pour rassembler et surveiller les données envoyées par les agents. Nous utiliserons le terme **Serveur RMT** pour désigner ce composant.

## Environnement

_Environnement_ est le terme utilisé pour désigner une installation Tableau Server à un seul nœud, ou un groupement Tableau Server. Dans l’interface Web du Serveur RMT, chaque nœud de Tableau Server est appelé un **Serveur**.

Resource Monitoring Tool peut surveiller plusieurs installations Tableau Server. Par exemple, vous pouvez avoir à la fois des serveurs Tableau de production et intermédiaires. Dans Resource Monitoring Tool, vous pouvez créer deux environnements _(Production_ et _Intermédiaire_) et surveiller ces deux groupements Tableau Server.

## État de l’environnement

L’_état de l’environnement_ indique l’état de l’environnement Tableau actuel. L’état est déterminé par le nombre et le type d’incidents ainsi que l’état des différents processus Tableau. Les sections suivantes décrivent ce que chaque état signifie dans ces termes.

#### OK

![Icône de réussite.](/tableau/current/fr-ca/server/fr-ca/Img/rmt-env-status-ok.png)

Aucun avertissement ou incident critique ne s’est produit aujourd’hui et il n’y a actuellement aucun processus défaillant.

#### Avertissement

![Icône d’avertissement.](/tableau/current/fr-ca/server/fr-ca/Img/rmt-env-status-warning.png)

L’environnement est dans un état **Avertissement** lorsque l’une des conditions suivantes s’applique :

- Au moins un incident d’avertissement s’est produit aujourd’hui.
- Un processus est **Sans licence**.
- Un processus est **Hors ligne**.

#### Critique

![Aucune icône.](/tableau/current/fr-ca/server/fr-ca/Img/rmt-env-status-critical.png)

L’environnement est dans un état **Critique** lorsque l’une des conditions suivantes s’applique :

- Au moins un incident critique s’est produit aujourd’hui.
- La passerelle principale est **Hors ligne**.
- Toutes les instances d’un processus sont **Sans licence**.
- Toutes les instances d’un processus sont **Hors ligne**.

## Serveur

_Serveur_ est le terme utilisé pour désigner chacun des nœuds de l’installation Tableau Server. Chaque machine sur laquelle vous installez l’Agent Resource Monitoring Tool est considérée comme un _serveur_.