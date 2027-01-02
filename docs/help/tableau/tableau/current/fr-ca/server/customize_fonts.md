---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d31db14bbd9e736e9a44efe127ebbaf474e078152da3d0a3923e481913661f7
title: Utiliser des polices personnalisées dans Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/customize_fonts.md
canonical_url: https://help.tableau.com/current/server/fr-ca/customize_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ccc6659ad35392d2005ace8034af968990b44c9eea64427e0746343f2f2326a7
description: Use custom fonts by installing them on the machine that is running Tableau Server and on any clients that connect to Tableau Server.
---
[Passer au contenu principal](#main-content)

# Utiliser des polices personnalisées dans Tableau Server

Vous pouvez utiliser des polices personnalisées avec Tableau Server. Lorsque vous procédez ainsi, la manière la plus sûre pour que les utilisateurs bénéficient de l’expérience prévue est de garder à l’esprit les points suivants :

\-- Les polices doivent être installées sur l’ordinateur sur lequel Tableau Server s’exécute. Sur les serveurs Windows, installez les polices pour tous les utilisateurs (sélectionnez Installer pour tous les utilisateurs). Après avoir installé les polices, redémarrez Tableau Server de manière à utiliser les nouvelles polices.
- Les polices doivent être installées sur tout ordinateur client qui se connectera à Tableau Server. Vous devez installer les polices localement pour que le navigateur puisse les afficher correctement.
- Il est recommandé d’utiliser les polices "web safe" qui sont installées par défaut sur tous les principaux navigateurs. Il est ainsi plus probable que les polices s’afficheront correctement sur les ordinateurs clients.
- Différents navigateurs offrent un rendu différent des mêmes polices. De ce fait, lorsqu’une police personnalisée est installée sur un navigateur client, elle peut avoir un aspect différent lorsqu’elle est affichée dans d’autres navigateurs. Ce phénomène est particulièrement visible avec les commentaires ou les titres où un espacement spécifique est utilisé pour un effet intentionnel.

**Remarque :** pour plus d’informations sur l’installation de polices dans Windows, consultez la [Base de connaissances de Microsoft](https://support.microsoft.com/fr-ca/kb/314960).