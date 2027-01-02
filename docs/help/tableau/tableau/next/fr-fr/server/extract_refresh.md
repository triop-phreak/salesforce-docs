---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b0fb92174daa1d8a31dc97fe27f2cc9de25a3c9ed3d9df4a5170dd273274e4e
title: Automatiser les tâches d’actualisation
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/extract_refresh.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5cf678681bade40210c0b189723446dc6117900f782b73a3fafe330fc1364be
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Automatiser les tâches d’actualisation

Vous pouvez associer des tâches d’actualisation d’extraits avec des tâches de programmations dans Tableau Server afin d’automatiser l’actualisation des extraits. Vous pouvez également automatiser des actualisations d’extraits à l’aide de tabcmd, un utilitaire de ligne de commande fourni avec Tableau Server. En particulier, vous pouvez utiliser la commande `refreshextracts` en association avec d’autres commandes dans votre propre script. Par exemple :

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**Remarque :** lorsqu’une actualisation d’extrait est exécutée sur des extraits créés dans Tableau 10.4 et versions antérieures (à savoir un extrait .tde), l’extrait est automatiquement mis à niveau à un extrait .hyper. Si la mise à niveau à un extrait .hyper présente de nombreux avantages, les utilisateurs ne pourront toutefois pas ouvrir l’extrait avec les versions antérieures de Tableau Desktop. Pour plus d’informations, consultez [Mise à niveau d’extraits vers le format .hyper](https://help.tableau.com/v0.0/server/fr-fr/extracting_upgrade.htm). 

## Remarques

- La sous-plage est automatiquement convertie en UTC. Dans les environnements utilisant des fuseaux horaires autres que l’heure UTC, configurez la sous-plage en fonction de l’heure UTC.

Pour plus d’informations sur le téléchargement de l’utilitaire tabcmd, consultez [tabcmd](https://help.tableau.com/v0.0/server/fr-fr/tabcmd.htm).