---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f25060b5feba4776b80108bffcc48c16d11463a4295cd936a52e2471caa00fe
title: Utiliser des polices personnalisées dans Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/customize_fonts.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/customize_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4e9bb15447b84b50a3921c5a0cfc54c67c991f3c1ea4ffc58a1b5598d2324f4
description: Use custom fonts by installing them on the machine that is running Tableau Server and on any clients that connect to Tableau Server.
---
[Passer au contenu principal](#main-content)

# Utiliser des polices personnalisées dans Tableau Server

Vous pouvez utiliser des polices personnalisées avec Tableau Server. Lorsque vous procédez ainsi, la manière la plus sûre pour que les utilisateurs bénéficient de l’expérience prévue est de garder à l’esprit les points suivants :

\-- Les polices doivent être installées sur l’ordinateur sur lequel Tableau Server s’exécute. Après avoir installé les polices, redémarrez Tableau Server de manière à utiliser les nouvelles polices.
- Les polices doivent être installées sur tout ordinateur client qui se connectera à Tableau Server. Vous devez installer les polices localement pour que le navigateur puisse les afficher correctement.
- Il est recommandé d’utiliser les polices "web safe" qui sont installées par défaut sur tous les principaux navigateurs. Il est ainsi plus probable que les polices s’afficheront correctement sur les ordinateurs clients.
- Différents navigateurs offrent un rendu différent des mêmes polices. De ce fait, lorsqu’une police personnalisée est installée sur un navigateur client, elle peut avoir un aspect différent lorsqu’elle est affichée dans d’autres navigateurs. Ce phénomène est particulièrement visible avec les commentaires ou les titres où un espacement spécifique est utilisé pour un effet intentionnel.

**Remarque :** pour plus d’informations sur l’installation de polices sur Linux, consultez la documentation et le support de votre distribution Linux.