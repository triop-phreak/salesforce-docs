---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 440729e3b630465c83600bb607498865aa77c8635f3319972e173ec65c73b5f5
title: Tâches en arrière-plan hors extraits
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e8914475b5bfb4df6ef05fdf0cd3f0f629b2cc6e14a9186c3eb3d3761146db1e
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[Passer au contenu principal](#main-content)

# Tâches en arrière-plan hors extraits

La vue Tâches en arrière-plan hors extraits affiche les tâches exécutées par le serveur qui ne sont pas associées aux actualisations d’extraits . Par exemple, les , les connexions OAuth modifiées, les notifications d’abonnement, etc.

![Un graphique de série chronologique affiche le décompte des tâches en arrière-plan terminées et interrompues au cours des dernières 24 heures, tandis qu’une table complète décrit en détail chaque tâche et sa fréquence d’exécution.](/tableau/current/fr-ca/server-linux/fr-ca/Img/adminview_nonextract.png)

Un tableau répertorie les tâches qui ont été exécutées au cours de la période spécifiée. Cliquez sur Succès ou sur Erreur pour filtrer la table en fonction de l’état. Sélectionnez une tâche spécifique dans le tableau Nombre de tâches ayant réussi ou échoué sur ce site pour mettre à jour le graphique Quelles tâches en arrière-plan ont été exécutées sur ce site pour la tâche sélectionnée.

Les tâches peuvent afficher un statut de succès ou d’erreur. Pour des détails sur la tâche, utilisez votre souris pour survoler l’icône de succès ou d’erreur.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icône</th><th>Description</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/icon_adminview_error.png" alt="Icône d’erreur de la vue administrative."></td><td><b>Erreur&nbsp;:</b> le serveur n’a pas réussi à terminer la tâche.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/icon_adminview_success.png" alt="Icône de réussite de la vue administrative."></td><td><b>Réussite&nbsp;:</b> le serveur a terminé la tâche.</td></tr></tbody></table>

Les détails que vous pouvez voir sur la tâche sont son ID, son état, sa priorité, quand elle a été créée, commencée et terminée. Vous pouvez également voir sa durée d’exécution : la durée d’exécution totale du travail d’arrière-plan, qui inclut la durée d’exécution du travail plus le traitement général du travail, notamment l’initialisation et le nettoyage. Vous pouvez également voir sur quel gestionnaire de processus en arrière-plan le travail s’exécute.

## Autres articles de cette section