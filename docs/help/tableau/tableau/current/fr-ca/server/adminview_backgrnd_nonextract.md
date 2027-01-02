---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76bb6f83cdfeda06899db87191cdeb0211b74f9e9d4ec5fd6afea22950dc8e88
title: Tâches en arrière-plan hors extraits
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/current/server/fr-ca/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12b477f8d3b73e38a251152e78384db24a118bbe1bfb68b4ece9b81c7d6cc4dc
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[Passer au contenu principal](#main-content)

# Tâches en arrière-plan hors extraits

La vue Tâches en arrière-plan hors extraits affiche les tâches exécutées par le serveur qui ne sont pas associées aux actualisations d’extraits . Par exemple, les , les connexions OAuth modifiées, les notifications d’abonnement, etc.

![Un graphique de série chronologique affiche le décompte des tâches en arrière-plan terminées et interrompues au cours des dernières 24 heures, tandis qu’une table complète décrit en détail chaque tâche et sa fréquence d’exécution.](/tableau/current/fr-ca/server/fr-ca/Img/adminview_nonextract.png)

Un tableau répertorie les tâches qui ont été exécutées au cours de la période spécifiée. Cliquez sur Succès ou sur Erreur pour filtrer la table en fonction de l’état. Sélectionnez une tâche spécifique dans le tableau Nombre de tâches ayant réussi ou échoué sur ce site pour mettre à jour le graphique Quelles tâches en arrière-plan ont été exécutées sur ce site pour la tâche sélectionnée.

Les tâches peuvent afficher un statut de succès ou d’erreur. Pour des détails sur la tâche, utilisez votre souris pour survoler l’icône de succès ou d’erreur.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icône</th><th>Description</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server/fr-ca/Img/icon_adminview_error.png" alt="Icône d’erreur de la vue administrative."></td><td><b>Erreur&nbsp;:</b> le serveur n’a pas réussi à terminer la tâche.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server/fr-ca/Img/icon_adminview_success.png" alt="Icône de réussite de la vue administrative."></td><td><b>Réussite&nbsp;:</b> le serveur a terminé la tâche.</td></tr></tbody></table>

Les détails que vous pouvez voir sur la tâche sont son ID, son état, sa priorité, quand elle a été créée, commencée et terminée. Vous pouvez également voir sa durée d’exécution : la durée d’exécution totale du travail d’arrière-plan, qui inclut la durée d’exécution du travail plus le traitement général du travail, notamment l’initialisation et le nettoyage. Vous pouvez également voir sur quel gestionnaire de processus en arrière-plan le travail s’exécute.

## Autres articles de cette section