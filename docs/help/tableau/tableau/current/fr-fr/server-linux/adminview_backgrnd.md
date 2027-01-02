---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 83d8191f4f50e4a445ebb7b8043d2fef8ded5d50fe24de2f39484e4731a4cb63
title: Tâches d’arrière-plan pour les extraits
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/adminview_backgrnd.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 880d7eceaf2bf7c34a63d0ebe365d9a9169e70ef229a2deab5f13b46f49eadb1
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[Passer au contenu principal](#main-content)

# Tâches d’arrière-plan pour les extraits

La vue Tâches d’arrière-plan pour les extraits affiche les tâches spécifiques aux extraits exécutées sur le serveur.

![Le graphique de séries chronologiques affiche le nombre d’extraits exécutés sur le serveur au cours des sept derniers jours, tandis que le graphique à barres illustre le nombre quotidien d’extraits ayant réussi ou échoué.](/tableau/current/fr-fr/server-linux/fr-fr/Img/adminview_extract.png)

## Comprendre cette vue

Pour mieux comprendre cette vue administrative préétablie, notez les points suivants :

- Le tableau « What Extracts Ran on this Server » (Extraits qui ont été exécutés sur ce serveur) répertorie les extraits qui ont été exécutés au cours de la période spécifiée dans Chronologie.
- Cliquez sur Succès ou sur Erreur pour filtrer la table en fonction de l’état.
- Vous pouvez également cliquer sur une tâche spécifique pour mettre à jour le graphique « How Much Time did Extracts Take » (Combien de temps ont duré les extraits) pour la tâche sélectionnée.
- Le tableau « How Many Extracts Succeeded or Failed » (Nombre d’extraits ayant réussi ou échoué) met à jour le statut (succès ou échec) de la tâche, mais le nombre d’extraits ayant réussi ou échoué ne change pas.

### État

Les tâches peuvent afficher un statut de succès ou d’erreur.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icône</th><th>Description</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/fr-fr/Img/icon_adminview_error.png" alt="Icône d’erreur de la vue administrative."></td><td><b>Erreur</b>&nbsp;: le serveur n’a pas réussi à terminer la tâche.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/fr-fr/Img/icon_adminview_success.png" alt="Icône de réussite de la vue administrative."></td><td><b>Réussite</b>&nbsp;: le serveur a terminé la tâche.</td></tr></tbody></table>

### Consulter les détails d’une tâche

Pour des détails sur la tâche, utilisez votre souris pour survoler l’icône de succès ou d’erreur.

![Informations sur l’état de l’extrait de données.](/tableau/current/fr-fr/server-linux/fr-fr/Img/adminview_extract_details.png)