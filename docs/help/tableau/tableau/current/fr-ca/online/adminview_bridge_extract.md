---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7230d8c246a711172f9165b8a6e6f851180638df5e9a1118043d1d7966f5e677
title: Extraits Bridge
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/adminview_bridge_extract.md
canonical_url: https://help.tableau.com/current/online/fr-ca/adminview_bridge_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd6992cf22a0f354fc15764cdbe8ba3202a98ad71068bfeb21706f50651c6d05
description: Use the Bridge Extracts view to monitor 30 days of extract refresh activity by Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Extraits Bridge

La vue administrative Extraits Bridge capture les 30 derniers jours d’activité d’actualisation par Tableau Bridge.

![Un graphique en courbes affiche les actualisations d’extraits au fil du temps, accompagné d’un deuxième graphique illustrant le nombre d’échecs d’extraits selon la raison.](/tableau/current/fr-ca/online/fr-ca/Img/adminview_bridge_extracts.png)

Cette vue administrative prédéfinie peut vous aider à répondre aux questions suivantes que vous-même, en tant qu’administrateur de site, pouvez vous poser sur les actualisations effectuées par un ou tous les clients Bridge enregistrés sur le site :

- **Taux d’erreur :** Quelle est la fréquence de réussite et d’échec des actualisations? Si des actualisations échouent, comment l’expliquer?
- **Demandes envoyées :** Quel est le nombre d’actualisations programmées?
- **Durée écoulée :** Combien de temps demandent les actualisations?
- **Saturation :** À quel point chaque client est-il occupé?

Vous pouvez filtrer la vue par nom de client, date de création de la source de données d’extrait, nom de la source de données d’extrait et durée de l’actualisation.

### Remarques sur cette vue

- Si vous ne voyez aucune donnée dans la vue administrative, vérifiez qu’un client Bridge est associé à votre site. Vous pouvez sinon modifier la valeur du filtre « Extrait créé » dans le coin supérieur droit de la vue.
- Si vous ne voyez pas les données basées sur la durée que vous attendez dans la vue, désactivez le filtre « Durée moy. de l’actualisation (secondes) » en cliquant sur l’icône Afficher toutes les valeurs (![Une icône de filtre avec un repère X rouge.](/tableau/current/fr-ca/online/fr-ca/Img/adminview_show_all_values.png)).
- Dans le tableau « Échecs courants des actualisations d’extraits », survolez chaque barre pour afficher l’erreur et les détails d’erreur. Si plusieurs sources de données sont associées à l’erreur, un astérisque (\*) s’affiche à la place.
- Dans certains cas, les données de la vue _Tâches Bridge pour les extraits_ sont manquantes ou incomplètes. En effet, la vue n’inclut pas certaines tâches, telles que les tâches qui ont été annulées ou qui ont échoué. Utilisez la vue _Tâches en arrière-plan pour les extraits_ pour afficher les tâches spécifiques aux extraits.