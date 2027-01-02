---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 56f8cdb6dd6ed1b56c73dd3100138fd09bec683ff30a69d3c6bcb69f26b285cc
title: Tâches d’arrière-plan pour les extraits
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/adminview_backgrnd.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c4bfa597533178db9c351426ddf1f50e80361b8bdf32574a8008e1aed2dbcd6e
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[Passer au contenu principal](#main-content)

# Tâches d’arrière-plan pour les extraits

La vue Tâches d’arrière-plan pour les extraits affiche les tâches spécifiques aux extraits exécutées sur le serveur.

![Le graphique de séries chronologiques affiche le nombre d’extraits exécutés sur le serveur au cours des sept derniers jours, tandis que le graphique à barres illustre le nombre quotidien d’extraits ayant réussi ou échoué.](/tableau/next/fr-fr/server/fr-fr/Img/adminview_extract.png)

## Comprendre cette vue

Pour mieux comprendre cette vue administrative préétablie, notez les points suivants :

- Le tableau « What Extracts Ran on this Server » (Extraits qui ont été exécutés sur ce serveur) répertorie les extraits qui ont été exécutés au cours de la période spécifiée dans Chronologie.
- Cliquez sur Succès ou sur Erreur pour filtrer la table en fonction de l’état.
- Vous pouvez également cliquer sur une tâche spécifique pour mettre à jour le graphique « How Much Time did Extracts Take » (Combien de temps ont duré les extraits) pour la tâche sélectionnée.
- Le tableau « How Many Extracts Succeeded or Failed » (Nombre d’extraits ayant réussi ou échoué) met à jour le statut (succès ou échec) de la tâche, mais le nombre d’extraits ayant réussi ou échoué ne change pas.

### État

Les tâches peuvent afficher un statut de succès ou d’erreur.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icône</th><th>Description</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/server/fr-fr/Img/icon_adminview_error.png" alt="Icône d’erreur de la vue administrative."></td><td><b>Erreur</b>&nbsp;: le serveur n’a pas réussi à terminer la tâche.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/server/fr-fr/Img/icon_adminview_success.png" alt="Icône de réussite de la vue administrative."></td><td><b>Réussite</b>&nbsp;: le serveur a terminé la tâche.</td></tr></tbody></table>

### Consulter les détails d’une tâche

Pour des détails sur la tâche, utilisez votre souris pour survoler l’icône de succès ou d’erreur.

![Informations sur l’état de l’extrait de données.](/tableau/next/fr-fr/server/fr-fr/Img/adminview_extract_details.png)