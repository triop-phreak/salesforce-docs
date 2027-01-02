---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61db75aeffee1f444c6e99624afa0be1507f6c79b508627f0a14ab9e08f6ae47
title: Extraits Bridge
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/adminview_bridge_extract.md
canonical_url: https://help.tableau.com/current/online/fr-fr/adminview_bridge_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33bcd9e81131c0c7a5e02e74011ff1f0f296247ddc259ec7975b32fa332d2b04
description: Use the Bridge Extracts view to monitor 30 days of extract refresh activity by Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Extraits Bridge

La vue administrative Extraits Bridge capture les 30 derniers jours d’activité d’actualisation par Tableau Bridge.

![Un graphique en courbes affiche les actualisations d’extrait au fil du temps, accompagné d’un deuxième graphique illustrant le nombre d’échecs d’extraits par raison.](/tableau/current/fr-fr/online/fr-fr/Img/adminview_bridge_extracts.png)

Cette vue administrative prédéfinie peut vous aider à répondre aux questions suivantes que vous-même, en tant qu’administrateur de site, pouvez vous poser sur les actualisations effectuées par un ou tous les clients Bridge enregistrés sur le site :

- **Taux d’erreur :** Quelle est la fréquence de réussite et d’échec des actualisations ? Si des actualisations échouent, comment l’expliquer ?
- **Demandes envoyées :** Quel est le nombre d’actualisations programmées ?
- **Durée écoulée :** Combien de temps demandent les actualisations ?
- **Saturation :** À quel point chaque client est-il occupé ?

Vous pouvez filtrer la vue par nom de client, date de création de la source de données d’extrait, nom de la source de données d’extrait et durée de l’actualisation.

### Remarques sur cette vue

- Si vous ne voyez aucune donnée dans la vue administrative, vérifiez qu’un client Bridge est associé à votre site. Vous pouvez sinon modifier la valeur du filtre « Extrait créé » dans le coin supérieur droit de la vue.
- Si vous ne voyez pas les données basées sur la durée que vous attendez dans la vue, désactivez le filtre « Durée moyenne d’actualisation (secondes) » en cliquant sur l’icône Afficher toutes les valeurs (![Une icône de filtre avec un X rouge.](/tableau/current/fr-fr/online/fr-fr/Img/adminview_show_all_values.png)).
- Dans le tableau « Échecs courants des actualisations d’extraits », survolez chaque barre pour afficher l’erreur et les détails d’erreur. Si plusieurs sources de données sont associées à l’erreur, un astérisque (\*) s’affiche à la place.
- Dans certains cas, les données de la vue _Tâches Bridge pour les extraits_ manquent ou sont incomplètes. Cela s’explique par le fait que la vue ne contient pas certains travaux, par exemple les travaux qui ont été annulés ou qui ont échoué. Utilisez _Tâches d’arrière-plan pour les extraits_ pour afficher des tâches spécifiques aux extraits.