---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7fb41138b85127f380ce4469efc56a5ac0323f3c4d257aa77551091575fcc0d4
title: Utiliser l’application Tableau pour Slack
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/slack_tableau.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/slack_tableau.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 099e9b2979cd74b470ee1700b9300a63bd5a04e4777d7f2e1522a662d20423b0
description: Use the Tableau App for Slack to search, share, and receive notifications.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Recevoir des notifications, effectuer des recherches et partager à l’aide de l’application Tableau pour Slack

L’application Tableau pour Slack vous permet de travailler et de collaborer là où vous travaillez dans Slack. Dans Tableau 2023.1 ou version ultérieure, vous pouvez rechercher des vues et des classeurs, et accéder facilement à votre contenu Tableau préféré et récemment consulté depuis l’application Tableau pour Slack. L’application Tableau vous permet également de voir des instantanés de visualisations, avec des liens vers votre site Tableau pour une exploration plus approfondie. Certaines fonctionnalités (telles que le partage et la recherche de contenu Tableau depuis Slack) ne sont pas encore disponibles dans Tableau Server. Actuellement, les utilisateurs Tableau Server peuvent recevoir des notifications.

Dans Tableau 2021.3 et versions ultérieures, vous pouvez recevoir des notifications Tableau dans Slack pour les alertes basées sur les données, l’activité de partage et les mentions de commentaires. Si la notification contient une vue ou un classeur auquel vous avez accès, elle contiendra également un instantané visuel.

