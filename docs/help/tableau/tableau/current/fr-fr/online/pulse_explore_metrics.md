---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c91ecdba960143df0813c0db7f6a13e3e39657e9fcca2bea63f3249910aae5e
title: Explorer les métriques avec Tableau Pulse
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/pulse_explore_metrics.md
canonical_url: https://help.tableau.com/current/online/fr-fr/pulse_explore_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c78780270b03388e91938f1f0e3efa8634e9240a1cca385c9cd67bbaeb9b08a
description: Explore Tableau Pulse metrics, adjust time ranges, apply filters, and follow metrics.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Explorer les métriques avec Tableau Pulse

Tableau Pulse vous permet de prendre des décisions basées sur les données directement dans votre flux de travail en vous envoyant des insights sur les métriques que vous suivez.Par exemple, si vous créez régulièrement des rapports sur une métrique, Tableau Pulse peut vous envoyer des insights sur les changements importants intervenus dans vos données.Avec Tableau Pulse, les utilisateurs dotés du rôle sur le site Creator, Administrateur de site - Explorer ou Explorer (peut publier) peuvent créer une définition de métrique qui fournit les métadonnées pour toutes les métriques associées.Tous les utilisateurs peuvent suivre et modifier les métriques qui utilisent la définition principale ainsi que des filtres facultatifs pour étendre les données en fonction de différents publics et objectifs.Lorsque vous suivez une métrique, des insights sur vos données vous sont envoyés directement là où vous travaillez : par e-mail ou dans Slack.

