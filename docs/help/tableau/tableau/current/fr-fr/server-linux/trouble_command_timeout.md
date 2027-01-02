---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: edd2b865331e97d1c363ad97379ff75fa7a2b3803ee7612c77f1c8c3a36028ae
title: Délai d’expiration des commandes Tableau Services Manager (TSM)
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/trouble_command_timeout.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/trouble_command_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0ea0385998bdfa85398151a5886cacc5be140cb448688c6f1af2f8ea08b097a
description: Understand TSM command timeouts caused by repository failover.
---
[Passer au contenu principal](#main-content)

# Délai d’expiration des commandes Tableau Services Manager (TSM)

Lorsque Tableau Server est configuré avec deux instances du référentiel et qu’un basculement vers le référentiel de sauvegarde a lieu, TSM tente de redémarrer le référentiel d’origine afin qu’il soit disponible en tant que sauvegarde. Si cette opération ne peut pas être effectuée pour une raison quelconque, les commandes TSM suivantes peuvent échouer suite à l’expiration du délai dans l’attente de la récupération du référentiel d’origine.

Les commandes concernées incluent :

- tsm maintenance restore
- tsm maintenance reindex-search
- tsm reset
- tsm security regenerate-internal-tokens
- tsm sites export
- tsm sites import

Si l’une de ces commandes échoue, et que la récupération d’un référentiel ne fonctionne pas, supprimez le référentiel de la topologie du serveur, appliquez les modifications en attente, puis ajoutez-le à nouveau.