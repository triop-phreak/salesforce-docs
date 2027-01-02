---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27439c820b3aca347b404faae604593e8f1d654241b503b5e1fbea128af5ba03
title: Tâches d’arrière-plan pour les non-extraits
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b769fdbe10f931e6cd1c66574cc3f0710ee77a386049fc1d5c82e8a542e80567
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[Passer au contenu principal](#main-content)

# Tâches d’arrière-plan pour les non-extraits

La vue Tâches d’arrière-plan pour les non-extraits affiche les tâches exécutées par le serveur qui ne sont pas associées aux actualisations d’extraits . Par exemple, les , les connexions OAuth modifiées, les notifications d’abonnement, etc.

![Un graphique de séries chronologiques affiche le décompte des tâches d’arrière-plan achevées et abandonnées au cours des dernières 24 heures, tandis qu’une table complète détaille chaque tâche et sa fréquence d’exécution.](/tableau/current/fr-fr/server-linux/fr-fr/Img/adminview_nonextract.png)

Un tableau répertorie les tâches qui ont été exécutées au cours de la période spécifiée. Cliquez sur Succès ou sur Erreur pour filtrer la table en fonction de l’état. Sélectionnez une tâche spécifique dans le tableau Nombre de tâches ayant réussi ou échoué sur ce site pour mettre à jour le graphique Quelles tâches d’arrière-plan ont été exécutées sur ce site pour la tâche sélectionnée.

Les tâches peuvent afficher un statut de succès ou d’erreur. Pour des détails sur la tâche, utilisez votre souris pour survoler l’icône de succès ou d’erreur.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icône</th><th>Description</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/fr-fr/Img/icon_adminview_error.png" alt="Icône d’erreur de la vue administrative."></td><td><b>Erreur</b>&nbsp;: le serveur n’a pas réussi à terminer la tâche.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/fr-fr/Img/icon_adminview_success.png" alt="Icône de réussite de la vue administrative."></td><td><b>Réussite</b>&nbsp;: le serveur a terminé la tâche.</td></tr></tbody></table>

Les détails que vous pouvez voir sur la tâche sont son ID, son état, sa priorité, quand elle a été créée, commencée et terminée. Vous pouvez également voir sa durée d’exécution : la durée d’exécution totale du travail d’arrière-plan, qui inclut la durée d’exécution du travail plus le traitement général du travail, notamment l’initialisation et le nettoyage. Vous pouvez également voir sur quel backgrounder le travail s’exécute.

## Autres articles de cette section