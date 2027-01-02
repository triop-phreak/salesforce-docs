---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ab7364942becbca5c909b1c0067d1c28c68a2d35af6023a77cfd992423000ad
title: Tâches en arrière-plan pour les extraits
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/adminview_backgrnd.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c42ddf7a4ac093a6021e096f666d3addcc4e20258bfb9cf0796af0308caf0e3
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[Passer au contenu principal](#main-content)

# Tâches en arrière-plan pour les extraits

La vue Tâches en arrière-plan pour les extraits affiche les tâches spécifiques aux extraits exécutées sur le serveur.

![Le graphique de série chronologique affiche le nombre d’extraits exécutés sur le serveur au cours des sept derniers jours, tandis que le graphique à barres illustre le nombre quotidien d’extraits réussis et échoués.](/tableau/next/fr-ca/server/fr-ca/Img/adminview_extract.png)

## Comprendre cette vue

Pour mieux comprendre cette vue administrative préétablie, notez les points suivants :

- Le tableau « What Extracts Ran on this Server » (Extraits qui ont été exécutés sur ce serveur) répertorie les extraits qui ont été exécutés au cours de la période spécifiée dans Chronologie.
- Cliquez sur Succès ou sur Erreur pour filtrer la table en fonction de l’état.
- Vous pouvez également cliquer sur une tâche spécifique pour mettre à jour le graphique « How Much Time did Extracts Take » (Combien de temps ont duré les extraits) pour la tâche sélectionnée.
- Le tableau « How Many Extracts Succeeded or Failed » (Nombre d’extraits ayant réussi ou échoué) met à jour le statut (succès ou échec) de la tâche, mais le nombre d’extraits ayant réussi ou échoué ne change pas.

### État

Les tâches peuvent afficher un statut de succès ou d’erreur.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icône</th><th>Description</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/server/fr-ca/Img/icon_adminview_error.png" alt="Icône d’erreur de la vue administrative."></td><td><b>Erreur&nbsp;:</b> le serveur n’a pas réussi à terminer la tâche.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/server/fr-ca/Img/icon_adminview_success.png" alt="Icône de réussite de la vue administrative."></td><td><b>Réussite&nbsp;:</b> le serveur a terminé la tâche.</td></tr></tbody></table>

### Consulter les détails d’une tâche

Pour des détails sur la tâche, utilisez votre souris pour survoler l’icône de succès ou d’erreur.

![Informations sur l’état de l’extrait de données.](/tableau/next/fr-ca/server/fr-ca/Img/adminview_extract_details.png)