Les administrateurs peuvent connecter leur site Tableau à un espace de travail Slack pour activer l’application Tableau pour Slack à l’échelle de leur entreprise. Pour plus d’informations, consultez « Intégrer Tableau avec un espace de travail Slack » dans l’aide de [Tableau Cloud](https://help.tableau.com/current/online/fr-fr/slack_admin.htm) ou [Tableau Server](https://help.tableau.com/current/server/fr-fr/slack_admin.htm).

Une fois que votre administrateur Tableau a connecté votre site Tableau à un espace de travail Slack :

1. Ajoutez l’application Tableau pour Slack.
2. Sélectionnez **Connexion à Tableau**.
3. Connectez-vous à votre site Tableau.
4. Autorisez l’application en choisissant **Autoriser**.

**Remarque :** pour plus d’informations sur la confidentialité, consultez la [Politique de confidentialité](https://www.salesforce.com/company/privacy).

## Rechercher, partager et accéder à des contenus récents et favoris depuis Slack

Depuis l’onglet **Accueil** de l’application Tableau pour Slack, vous pouvez rechercher des vues et des classeurs sur votre site Tableau Cloud.

Une fois que vous avez trouvé le contenu Tableau que vous recherchez, sélectionnez le nom du contenu Tableau pour l’ouvrir directement dans Tableau ou sélectionnez Partager pour envoyer le contenu à un canal individuel ou Slack. Vous pouvez également écrire un message personnalisé pour fournir un contexte sur le contenu Tableau que vous partagez.

![La fenêtre contextuelle Rechercher dans l’application Tableau pour Slack affichant les résultats de deux classeurs Tableau.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/slack_search.png)

Choisissez **Partager avec l’instantané** pour inclure un aperçu (déploiement du lien Slack) du contenu Tableau dans votre message. Vous pouvez partager un instantané si le contenu Tableau ne contient pas de filtres limitant l’accès aux données (par exemple, la sécurité au niveau des lignes). L’instantané est visible par toutes les personnes avec lesquelles vous le partagez, quel que soit leur niveau d’accès.

![Un lien Tableau qui a été partagé dans Slack, y compris le lien déployé avec une image d’aperçu du classeur et les détails du classeur.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/slack_unfurl.png)

Et sans quitter Slack, vous pouvez accéder au contenu Tableau récemment consulté et à vos favoris Tableau. Depuis l’onglet **Accueil** de l’application Tableau pour Slack, vous voyez les cinq vues ou classeurs Tableau que vous avez consultés le plus récemment. Vous pouvez également accéder à cinq de vos vues ou classeurs Tableau préférés.

Sélectionnez le nom de la vue ou du classeur Tableau pour l’ouvrir directement dans Tableau, ou sélectionnez le menu Plus d’actions (...) pour partager un contenu Tableau favori ou récemment consulté.

## Recevoir des notifications Tableau dans Slack

#### Commentaires

Recevez une notification lorsque vous êtes @mentionné dans un commentaire pour poursuivre la conversation. Pour plus d’informations, consultez [Commentaires sur les vues](https://help.tableau.com/current/pro/desktop/fr-fr/comment.htm).

![Une notification Slack indiquant qu’un autre utilisateur vous a mentionné dans un commentaire dans Tableau.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/slack_mention.png)

#### Partager

Voyez quand un collègue vous envoie une ressource Tableau, y compris des vues, des classeurs, et autres. Pour plus d’informations sur le partage, consultez [Partager un contenu Web](https://help.tableau.com/current/pro/desktop/fr-fr/shareworkbooks.htm).

![Un aperçu Slack d’un classeur Tableau qui a été partagé avec vous](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/slack_share.png)

#### Alertes basées sur les données

Vous pouvez spécifier un seuil pour vos données et être alerté lorsqu’il est atteint. Pour plus d’informations, consultez [Envoyer des alertes basées sur les données depuis Tableau Cloud ou Tableau Server](https://help.tableau.com/current/pro/desktop/fr-fr/data_alerts.htm).

![Une notification Slack concernant un tableau de bord Tableau ayant atteint un seuil défini ](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/slack_dda.png)

## Gérer les notifications Tableau pour Slack

Votre administrateur de site Tableau peut activer ou désactiver toutes les notifications sur le site. Les administrateurs Tableau et les administrateurs d’espace de travail Slack intègrent votre site Tableau à Slack et vérifient si les utilisateurs du site peuvent recevoir des notifications. Si la fonction est activée et que votre administrateur de site Tableau autorise les notifications, tous les utilisateurs du site peuvent recevoir des notifications dans Slack via l’application Tableau pour Slack. Parfois, les préférences de notification ne sont pas disponibles car le site a d’autres paramètres configurés qui affectent les notifications.

Pour contrôler les notifications qui s’affichent dans votre espace de travail Slack ou pour désactiver les notifications Slack, en haut d’une page, cliquez sur votre image de profil ou vos initiales, puis sélectionnez **Paramètres de Mon compte**.

![Le menu Paramètres de Mon compte dans Tableau](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/useracct_menus_acct.png)

Sous Notifications, sélectionnez ou désélectionnez les cases sous **Slack** pour les mentions de commentaires, le partage et les alertes de données.

![Préférences de notification Slack, y compris les mentions de commentaires, les partages et les alertes de données](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/slack_notifysettings.png)

Sélectionnez Enregistrer les modifications.

Pour en savoir plus, consultez **Modifier les paramètres de notification** dans [Gérer vos paramètres de compte](https://help.tableau.com/current/pro/desktop/fr-fr/useracct.htm).

## Obtenir des réponses fiables en connectant Slackbot au protocole Tableau Model Background Protocol (MCP)

Après avoir connecté le protocole Tableau Model Background Protocol (MCP) et Slackbot, vous pouvez interroger Slackbot sur vos données en langage ordinaire. Tableau MCP est ancré dans votre contexte et vos données. Vous pouvez ainsi gérer votre site Tableau et poser des questions de suivi avec Slackbot dans les messages Slack, les espaces de travail Slack ou tout autre outil connecté à Slackbot via MCP. Pour en savoir plus sur Tableau MCP, consultez la [Documentation de Tableau MCP sur GitHub](https://tableau.agithub.io/tableau-macp/).

1. [Intégrer Tableau avec un espace de travail Slack](https://help.tableau.com/current/online/fr-fr/slack_admin.htm). Si Tableau et Slack sont déjà intégrés, votre administrateur Tableau devra peut-être [déconnecter votre site Tableau de Slack](https://help.tableau.com/current/server/fr-fr/slack_admin.htm#disconnect-a-tableau-site-from-slack) et reconnectez-vous pour obtenir les dernières mises à jour.
2. [Ajouter l’application Tableau pour Slack](https://slack.com/intl/fr-fr/help/articles/202035138-Ajouter-des-applications-%C3%A0-votre-espace-de-travail-Slack). Vous aurez peut-être besoin d’un administrateur Slack pour cette étape.
3. Ouvrez Slack, puis ouvrez une conversation avec Slackbot.
4. Cliquez sur l’icône App (prise) pour confirmer que Tableau MCP est connecté.
5. Posez une question à Slackbot sur vos données en utilisant un langage conversationnel.

Une fois MCP Tableau configuré, essayez de poser une question à Slackbot, par exemple : « À quelles sources de données as-tu accès ? » ou « Quelles informations peux-tu générer à partir de mes données Tableau ? »

Vous pouvez aussi créer des compétences qui spécifient les workflows ou les meilleures pratiques spécifiques à votre entreprise pour utiliser Tableau. Par exemple, créez une compétence Slackbot qui génère un rapport hebdomadaire en agrégeant les insights par vues, sources de données et métriques Tableau Pulse. Pour plus d’informations, consultez [Comment utiliser Slackbot](https://slack.com/intl/fr-fr/help/articles/202026038-Comment-utiliser-Slackbot).

Pour [utiliser Tableau MCP avec Slackbot sur plusieurs sites Tableau](https://tableau.agithub.io/tableau-macp/admins/configuration/cmp-config/authentication/oauth#hosted-tableau-macp) :

1. Déconnectez Slack de votre site Tableau.
2. Connectez-vous à un autre site Tableau dans Slack.
3. Reconnectez-vous dans Slackbot.