Chaque synthèse comprend des insights contextuels sur les métriques que vous suivez, et vous pouvez explorer des métriques individuelles pour obtenir des insights supplémentaires.Pour plus d’informations sur IA dans Tableau, consultez [IA générative Einstein pour Tableau](https://help.tableau.com/current/tableau/fr-fr/about_tableau_gai.htm).

## Prise en main de Tableau Pulse

1. Depuis la page d’accueil de Tableau Cloud, développez le volet de gauche et choisissez Pulse.
2. Dans Tableau Pulse, [Créer des métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm), si vous ne l’avez pas encore fait.
3. Utilisez la barre Rechercher ou Parcourir les métriques pour rechercher les métriques existantes, puis choisissez Suivre pour commencer à recevoir des insights sur des métriques spécifiques.
4. Dans le menu Plus d’actions (...) d’une fiche de métrique, vous pouvez gérer les abonnés, voir les détails ou afficher les métriques associées (métriques qui partagent une définition de métrique principale, mais qui ont des filtres ou des contextes temporels différents).

Pour une explication détaillée et un exemple du fonctionnement des définitions de métriques et des métriques, consultez [Définitions de métrique et métriques](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#Metric).

## Explorer les métriques en détail, ajuster la plage temporelle ou appliquer des filtres

Dans la page Exploration d’insights, vous pouvez comprendre les métriques en un coup d’œil, notamment :

- La valeur actuelle de la métrique.
- La variation en pourcentage par rapport à la période précédente comparée.
- Les filtres appliqués à la définition de métrique.
- Et des insights concernant cette métrique.

Dans la page Métriques, choisissez Filtrer pour modifier la période analysée.Vous pouvez également ajuster les valeurs filtrées appliquées à la métrique.

Tous les utilisateurs peuvent ajuster les valeurs des filtres et suivre différentes métriques basées sur la même définition.Lorsqu’un utilisateur suit une métrique, la période de temps et les sélections de filtres sont conservées dans sa page d’accueil et ses synthèses.

L’onglet Aperçu affiche un graphique en courbes des performances de votre métrique, y compris la direction dans laquelle elle évolue.Survolez différents points du graphique en courbes avec la souris pour voir la valeur de la métrique à différents points temporels.

![Page Exploration d’insights affichant un graphique en courbes des ventes d’hypermarché.](/tableau/current/fr-fr/online/fr-fr/Img/pulse_explore_insights.png)

L’onglet Répartition vous montre comment les différentes valeurs de votre métrique contribuent à la valeur totale.Et vous pouvez choisir la dimension selon laquelle vous affichez la ventilation de votre métrique.Par exemple, cette métrique affiche Région par défaut, mais vous pouvez également décomposer la métrique par Directeur régional ou Segment.

![Onglet Répartition affichant un graphique à barres des ventes d’hypermarché par région.](/tableau/current/fr-fr/online/fr-fr/Img/pulse_breakdown.png)

Si un objectif de source de données ou un seuil est défini sur la définition d’une métrique, vous pouvez ajuster les détails du graphique de manière à afficher des données d’objectif ou de seuil pour chaque contributeur.Par défaut, le graphique de répartition affiche une comparaison avec les données de la période précédente.L’option Détails du graphique n’apparaît pas pour les métriques associées à des seuils ou à des objectifs manuels définis.

![Options des détails du graphique](/tableau/current/fr-fr/online/fr-fr/Img/pulse_chart_detail.png)

Tableau Pulse fournit un moyen d’explorer vos données en proposant des questions pour chaque insight qu’il détecte dans une métrique.Lorsque vous cliquez sur les questions suggérées concernant vos données, les réponses sont révélées dans des graphiques faciles à lire avec des insights sur les données sous-jacentes.

![Expérience guidée de questions/réponses avec un graphique à barres qui montre les meilleures ventes par directeur régional.](/tableau/current/fr-fr/online/fr-fr/Img/pulse_q_and_a.png)

Si vous ne voyez pas l’insight que vous recherchez, cliquez sur le bouton Demander à gauche des questions disponibles, puis saisissez une nouvelle question sur la métrique.En fonction de votre question, Tableau Pulse recherchera et classera les correspondances sémantiques pour les insights qu’il détecte pour la même métrique que celle que vous examinez.Il répertorie ensuite une question pour chaque insight détecté.Les paramètres de filtre et les données disponibles pour la métrique affectent les insights que Tableau Pulse peut détecter.

Lorsque Tableau Agent dans Pulse est activée dans Tableau Pulse, vous pouvez voir les questions suggérées dans la page d’accueil de Tableau Pulse sur la base des métriques regroupées par source de données, définition ou plage de temps.La sélection d’une question vous amène à une page qui contient des insights clés, des visualisations pertinentes, des références de sources et des questions de suivi suggérées pour vous aider à approfondir l’analyse.Tableau Agent dans Pulse étant optimisé par IA dans Tableau, vous pouvez poser des questions avec vos propres mots et obtenir des réponses en langage naturel sur vos données.Pour plus d’informations, consultez [Poser des questions et découvrir des insights dans Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_ask_discover_qa.htm).

## Suivre les métriques

Abonnez-vous à une métrique pour la suivre dans votre page d’accueil Tableau Pulse et dans les synthèses.Pour des informations sur les métriques suivantes, consultez [Suivre les métriques et gérer les abonnés dans Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_manage_followers.htm).

## Partager des métriques dans Slack

Collez le lien d’une métrique dans un message direct, un canal ou un espace de travail Slack, et la métrique se déploie pour afficher un instantané de la métrique, la valeur et la comparaison de la métrique, les principaux insights et les alertes.Cliquez sur l’instantané de la métrique pour afficher plus de détails sur la métrique.Dans le même volet que les détails, l’onglet Conversations répertorie chaque fil public où la métrique a été partagée dans Slack.Pour obtenir plus d’insights sur la métrique, cliquez sur le lien pour ouvrir la métrique dans Tableau.Vous pouvez également sélectionner le menu Plus d’actions (⋮) pour accéder à des liens directs permettant de définir un objectif ou un seuil ou de gérer les abonnés à la métrique.

**Remarque :** pour qu’une métrique se déploie, l’espace de travail Slack dans lequel vous partagez la métrique doit être connecté à votre site Tableau.

### Comment les filtres utilisateur affectent les métriques partagées

L’image de l’instantané de la métrique affichée dans le message que vous partagez reflète la métrique telle que vous la voyez.S’il existe des filtres utilisateur sur les données, les autres utilisateurs Slack voient votre vue filtrée des données.Lorsqu’une autre personne ouvre le volet des détails d’une métrique, l’instantané de la métrique est généré en fonction des autorisations de cette personne.S’il existe des filtres utilisateur et que les filtres de cette personne diffèrent de vos filtres, l’instantané de la métrique peut être différent.

## Personnaliser votre page d’accueil et vos synthèses

Vous pouvez personnaliser votre page d’accueil Tableau Pulse en triant, en regroupant ou en filtrant les métriques.Triez les métriques par plage de temps ou selon la date d’abonnement la plus récente.Regroupez les métriques qui partagent une définition de métrique ou une source de données.Filtrez les métriques de manière à n’afficher que vos favorites.

1. Dans votre page d’accueil Tableau Pulse, sélectionnez Trier par ou Filtrer par.
2. Sélectionnez la manière dont vous souhaitez que vos métriques soient filtrées ou triées, par exemple, regroupées par définition de métrique.
3. Comme ordre de tri, choisissez Définir comme ordre par défaut pour appliquer cette option à votre page d’accueil Tableau Pulse, à l’onglet Tableau Mobile Pulse, à la synthèse Slack et à la synthèse par e-mail.Pour filtrer les métriques que vous recevez dans les synthèses, consultez [Gérer votre synthèse Tableau Pulse](#manage-digest).

Vous pouvez également désactiver des métriques dans votre résumé d’insights sans vous désabonner de la métrique.Votre résumé d’insights apparaît en haut de votre page d’accueil et dans vos synthèses.Les fiches des métriques désactivées continuent d’apparaître dans votre page d’accueil Tableau Pulse et dans vos synthèses.

1. Ouvrez votre page d’accueil Tableau Pulse.
2. Dans la métrique que vous souhaitez désactiver, sélectionnez l'option Plus d’actions (trois points verticaux).
3. Sélectionnez l'option Désactiver dans le résumé d'insights.

Pour réactiver une métrique, recherchez-la sur votre page d’accueil Tableau Pulse et sélectionnez l’option Plus d’actions (trois points verticaux).Sélectionnez ensuite Inclure dans le résumé d’insights.

**Remarque :** votre résumé d’insights est généré lorsque vous êtes abonné à deux métriques ou plus.Si votre résumé d’insights n’est pas généré, suivez davantage de métriques ou réactivez les métriques suivies.

## Gérer votre synthèse Tableau Pulse

Vous pouvez choisir les canaux sur lesquels vous recevez les synthèses Tableau Pulse et la fréquence de réception des synthèses.Par défaut, les synthèses sont envoyées chaque semaine.Les synthèses incluent des insights sur les changements importants intervenus dans vos données afin que vous soyez toujours à jour.

1. Dans Tableau Pulse, sélectionnez votre icône d’utilisateur dans le coin supérieur droit, puis sélectionnez Préférences.
2. Choisissez comment vous souhaitez recevoir les synthèses (e-mail, Slack et Microsoft Teams).Si votre administrateur a désactivé les synthèses pour un canal particulier, vous ne pourrez pas activer ce canal.
3. Choisissez la fréquence à laquelle vous souhaitez recevoir les synthèses (quotidienne, hebdomadaire ou mensuelle).
4. Choisissez si vous souhaitez recevoir toutes les métriques auxquelles vous êtes abonné, ou uniquement vos favorites.Ce paramètre affecte uniquement les fiches de métriques qui apparaissent dans les synthèses.Vous continuez à recevoir des alertes pour toutes les métriques auxquelles vous êtes abonné.
5. Sélectionnez Enregistrer .

Les synthèses par e-mail et Slack sont envoyées à l’adresse e-mail associée à votre site Tableau.Les synthèses Teams sont envoyées au compte Teams qui a été mappé à votre compte Tableau.Ce mappage est effectué par votre administrateur Teams lors de la configuration de l’application Tableau pour Microsoft 365.

Pour que vous puissiez recevoir les synthèses Tableau Pulse dans Slack, votre administrateur doit d’abord [Intégrer Tableau avec un espace de travail Slack](https://help.tableau.com/current/online/fr-fr/slack_admin.htm).Vous recevez automatiquement les synthèses Tableau Pulse dans l’application Tableau pour Slack.Ces synthèses apparaissent dans l’onglet Messages de l’application Tableau pour Slack.Pour profiter de toutes les possibilités de l’application Tableau pour Slack (comme la recherche de visualisations, le partage de visualisations et la réception de notifications), vous devez connecter l’application Tableau pour Slack à votre site Tableau.Pour plus d’informations sur l’application Tableau pour Slack, consultez [Recevoir des notifications, effectuer des recherches et partager à l’aide de l’application Tableau pour Slack](https://help.tableau.com/current/online/fr-fr/slack_tableau.htm).

Pour que vous puissiez recevoir les synthèses Tableau Pulse dans Microsoft Teams, votre administrateur doit d’abord configurer l’application Tableau pour Microsoft 365.De plus, vous devez ouvrir l’application Tableau au moins une fois et suivre au moins une statistique pour recevoir des synthèses.Ces synthèses apparaissent dans l’onglet Activité de l’application Tableau pour Microsoft Teams.Pour plus d’informations sur l’accès à l’application Tableau dans Teams, consultez [Utiliser l’application Teams](https://help.tableau.com/current/online/fr-fr/teams_explore.htm#explore).Pour plus d’informations sur la configuration de l’application en tant qu’administrateur, consultez [Configurer l’application Tableau pour Microsoft 365](https://help.tableau.com/current/online/fr-fr/teams_set_up.htm).

## Résoudre les problèmes de Tableau Pulse

Tableau Pulse est disponible sur Tableau Cloud uniquement.S’il n’y a pas d’insights générés par l’IA dans vos résumés Tableau Pulse, il se peut que votre administrateur n’ait pas activé ces fonctionnalités pour votre site.Pour plus d’informations, consultez [Configurer votre site pour Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm).

Vérifiez que vos canaux préférés (e-mail, Slack et Microsoft Teams) sont activés pour recevoir votre synthèse Tableau Pulse.Les synthèses par e-mail et Slack sont envoyées à l’adresse e-mail associée à votre compte Tableau.Si vous ne recevez pas votre synthèse, vérifiez l’adresse e-mail associée à votre compte.Les synthèses par e-mail de Tableau Pulse peuvent ne pas être formatées correctement si vous utilisez certains clients de messagerie, tels que Thunderbird ou des versions antérieures d’Outlook.

Vous pouvez aussi vérifier vos préférences Tableau Pulse afin que votre synthèse soit envoyée à la fréquence souhaitée (quotidienne, hebdomadaire ou mensuelle) par e-mail, via Slack et Microsoft Teams.Si votre synthèse Tableau Pulse n’était pas prête à temps, vous pouvez afficher vos métriques dans la page d’accueil de Tableau Pulse.

Si une métrique que vous suiviez ne figure plus dans votre synthèse ou dans votre page d’accueil Tableau Pulse, cela signifie que la métrique a été supprimée.