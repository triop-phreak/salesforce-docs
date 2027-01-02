---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 862fbf5f0384026e9faf0c737d26a025a86e5a7e45aade6b47559eda8762a4e1
title: Installer Tableau Server sur un groupement à deux nœuds
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/config_2node.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/config_2node.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 033d4f010046d7577ef1d8bafb84419e0f5fba1f31be89eace8565985cd908dd
description: Install Tableau Server on a two-node cluster to spread work across machines for performance.
---
[Passer au contenu principal](#main-content)

# Installer Tableau Server sur un groupement à deux nœuds

Lorsque vous installez Tableau Server sur un groupement à deux nœuds, vous pouvez installer des processus du serveur sur un nœud ou les deux. Un groupement à deux nœuds peut améliorer les performances de Tableau Server parce que le travail est réparti entre plusieurs ordinateurs.

Notez ce qui suit à propos des groupements à deux nœuds :

- Un groupement à deux nœuds n’assure pas le basculement ni la prise en charge de la haute disponibilité.
- Vous ne pouvez pas installer plus d’une instance du référentiel dans un groupement à deux nœuds, et le référentiel doit se trouver sur le nœud initial.

Si vous avez besoin des fonctions de basculement ou de haute disponibilité, ou que vous souhaitez une seconde instance du référentiel, vous devez installer Tableau Server sur un groupement comportant au moins trois ordinateurs personnels. Dans un groupement qui inclut au moins trois nœuds, vous pouvez configurer deux instances du référentiel, ce qui vous fournit une fonction de basculement de groupement.