---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 88078403132bcaaaf9318967bc618d96361101c879221de91e14d52d4be9d040
title: Tâches d’arrière-plan pour les non-extraits
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/online/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/v0.0/online/fr-fr/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 763446d699165626c687288a0d9d4148eaa46ad58a7454849a2b5eee2ca15879
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[Passer au contenu principal](#main-content)

# Tâches d’arrière-plan pour les non-extraits

La vue Tâches d’arrière-plan pour les non-extraits affiche les tâches exécutées par le serveur qui ne sont pas associées aux actualisations d’extraits Online standard. Par exemple, les travaux d’actualisation Bridge, les connexions OAuth modifiées, les notifications d’abonnement, etc. Cette vue fournit un instantané de l’activité de Tableau Cloud au cours des 30 derniers jours.

Un tableau répertorie les tâches qui ont été exécutées au cours de la période spécifiée. Cliquez sur Succès ou sur Erreur pour filtrer la table en fonction de l’état. Sélectionnez une tâche spécifique dans le tableau Nombre de tâches ayant réussi ou échoué sur ce site pour mettre à jour le graphique Quelles tâches d’arrière-plan ont été exécutées sur ce site pour la tâche sélectionnée.

Les tâches peuvent afficher un statut de succès ou d’erreur. Pour des détails sur la tâche, utilisez votre souris pour survoler l’icône de succès ou d’erreur.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icône</th><th>Description</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/online/fr-fr/Img/icon_adminview_error.png" alt="Icône d’erreur de la vue administrative."></td><td><b>Erreur</b>&nbsp;: le serveur n’a pas réussi à terminer la tâche.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/online/fr-fr/Img/icon_adminview_success.png" alt="Icône de réussite de la vue administrative."></td><td><b>Réussite</b>&nbsp;: le serveur a terminé la tâche.</td></tr></tbody></table>

Les détails que vous pouvez voir sur la tâche sont son ID, son état, sa priorité, quand elle a été créée, commencée et terminée. Vous pouvez également voir sa durée d’exécution : la durée d’exécution totale du travail d’arrière-plan, qui inclut la durée d’exécution du travail plus le traitement général du travail, notamment l’initialisation et le nettoyage. Vous pouvez également voir sur quel backgrounder le travail s’exécute.