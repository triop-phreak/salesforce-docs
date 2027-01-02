---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b92580f0c9fe5a958bbd147ab3d876d7919ff7374c46d81ca730f44e16ed3c74
title: Installer Tableau Server sur un cluster à deux nœuds
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/config_2node.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/config_2node.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14b6306280b42295cee2766d4de15529cf26609757f04d97d7635c56b1b4ecc0
description: Install Tableau Server on a two-node cluster to spread work across machines for performance.
---
[Passer au contenu principal](#main-content)

# Installer Tableau Server sur un cluster à deux nœuds

Lorsque vous installez Tableau Server sur un cluster à deux nœuds, vous pouvez installer des processus serveur sur un nœud ou les deux. Un cluster à deux nœuds peut améliorer les performances de Tableau Server parce que le travail est réparti entre plusieurs ordinateurs.

Notez ce qui suit à propos des clusters à deux nœuds :

- Un cluster à deux nœuds n’assure pas le basculement ni la prise en charge de la disponibilité élevée.
- Vous ne pouvez pas installer plus d’une instance du référentiel dans un cluster à deux nœuds, et le référentiel doit se trouver sur le nœud initial.

Si vous avez besoin des fonctions de basculement ou de disponibilité élevée, ou que vous souhaitez une seconde instance du référentiel, vous devez installer Tableau Server sur un cluster comportant au moins trois ordinateurs. Dans un cluster qui inclut au moins trois nœuds, vous pouvez configurer deux instances du référentiel, ce qui vous fournit une fonction de basculement de cluster.