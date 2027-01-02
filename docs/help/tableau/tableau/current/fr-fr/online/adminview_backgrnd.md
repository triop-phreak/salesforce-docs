---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b8eb7ca17e305ec400305b6d02f8c6ed69cd7e7a3279e60c1f0f239ad113f02
title: Tâches d’arrière-plan pour les extraits
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/adminview_backgrnd.md
canonical_url: https://help.tableau.com/current/online/fr-fr/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d1b864162c1e3b0920a9492df2d773118324fef4add1a201ce5122270c44dabe
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[Passer au contenu principal](#main-content)

# Tâches d’arrière-plan pour les extraits

La vue Tâches d’arrière-plan pour les extraits affiche les tâches spécifiques aux extraits exécutées sur le serveur. Cette vue fournit un instantané de l’activité de Tableau Cloud au cours des 30 derniers jours.

![Le graphique de séries chronologiques affiche le nombre d’extraits exécutés sur le serveur au cours des sept derniers jours, tandis que le graphique à barres illustre le nombre quotidien d’extraits ayant réussi ou échoué.](/tableau/current/fr-fr/online/fr-fr/Img/adminview_extract.png)

## Comprendre cette vue

Pour mieux comprendre cette vue administrative préétablie, notez les points suivants :

- Le tableau « What Extracts Ran on this Server » (Extraits qui ont été exécutés sur ce serveur) répertorie les extraits qui ont été exécutés au cours de la période spécifiée dans Chronologie.
- Cliquez sur Succès ou sur Erreur pour filtrer la table en fonction de l’état.
- Vous pouvez également cliquer sur une tâche spécifique pour mettre à jour le graphique « How Much Time did Extracts Take » (Combien de temps ont duré les extraits) pour la tâche sélectionnée.
- Le tableau « How Many Extracts Succeeded or Failed » (Nombre d’extraits ayant réussi ou échoué) met à jour le statut (succès ou échec) de la tâche, mais le nombre d’extraits ayant réussi ou échoué ne change pas.

### État

Les tâches peuvent afficher un statut de succès ou d’erreur.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icône</th><th>Description</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/fr-fr/Img/icon_adminview_error.png" alt="Icône d’erreur de la vue administrative."></td><td><b>Erreur</b>&nbsp;: le serveur n’a pas réussi à terminer la tâche.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/fr-fr/Img/icon_adminview_success.png" alt="Icône de réussite de la vue administrative."></td><td><b>Réussite</b>&nbsp;: le serveur a terminé la tâche.</td></tr></tbody></table>

### Consulter les détails d’une tâche

Pour des détails sur la tâche, utilisez votre souris pour survoler l’icône de succès ou d’erreur.

![Informations sur l’état de l’extrait de données.](/tableau/current/fr-fr/online/fr-fr/Img/adminview_extract_details.png)

#### Erreurs dans les détails d’une tâche

Si une tâche d’actualisation atteint la limite de délai d’expiration, vous pouvez voir l’une des erreurs suivantes dans les détails de la tâche :

- _La limite de ressource de délai de requête (7200 secondes) a été dépassée._
- _com.tableau.nativeapi.dll.TableauCancelException: Operation cancelled._
- _La limite de délai d’expiration de requête (8100 secondes) a été dépassée._

Pour plus d’informations sur la limite de délai d’expiration pour les tâches d’actualisation et des suggestions de résolution de ces erreurs, consultez [Limite de délai d’expiration pour les actualisations d’extraits](https://help.tableau.com/current/online/fr-fr/schedule_add.htm#timeout).