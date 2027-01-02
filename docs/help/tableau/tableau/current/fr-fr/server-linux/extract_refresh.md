---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1bde4b781002112eea1bcaa2137780f4b9936836cb1244461abe58f53d22955c
title: Automatiser les tâches d’actualisation
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/extract_refresh.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c2d944bc5a1b1bf3a7cb6e227813c30808bc4622d02b475779e855cfab8c1ca
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Automatiser les tâches d’actualisation

Vous pouvez associer des tâches d’actualisation d’extraits avec des tâches de programmations dans Tableau Server afin d’automatiser l’actualisation des extraits. Vous pouvez également automatiser des actualisations d’extraits à l’aide de tabcmd, un utilitaire de ligne de commande fourni avec Tableau Server. En particulier, vous pouvez utiliser la commande `refreshextracts` en association avec d’autres commandes dans votre propre script. Par exemple :

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**Remarque :** lorsqu’une actualisation d’extrait est exécutée sur des extraits créés dans Tableau 10.4 et versions antérieures (à savoir un extrait .tde), l’extrait est automatiquement mis à niveau à un extrait .hyper. Si la mise à niveau à un extrait .hyper présente de nombreux avantages, les utilisateurs ne pourront toutefois pas ouvrir l’extrait avec les versions antérieures de Tableau Desktop. Pour plus d’informations, consultez [Mise à niveau d’extraits vers le format .hyper](https://help.tableau.com/current/server-linux/fr-fr/extracting_upgrade.htm). 

## Remarques

- La sous-plage est automatiquement convertie en UTC. Dans les environnements utilisant des fuseaux horaires autres que l’heure UTC, configurez la sous-plage en fonction de l’heure UTC.

Pour plus d’informations sur le téléchargement de l’utilitaire tabcmd, consultez [tabcmd](https://help.tableau.com/current/server-linux/fr-fr/tabcmd.htm).