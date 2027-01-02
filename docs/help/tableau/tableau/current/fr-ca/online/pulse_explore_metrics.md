---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae2c37caa484ac2b919f6592b55117ff88a47a570af1fc44b948d63acf09df5e
title: Explorer les métriques avec Tableau Pulse
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/pulse_explore_metrics.md
canonical_url: https://help.tableau.com/current/online/fr-ca/pulse_explore_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 360c9ca0dba0dd7cafd516262df983ddddd0fa380d3dd63cd841bbff5f416b32
description: Explore Tableau Pulse metrics, adjust time ranges, apply filters, and follow metrics.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Explorer les métriques avec Tableau Pulse

Tableau Pulse vous permet de prendre des décisions basées sur les données directement dans votre flux de travail en vous envoyant des découvertes sur les métriques que vous suivez. Par exemple, si vous établissez régulièrement des rapports sur une métrique, Tableau Pulse peut vous envoyer des découvertes sur les modifications importantes apportées à vos données. Avec Tableau Pulse, les utilisateurs disposant des rôles sur le site Creator, Administrateur de site - Explorer ou Explorer (peut publier) peuvent créer une définition de métrique qui fournit les métadonnées pour toutes les métriques associées. Tous les utilisateurs peuvent suivre et interagir avec les métriques. Celles-ci utilisent la définition de base ainsi que des filtres facultatifs permettant d’adapter les données à différents publics et objectifs. Lorsque vous suivez une métrique, des découvertes sur vos données sont fournies directement là où vous travaillez : dans vos courriels ou sur Slack.

