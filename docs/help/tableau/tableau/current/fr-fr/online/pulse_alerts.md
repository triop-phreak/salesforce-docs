---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82354bb4c002f8327d91ede32b77f13f281f88f2985d53d833c290a1fd9db64a
title: Recevoir des alertes Tableau Pulse
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/pulse_alerts.md
canonical_url: https://help.tableau.com/current/online/fr-fr/pulse_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e72f6f0b0f1aae3566b9ddae4669466522780d1ba18166dc2966d89ef5aae829
description: Get Tableau Pulse alerts when important changes happen to metrics that you follow.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Recevoir des alertes Tableau Pulse

Tableau Pulse vous avertit lorsqu’une métrique que vous suivez franchit une plage de seuil défavorable ou présente une nouvelle tendance défavorable. Ces alertes apparaissent dans vos e-mails et synthèses Slack et sont envoyées sous forme de notifications mobiles afin que vous ne passiez pas à côté de changements importants intervenus dans vos données. Si vous avez défini une fréquence de synthèse hebdomadaire ou mensuelle, Tableau Pulse envoie une notification par e-mail ou un message Slack contenant toutes les alertes détectées les jours où vous ne recevez pas de synthèse.

## Comment Tableau Pulse identifie les alertes

Une fois toutes les 24 heures, Tableau Pulse recherche les alertes. Cette vérification se produit en même temps que Tableau Pulse génère des e-mails et des synthèses Slack. En cas de détection d'un franchissement de seuil ou d’une nouvelle tendance, une alerte est incluse dans la synthèse de ce jour. S’il n’était pas prévu que vous receviez une synthèse ce jour-là, Tableau Pulse envoie une alerte par e-mail et un message Slack. Ces messages hors cycle sont envoyés à la même heure habituelle que les synthèses. Un badge d’alerte apparaît également pendant les 24 heures suivantes sur la fiche Métrique concernée et sur la page Exploration des insights de cette métrique, jusqu’à la prochaine occurrence de recherche d’alertes par Tableau Pulse.

### Alertes de franchissement de seuil

Pour les métriques pour lesquelles une plage de seuil défavorable est définie, Tableau Pulse vous avertit lorsque la valeur agrégée de la métrique bascule dans la plage défavorable. La valeur agrégée de la métrique est la valeur pour l’ensemble de la période couverte par la métrique, par exemple la somme d’une mesure pour le mois. Cette valeur agrégée apparaît en haut de la fiche Métrique et de la page Exploration des insights. Certaines métriques ont des graphiques qui affichent des valeurs non cumulées. Si l’une des valeurs non cumulées passe dans la plage de seuil défavorable, elle ne déclenche pas d’alerte, sauf si cette modification fait entrer la valeur agrégée dans la plage défavorable.

Tableau Pulse vous avertit uniquement lorsque la métrique passe initialement dans la plage défavorable. Vous ne recevez pas d’autres notifications tant que la valeur reste dans la plage défavorable. Par contre, si la valeur agrégée revient dans une plage favorable, puis repasse dans une plage de seuil défavorable, vous recevez une autre alerte.

### Alerte de changement de tendance

La plate-forme Insights de Tableau Pulse surveille les métriques pour détecter les modifications importantes intervenues dans les données. L’alerte de changement de tendance est l’un des types d’insights recherchés par la plate-forme d’insights. Pour en savoir plus sur les insights Tableau Pulse, consultez la rubrique [Plate-forme Insights et types d’insights dans Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_insights_platform_insight_types.htm).

Une alerte de changement de tendance détermine s’il existe une nouvelle tendance défavorable pour une métrique.

- Pour pouvoir être qualifiée de nouvelle, une tendance doit s’écarter fortement de la tendance actuelle. Ce changement peut être l’accentuation, l’aplatissement ou l’inversion de la tendance précédente.
- Il est nécessaire de définir un sentiment pour la définition de la métrique afin de déterminer si une hausse ou une baisse de la valeur est défavorable.
- Le changement de tendance doit se produire sur trois périodes au minimum. Un changement d’une direction favorable en une direction défavorable sur une seule journée ne constitue pas une tendance et ne déclenche pas d’alerte.

