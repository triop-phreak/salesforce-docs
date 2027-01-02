---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 608272bda22be8eb39e5ca0fba93fbd304e5928d4a1ea74434a3d5e3becdfa85
title: Tâches en arrière-plan pour les extraits
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/adminview_backgrnd.md
canonical_url: https://help.tableau.com/current/online/fr-ca/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e4d28b74e0135ba8a7121a3c3b119dae365548aff286ba60cd8c95f3198f717
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[Passer au contenu principal](#main-content)

# Tâches en arrière-plan pour les extraits

La vue Tâches en arrière-plan pour les extraits affiche les tâches spécifiques aux extraits exécutées sur le serveur. Cette vue fournit un instantané de l’activité de Tableau Cloud au cours des 30 derniers jours.

![Le graphique de série chronologique affiche le nombre d’extraits exécutés sur le serveur au cours des sept derniers jours, tandis que le graphique à barres illustre le nombre quotidien d’extraits réussis et échoués.](/tableau/current/fr-ca/online/fr-ca/Img/adminview_extract.png)

## Comprendre cette vue

Pour mieux comprendre cette vue administrative préétablie, notez les points suivants :

- Le tableau « What Extracts Ran on this Server » (Extraits qui ont été exécutés sur ce serveur) répertorie les extraits qui ont été exécutés au cours de la période spécifiée dans Chronologie.
- Cliquez sur Succès ou sur Erreur pour filtrer la table en fonction de l’état.
- Vous pouvez également cliquer sur une tâche spécifique pour mettre à jour le graphique « How Much Time did Extracts Take » (Combien de temps ont duré les extraits) pour la tâche sélectionnée.
- Le tableau « How Many Extracts Succeeded or Failed » (Nombre d’extraits ayant réussi ou échoué) met à jour le statut (succès ou échec) de la tâche, mais le nombre d’extraits ayant réussi ou échoué ne change pas.

### État

Les tâches peuvent afficher un statut de succès ou d’erreur.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icône</th><th>Description</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/fr-ca/Img/icon_adminview_error.png" alt="Icône d’erreur de la vue administrative."></td><td><b>Erreur&nbsp;:</b> le serveur n’a pas réussi à terminer la tâche.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/fr-ca/Img/icon_adminview_success.png" alt="Icône de réussite de la vue administrative."></td><td><b>Réussite&nbsp;:</b> le serveur a terminé la tâche.</td></tr></tbody></table>

### Consulter les détails d’une tâche

Pour des détails sur la tâche, utilisez votre souris pour survoler l’icône de succès ou d’erreur.

![Informations sur l’état de l’extrait de données.](/tableau/current/fr-ca/online/fr-ca/Img/adminview_extract_details.png)

#### Erreurs dans les détails d’une tâche

Si une tâche d’actualisation atteint la limite de délai d’expiration, vous pouvez voir l’une des erreurs suivantes dans les détails de la tâche :

- _La limite de ressource de délai de requête (7 200 secondes) a été dépassée._
- _com.tableau.nativeapi.dll.TableauCancelException : Opération annulée._
- _La limite de ressource de délai de requête (8100 secondes) a été dépassée._

Pour plus d’informations sur la limite de délai d’expiration pour les tâches d’actualisation et des suggestions de résolution de ces erreurs, consultez [Limite de délai d’expiration pour les actualisations d’extraits](https://help.tableau.com/current/online/fr-ca/schedule_add.htm#timeout).