Chaque synthèse comprend des découvertes contextuelles sur les métriques que vous suivez, et vous pouvez explorer les différentes métriques pour en tirer encore plus de découvertes. Pour en savoir plus sur l’IA dans Tableau, consultez [IA générative Einstein pour Tableau](https://help.tableau.com/current/tableau/fr-ca/about_tableau_gai.htm).

## Prise en main de Tableau Pulse

1. Sur la page d’accueil de Tableau Cloud, développez le volet de gauche et choisissez Pulse.
2. Dans Tableau Pulse, [Créer des métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm) si des métriques n’ont pas encore été créées.
3. Utilisez la barre de recherche ou l’onglet Parcourir les métriques pour trouver les métriques existantes, puis sélectionnez Suivre pour commencer à recevoir des découvertes sur des métriques spécifiques.
4. Dans le menu Plus d’actions (...) d’une fiche Métrique, vous pouvez gérer les abonnés, visualiser les détails ou afficher les métriques associées (métriques qui partagent une définition de base, mais dont les filtres ou les contextes temporels diffèrent).

Pour obtenir des explications détaillées et un exemple du fonctionnement des définitions de métriques et des métriques, consultez [Définitions des métriques et métriques](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#Metric).

## Explorer les métriques en détail, ajuster la plage temporelle ou appliquer des filtres

Sur la page Exploration des découvertes, vous pouvez appréhender les métriques en un coup d’œil, notamment :

- la valeur de la métrique actuelle;
- le taux de variation par rapport à la période précédente;
- les filtres appliqués à la définition de la métrique;
- et des découvertes sur cette métrique.

Sur la page des métriques, choisissez Filtrer pour modifier la période analysée. Vous pouvez également ajuster les valeurs des filtres appliqués à la métrique.

Tous les utilisateurs peuvent ajuster les valeurs des filtres et suivre différentes métriques basées sur une seule et même définition. Lorsqu’un utilisateur suit une métrique, la période temporelle et les filtres sélectionnés sont conservés sur sa page d’accueil et ses synthèses.

L’onglet Vue d’ensemble affiche un graphique linéaire des performances de votre métrique, y compris la direction dans laquelle évolue la métrique. Survolez les différents points du graphique linéaire pour visualiser la valeur de la métrique à différentes périodes.

![La page Exploration des découvertes présente un graphique linéaire des ventes en hypermarché.](/tableau/current/fr-ca/online/fr-ca/Img/pulse_explore_insights.png)

L’onglet Ventilation indique comment les différentes valeurs de votre métrique contribuent à la valeur totale. Vous pouvez également choisir la dimension suivant laquelle votre métrique ventilée s’affiche. Par exemple, cette métrique affiche la zone géographique par défaut, mais vous pouvez également ventiler la métrique par responsable régional ou par segment.

![L’onglet Ventilation présente un graphique à barres des ventes en supermarché par zone géographique. ](/tableau/current/fr-ca/online/fr-ca/Img/pulse_breakdown.png)

Si un objectif de source de données ou un seuil est défini dans la définition d’une métrique, vous pouvez ajuster les détails du graphique pour afficher les données d’objectif ou de seuil pour chaque contributeur. Par défaut, le graphique de ventilation affiche une comparaison avec les données de la période précédente. L’option Détails du graphique n’apparaît pas pour les métriques avec des objectifs ou des seuils manuels définis.

![Options des détails du graphique](/tableau/current/fr-ca/online/fr-ca/Img/pulse_chart_detail.png)

Tableau Pulse permet d’explorer vos données en générant des questions pour chaque découverte qu’il détecte pour une métrique. Lorsque vous cliquez sur les propositions de questions sur vos données, les réponses sont données dans des graphiques faciles à lire, avec des découvertes sur les données sous-jacentes.

![Une expérience guidée de questions-réponses avec un graphique à barres qui montre le palmarès des ventes par directeur régional.](/tableau/current/fr-ca/online/fr-ca/Img/pulse_q_and_a.png)

Si l’aperçu que vous cherchez ne s’affiche pas, cliquez sur le bouton Demander à gauche des questions disponibles, puis entrez une nouvelle question sur la métrique. Selon votre question, Tableau Pulse cherche et classe les correspondances sémantiques des aperçus qu’il détecte pour la même métrique que celle que vous étudiez. Il établit ensuite une liste de questions pour chaque aperçu détecté. Les paramètres de filtrage et les données disponibles pour la métrique s’appliquent aux aperçus que Tableau Pulse peut détecter.

Lorsque Tableau Agent dans Pulse est activé dans Tableau Pulse, vous pouvez voir les questions suggérées sur la page d’accueil de Tableau Pulse en fonction des métriques regroupées par source de données, définition ou plage horaire. La sélection d’une question vous amène à une page avec des connaissances clés, des visualisations pertinentes, des références sources et des questions de suivi suggérées pour vous aider à approfondir. Tableau Agent dans Pulse est optimisé par l’IA dans Tableau pour vous permettre de poser des questions dans vos propres mots afin d’obtenir des réponses en langage naturel sur vos données. Pour plus d’informations, consultez [Poser des questions et découvrir des connaissances dans Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_ask_discover_qa.htm).

## Suivre les métriques

Abonnez-vous à une métrique pour vous tenir informé de son évolution sur votre page d’accueil Tableau Pulse et dans les synthèses. Pour en savoir plus sur les métriques suivantes, consultez [Suivre les métriques et gérer les abonnés dans Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_manage_followers.htm).

## Partager des métriques dans Slack

Collez le lien d’une métrique dans un message direct, un canal ou un espace de travail Slack, et la métrique se déploie pour afficher un instantané de la métrique, sa valeur et ses comparaisons, les principales connaissances et toutes les alertes. Cliquez sur l’instantané de la métrique pour afficher plus de détails sur la métrique. Dans le même volet que les détails, l’onglet Conversations répertorie tous les fils de discussion publics dans lesquels la métrique a été partagée dans Slack. Pour obtenir plus de connaissances sur la métrique, cliquez sur le lien pour ouvrir la métrique dans Tableau. Vous pouvez également sélectionner le menu Autres actions (⋮) pour obtenir des liens directs permettant de définir un objectif ou un seuil, ou de gérer les abonnés de la métrique.

**Remarque :** Pour qu’une métrique se déploie, l’espace de travail Slack dans lequel vous partagez la métrique doit être connecté à votre site Tableau.

### Comment les filtres utilisateur affectent-ils les métriques partagées

L’image de l’instantané de la métrique affichée dans le message que vous partagez reflète la métrique telle que vous la voyez. Si vous avez appliqué des filtres aux données, les autres utilisateurs de Slack verront votre vue filtrée des données. Lorsqu’une autre personne ouvre le volet Détails d’une métrique, l’instantané de la métrique est généré en fonction des autorisations de cette personne. S’il y a des filtres utilisateur actifs et que les filtres de cette personne diffèrent des vôtres, l’instantané de la métrique peut différer.

## Personnaliser votre page d’accueil et vos synthèses

Personnalisez votre page d’accueil Tableau Pulse en triant, en regroupant et en fitlrant les métriques. Triez-les par période ou selon leur dernière date de suivi. Regroupez les métriques qui partagent une définition de métrique ou une source de données. Filtrez les métriques pour afficher uniquement vos préférées.

1. Sur votre page d’accueil Tableau Pulse, sélectionnez Trier par ou Filtrer par.
2. Sélectionnez de quelle manière vous souhaitez filtrer ou trier vos métriques, par exemple, en les regroupant par définition de métrique.
3. Pour appliquer l’ordre de tri à votre page d’accueil Tableau Pulse, à l’onglet Pulse de Tableau Mobile, aux synthèses Slack et aux synthèses par courriel, sélectionnez l’option Définir comme ordre par défaut. Pour filtrer les métriques que vous recevez dans les synthèses, consultez [Gérer votre synthèse Tableau Pulse](#manage-digest).

Vous pouvez également désactiver des métriques de votre résumé de connaissances sans annuler le suivi de la métrique. Votre résumé de connaissances apparaît dans le haut de votre page d’accueil et dans vos synthèses. Les fiches des métriques désactivées continuent d’apparaître sur votre page d’accueil Tableau Pulse et dans vos synthèses.

1. Ouvrez votre page d’accueil Tableau Pulse.
2. Dans la métrique que vous souhaitez désactiver, sélectionnez l’option Plus d’actions (trois points verticaux).
3. Sélectionnez Désactiver dans le résumé des connaissances.

Pour réactiver une métrique, recherchez-la sur votre page d’accueil Tableau Pulse et sélectionnez l’option Plus d’actions (trois points verticaux). Sélectionnez ensuite Inclure dans le résumé des connaissances.

**Remarque :** Votre résumé de connaissances est généré lorsque vous suivez au moins deux métriques. Si votre résumé de connaissances n’est pas généré, suivez davantage de métriques ou réactivez les métriques suivies.

## Gérer votre synthèse Tableau Pulse

Vous pouvez choisir les canaux par lesquels vous recevez les synthèses Tableau Pulse et la fréquence à laquelle vous les recevez. Par défaut, les synthèses sont envoyées chaque semaine. Les synthèses contiennent des connaissances sur les modifications importantes apportées à vos données, ce qui vous permet de rester informé.

1. Dans Tableau Pulse, sélectionnez votre icône d’utilisateur dans le coin supérieur droit, puis sélectionnez Préférences.
2. Choisissez comment vous souhaitez recevoir les synthèses (courriel, Slack et Microsoft Teams). Si votre administrateur a désactivé les synthèses pour un canal particulier, vous ne pourrez pas activer ce canal.
3. Choisissez la fréquence à laquelle vous souhaitez recevoir les synthèses (quotidienne, hebdomadaire ou mensuelle).
4. Choisissez si vous souhaitez recevoir toutes les métriques que vous suivez ou uniquement vos préférées. Ce paramètre affecte uniquement les fiches de métriques qui apparaissent dans les synthèses. Vous continuerez à recevoir des alertes pour toutes les métriques que vous suivez.
5. Sélectionnez Enregistrer.

Les synthèses par courriel et par Slack sont envoyées à l’adresse de courriel associée à votre site Tableau. Les synthèses Teams sont envoyées au compte Teams qui a été mappé à votre compte Tableau. Ce mappage est effectué par votre administrateur Teams lors de la configuration de l’application Tableau pour Microsoft 365.

Pour recevoir les synthèses Tableau Pulse dans Slack, votre administrateur doit d’abord [Intégrer Tableau à un espace de travail Slack](https://help.tableau.com/current/online/fr-ca/slack_admin.htm). Vous recevez automatiquement les synthèses Tableau Pulse dans l’application Tableau pour Slack. Ces synthèses apparaissent dans l’onglet Messages de l’application Tableau pour Slack. Pour profiter de tous les avantages de l’application Tableau pour Slack (comme la recherche de visualisations, le partage de visualisations et la réception de notifications), vous devez connecter l’application Tableau pour Slack à votre site Tableau. Pour plus d’informations sur l’application Tableau pour Slack, consultez [Recevoir des notifications, recherchrz et partager à l’aide de l’application Tableau pour Slack](https://help.tableau.com/current/online/fr-ca/slack_tableau.htm).

Pour recevoir des synthèses Tableau Pulse dans Microsoft Teams, votre administrateur doit d’abord configurer l’application Tableau pour Microsoft 365. De plus, vous devez ouvrir l’application Tableau au moins une fois et suivre au moins une métrique pour recevoir des synthèses. Ces synthèses apparaissent dans l’onglet Activité de l’application Tableau pour Microsoft Teams. Pour plus d’informations sur l’accès à l’application Tableau dans Teams, consultez [Utiliser l’application Teams](https://help.tableau.com/current/online/fr-ca/teams_explore.htm#explore). Pour plus d’informations sur l’installation de l’application en tant qu’administrateur, consultez [Configurer l’application Tableau pour Microsoft 365](https://help.tableau.com/current/online/fr-ca/teams_set_up.htm).

## Résoudre les problèmes liés à Tableau Pulse

Tableau Pulse est disponible sur Tableau Cloud uniquement. Si vos résumés Tableau Pulse ne contiennent pas de découvertes générées par l’IA, votre administrateur n’a peut-être pas activé ces fonctionnalités pour votre site. Pour plus d’informations, consultez [Configurer votre site pour Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm).

Vérifiez que vous avez activé vos canaux préférés (courriel, Slack et Microsoft Teams) pour recevoir votre synthèse Tableau Pulse. Les synthèses par courriel et par Slack sont envoyées à l’adresse de courriel associée à votre compte Tableau. Si vous ne recevez pas votre synthèse, vérifiez l’adresse de courriel associée à votre compte. Les synthèses Tableau Pulse envoyées par courriel peuvent ne pas être mises en forme correctement si vous utilisez certains clients de messagerie, tels que Thunderbird ou d’anciennes versions d’Outlook.

Vous pouvez également vérifier vos préférences Tableau Pulse pour confirmer que votre synthèse est envoyée à la fréquence souhaitée (quotidienne, hebdomadaire ou mensuelle) par courriel, par Slack et par Microsoft Teams. Si votre synthèse Tableau Pulse n’est pas prête à temps, vous pouvez consulter vos métriques sur la page d’accueil de Tableau Pulse.

Si une métrique que vous avez suivie n’apparaît plus dans votre synthèse ou sur votre page d’accueil Tableau Pulse, alors la métrique a été supprimée.