Tableau Pulse vous alerte uniquement le jour où la tendance est identifiée initialement. Vous ne continuez pas à recevoir des alertes tant que la même tendance se poursuivra. Étant donné que la plate-forme Insights prend en compte les tendances de vos données lors de l’identification des tendances, vous ne recevez pas d’alertes concernant les changements saisonniers attendus.

Sur la page d’une métrique, sélectionnez le badge de modification de tendance, puis sélectionnez Accéder aux insights pour afficher des détails sur la tendance.

![Badge de changement de tendance](/tableau/current/fr-fr/online/fr-fr/Img/pulse_trend_change_badge.png)

Explorez le graphique d’insight pour voir les points de données qui constituent la tendance défavorable.

![Graphique de changement de tendance](/tableau/current/fr-fr/online/fr-fr/Img/pulse_trend_change_chart.png)

## Voir les nouvelles alertes

Vous pouvez voir les alertes dans les e-mails et dans Slack, sur les métriques que vous suivez et sous forme de notifications mobiles.

<table class="table--plain"><thead><tr><th width="30%">Location</th><th>Description de l’alerte</th></tr></thead><tbody><tr><td>E-mails et synthèses Slack</td><td>Les alertes figurent en haut de votre synthèse. Les alertes affichées dans une synthèse sont celles qui ont été détectées au moment de la génération de la synthèse. Les alertes ne sont pas regroupées dans des synthèses hebdomadaires ou mensuelles.</td></tr><tr><td>E-mail et Slack</td><td>Si Tableau Pulse détecte des alertes un jour où il n’est pas prévu que vous receviez une synthèse, vous recevez un e-mail et un message Slack contenant ces alertes.</td></tr><tr><td>Page d’accueil de Tableau</td><td>Les alertes apparaissent dans le centre d’alertes Tableau Pulse en haut de la page d’accueil. Les alertes apparaissent pendant 24&nbsp;heures, jusqu’à la prochaine recherche de nouvelles tendances défavorables par Tableau Pulse.<p><img src="https://help.tableau.com/current/online/fr-fr/Img/pulse_homepage_alert_center.png" alt="Centre d’alertes Tableau Pulse"></p><p>Les badges d’alerte apparaissent également sur les métriques que vous suivez. Vous ne voyez pas d’alertes lorsque vous parcourez ou recherchez des métriques que vous ne suivez pas.</p></td></tr><tr><td>Tableau Mobile</td><td>Vous recevez une notification mobile pour une alerte si Tableau Mobile est en cours d’exécution sur votre appareil. Si vous quittez complètement l’application Tableau Mobile, vous ne recevez pas de notification. Pour désactiver la notification sur votre appareil mobile, ajustez les paramètres de notification de votre appareil pour Tableau Mobile.</td></tr></tbody></table>

## Désactiver les alertes pour une métrique

Vous recevez des alertes pour toutes les métriques auxquelles vous êtes abonné. Vous pouvez désactiver les alertes pour des métriques individuelles.

1. Ouvrez la métrique pour laquelle vous souhaitez désactiver les alertes.
2. Sélectionnez le menu Actions (⋯), puis l’option Désactiver les alertes.

Vous pouvez réactiver les alertes en sélectionnant le menu Actions, puis l’option Activer les alertes.

## Vérifier si Tableau Pulse recherche les franchissements de seuil et les changements de tendance

Il n’existe pas de configuration distincte pour les alertes dans Tableau Pulse. Si une plage de seuil défavorable est définie pour une métrique, Tableau Pulse émet une alerte lorsque cette métrique passe dans la plage défavorable.

Le paramètre d’insight Alerte de changement de tendance contrôle si Tableau Pulse génère des insights pour les nouvelles tendances et si les nouvelles tendances défavorables s’affichent sous forme d’alertes à l’intention des abonnés. Pour savoir comment désactiver les types d’insights, consultez [Configurer les insights](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#configure-insights).

Si vous désactivez ce type d’insight sur une définition de métrique, les modifications s’appliquent à toutes les métriques basées sur cette définition. Le paramètre désactive également les insights sur les tendances dans la page Exploration des insights d’une métrique. Il n’existe aucun moyen de désactiver l’alerte sans désactiver l’insight.

La désactivation du type d’insight ne supprime pas immédiatement l’alerte des métriques concernées. Les alertes sont supprimées la prochaine fois que Tableau Pulse recherche des alertes et génère des synthèses, ce qui peut prendre jusqu’à 24 heures.