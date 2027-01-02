---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 90985dfeb919d9e8d1690d5cf32ac52cd4572ec9f8928b0b763b3dd4c79e5e7f
title: Interagir avec les données dans Tableau Mobile
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/mobile/mobile-user/tableau_mobile_interact.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/fr-ca/tableau_mobile_interact.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 375b813da38b233d1b8bf3a98935322b0b2b35c074e0223d30c1db7479b40cde
description: Tableau Mobile vous permet d’interagir avec des vues et des métriques qui sont publiées sur Tableau Server et Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Interagir avec les données dans Tableau Mobile

Tableau Mobile vous permet d’interagir avec des vues et des métriques qui sont publiées sur Tableau Server et Tableau Cloud.

## Rester au courant de vos métriques Tableau Pulse

**Remarque :** Tableau Pulse est disponible pour Tableau Cloud uniquement. Si vous ne voyez pas Tableau Pulse, demandez à votre administrateur de l’activer pour votre site. Pour plus d’informations sur Tableau Pulse, consultez [À propos de Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_intro.htm).

Accédez aux métriques Tableau Pulse que vous suivez sur Tableau Mobile et consultez les découvertes sur vos données à tout moment. Tableau Pulse est disponible pour Tableau Cloud. Il associe une couche de métriques, dont les principaux chiffres du suivi sont définis par les membres de votre organisation, à une plateforme de découvertes qui vous communique les tendances, les valeurs aberrantes et d’autres modifications apportées à ces métriques. Pour plus d’informations sur l’utilisation de Tableau Pulse dans Tableau Cloud, consultez les sections [Explorer les métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_explore_metrics.htm) et [Créer des métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm).

Pour ouvrir Tableau Pulse, dans la barre de navigation, sélectionnez Pulse. Lorsque vous ouvrez Tableau Pulse, un résumé des principales découvertes pour vos métriques s’affiche, ainsi qu’un flux de toutes les métriques que vous suivez. Les découvertes et les métriques présentées sur cet écran sont stockées hors ligne. Ainsi, vous pouvez consulter les valeurs les plus récentes de vos métriques même si vous n’avez pas de connexion. Si un aperçu ne s’affiche pas hors ligne, alors votre administrateur a peut-être désactivé ces aperçus.

![Écran d’accueil de Tableau Pulse](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/pulse_mobile_home_revamp_insight_summary.png)

Les métriques ne s’afficheront pas si vous n’en suivez aucune. Pour trouver des métriques à suivre, connectez-vous à Tableau Cloud avec un navigateur Web et accédez à Tableau Pulse pour parcourir toutes les métriques de votre site. Pour plus d’informations, consultez [Démarrer avec Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_explore_metrics.htm#get-started-with-tableau-pulse). Si votre rôle sur le site est Creator, Administrateur de site - Explorer ou Explorer (peut publier), vous pouvez également créer des définitions de métrique dans Tableau Cloud. Pour plus d’informations, consultez [Créer une définition de métrique](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#create-a-metric-definition).

### Explorer les découvertes

Appuyez sur une métrique pour ouvrir son écran d’exploration des découvertes. Chaque métrique que vous sélectionnez dans une synthèse par Slack ou par courriel s’ouvre automatiquement sur l’écran d’exploration des découvertes dans Tableau Mobile. L’écran d’exploration des découvertes vous permet de passer de l’onglet Aperçu à l’onglet Ventilation. Le premier onglet affiche la valeur de la métrique pour la période en cours et le second montre comment les différentes dimensions contribuent à la valeur.

![Écran d’exploration des découvertes pour les métriques](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/pulse_mobile_metric.png)

Sous la section Aperçu et ventilation, choisissez parmi les questions proposées pour découvrir les facteurs qui sous-tendent les modifications de vos données. Si vos données font l’objet de modifications inhabituelles, Tableau Pulse les présente également ici.

![Questions et réponses sur les découvertes](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/pulse_mobile_qa.png)

### Ajuster les filtres pour les métriques

1. Ouvrez la métrique que vous souhaitez filtrer.
2. Sélectionnez l’icône de modification à côté des filtres actuels.
3. Ajustez la période et sélectionnez les champs pour filtrer les dimensions répertoriées.  
    ![Options de filtre des métriques](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/pulse_mobile_filters.png)
4. Sélectionnez Appliquer les filtres.

Chaque métrique dans Tableau Pulse représente une combinaison unique de plage temporelle et de filtres. Lorsque vous filtrez une métrique, Tableau Pulse crée une nouvelle métrique avec ces filtres appliqués s’il n’en existe pas déjà un. Les abonnés de la métrique précédente ne sont pas reportés sur la nouvelle métrique. Pour suivre la nouvelle métrique dans vos synthèses par courriel et Slack et sur votre onglet Tableau Pulse, abonnez-vous.

### Gérer les abonnés

Les abonnés d’une métrique la visualisent sur leur page d’accueil Tableau Pulse et dans les synthèses par Slack et par courriel.

#### Ajouter des abonnés

1. Dans la métrique que vous voulez gérer, sélectionnez le menu des actions (...).
2. Sélectionnez Gérer les abonnés.
3. Entrez les noms des utilisateurs ou des groupes que vous souhaitez ajouter, puis sélectionnez Ajouter.

Si vous ajoutez des utilisateurs à une métrique à titre collectif, ils ne pourront pas se retirer individuellement. Pour que les utilisateurs puissent contrôler les métriques qu’ils suivent, ajoutez-les à titre individuel.

#### Supprimer des abonnés

1. Dans la métrique que vous voulez gérer, sélectionnez le menu des actions (...).
2. Sélectionnez Gérer les abonnés.
3. Faites glisser vers la gauche le nom que vous souhaitez supprimer, puis sélectionnez Supprimer.

### Partager des métriques

Pour partager un lien vers une métrique, appuyez sur l’icône Partager en haut de l’écran. Ce bouton ouvre les options de partage pour votre appareil mobile. Tableau Pulse ne prend pas actuellement en charge l’option de partage avec des personnes via Tableau, décrite dans la section [Partager du contenu](#share).

![Option de partage de métrique](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/pulse_mobile_share.png)

### Personnaliser l'onglet Pulse

Vous pouvez personnaliser l’onglet Pulse de Tableau Mobile en triant et en regroupant les métriques. Triez les métriques en fonction de la date à laquelle vous les avez suivies, ou regroupez les métriques qui partagent une même définition de métrique ou une même source de données.

1. Dans l’onglet Pulse, sélectionnez l’icône de tri.  
    ![Icône de tri en forme de flèche](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/pulse_mobile_sort.png)
2. Sélectionnez comment vous souhaitez que vos métriques soient triées, par exemple, regroupées par définition de métrique et triées en ordre croissant.
3. Sélectionnez Appliquer pour utiliser cet ordre de tri uniquement sur Tableau Mobile, ou sélectionnez Définir l’ordre de tri par défaut pour appliquer également cet ordre de tri à votre page d'accueil Web Tableau Pulse, à votre synthèse Slack et à votre synthèse courriel.

### Vérifier vos alertes

Vous recevez une alerte lorsqu’une métrique que vous suivez franchit une plage de seuil défavorable ou présente une nouvelle tendance défavorable. Pour plus d’informations sur les alertes, consultez [Recevoir des alertes Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_alerts.htm).

1. Dans l’onglet Pulse, sélectionnez l’icône d’alertes en haut à droite.
    
    ![Icône d’alertes Pulse](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/pulse_mobile_alert_icon.png)
2. L’onglet Toutes les alertes affiche les alertes des dernières 24 heures. Pour voir les métriques dont vous avez désactivé les alertes, cliquez sur l’onglet Alertes désactivées.

### Gérer les alertes d’une métrique

Vous pouvez contrôler si vous recevez des alertes pour des métriques individuelles.

#### Désactiver les alertes

1. Dans l’onglet Toutes les alertes, balayez vers la gauche sur une métrique.
2. Cliquez sur Désactiver. Cette option désactive toutes les alertes de cette métrique.

#### Activer les alertes

1. Dans l’onglet Alertes désactivées, balayez vers la gauche sur une métrique.
2. Cliquez sur Activer.

### Configurer le widget Tableau pour afficher les métriques sur votre écran d’accueil

Le widget Tableau affiche jusqu’à deux de vos métriques Pulse préférées. Pour en savoir plus sur l’ajout de widgets sur votre appareil, consultez [Ajouter, modifier et supprimer des widgets sur iPhone](https://support.apple.com/guide/iphone/add-edit-and-remove-widgets-iphb8f1bf206/26/ios/26) dans le guide de l’utilisateur de l’iPhone et [Ajouter des applications, des raccourcis et des widgets à vos écrans d’accueil](https://support.google.com/android/answer/9450271) dans l’aide d’Android.

1. Dans le volet de navigation de Tableau Mobile, sélectionnez Options des widgets.
    
    ![Volet de navigation mobile avec les options des widgets en surbrillance](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/pulse_mobile_options1.png)
2. Les métriques sous Ordre d’affichage apparaissent sur le widget. Les métriques qui apparaissent sous la liste des widgets sont vos autres métriques préférées. Sélectionnez l’icône ≡ pour déplacer une métrique vers le haut ou vers le bas. Si vous ne voyez aucune métrique sur cet écran, ajoutez les métriques que vous suivez à vos favoris en sélectionnant l’icône en forme d’étoile d’une métrique.
    
    ![Options des widgets affichant les mesures pour le temps de conversation et l’attente dans la section d’affichage](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/pulse_mobile_options2.png)
3. Dans le coin supérieur droit des options des widgets, cliquez sur l’icône des paramètres.
4. Désactivez l'option Verrouillage de l’application et activez l’option Activer les aperçus hors ligne. Ces paramètres doivent être configurés de cette manière pour que le widget Tableau se synchronise avec vos données. Si ces paramètres sont activés ou désactivés par l’administrateur, communiquez avec votre administrateur Tableau pour obtenir de l’aide.
    
    ![Écran des paramètres spécifiques aux widgets pour le verrouillage de l’application et l’activation des aperçus hors ligne](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/pulse_mobile_options3.png)
5. Si vous avez un appareil iOS, vous verrez un paramètre supplémentaire **Accès au système**. Activez ce paramètre pour permettre au widget Pulse de se synchroniser avec vos données lorsque votre appareil est verrouillé.

### Masquer et afficher les recommandations Tableau Pulse

La section Recommandations de l’onglet Pulse affiche les métriques populaires. Vous pouvez choisir de masquer ou d’afficher cette section.

1. Pour masquer la section Recommandations, dans l’onglet Pulse, sélectionnez le X sur la fiche Recommandations pour vous.
2. Pour rétablir la section Recommandations, ouvrez les paramètres de Tableau Mobile, puis sélectionnez Afficher les recommandations Pulse.

## Interagir avec des classeurs et des vues hors ligne

Tableau Mobile stocke des aperçus interactifs de classeurs et de vues auxquels vous pouvez accéder lorsque vous êtes hors ligne. De cette façon, si vous voyagez et n’avez pas de connexion, vous êtes toujours en mesure de voir vos données. Ces aperçus affichent la dernière date de synchronisation. Vous pouvez donc savoir s’ils sont à jour.

Des aperçus sont générés pour les classeurs et les vues définis comme votre page de démarrage, les classeurs et les vues dans vos favoris, et les classeurs et les vues qui se trouvent dans les collections que vous avez ajoutées à vos favoris.

Les aperçus vous permettent de faire défiler, d’effectuer un panoramique et un zoom sur une visualisation, de voir les infobulles de données et de surligner des repères. Les fonctionnalités suivantes ne sont toutefois pas disponibles: filtrage, infobulles combinées pour plusieurs repères sélectionnés, infobulle dans une visualisation et analyses avancées telles que les courbes de tendance et des lignes de référence.

Lorsque vous êtes en ligne, ces aperçus s’affichent alors que la dernière vue se charge. Une fois le chargement terminé, vous passez automatiquement de l’aperçu à la vue la plus récente. Si vous interagissez avec l’aperçu, cette transition n’a pas lieu. Vous ne perdez donc aucune analyse réalisée. Lorsque vous êtes prêt à voir la vue la plus récente, sélectionnez la flèche en bas de page pour passer à la vue.

![Une visualisation avec un message au bas indiquant que la vue la plus récente est disponible et précisant le moment de sa dernière synchronisation.](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/mobile_latest_view.png)

Si le chargement de la vue échoue, un message d’erreur s’affiche et vous pouvez consulter les détails de l’erreur si vous le souhaitez. Assurez-vous d’avoir une connexion Internet et d’être sur votre VPN d’entreprise, si nécessaire, pour charger la vue la plus récente.

Vous pouvez activer ou désactiver les aperçus interactifs dans les [paramètres de l’application](https://help.tableau.com/current/mobile/mobile-user/fr-ca/tableau_mobile_get_started.htm#Change). Gardez à l’esprit que les administrateurs Tableau Server désactivent parfois les aperçus interactifs à l’échelle de l’entreprise. Des vues particulièrement complexes peuvent s’exprimer sous forme d’images même si les aperçus interactifs sont pris en charge. Votre administrateur peut modifier le seuil de complexité. Si vous voyez fréquemment des images statiques, demandez à votre administrateur Tableau d’[ajuster les paramètres de rendu côté client](https://help.tableau.com/current/mobile/mobile-admin/fr-ca/admin_mobile_snapshots.htm#optimize-clientside-rendering-with-tableau-server).

## Ajuster et comparer les métriques (retiré)

**Retrait de l’ancienne fonctionnalité Métriques**

L’ancienne fonctionnalité Métriques de Tableau a été retirée dans Tableau Cloud février 2024 et dans Tableau Server version 2024.2. En octobre 2023, Tableau a retiré la possibilité d’intégrer des anciennes métriques dans Tableau Cloud et dans Tableau Server version 2023.3. Avec Tableau Pulse, nous avons conçu une expérience améliorée vous permettant de suivre les métriques et d’interroger vos données. Pour plus d’informations, consultez [Créer des métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm) pour découvrir la nouvelle expérience et [Créer et résoudre les problèmes liés aux métriques (retiré)](https://help.tableau.com/current/online/fr-ca/metrics_create.htm) pour en savoir plus sur la fonctionnalité retirée.

Cette section traite de l’ancienne fonctionnalité Métriques. Pour plus d’informations sur les métriques Tableau Pulse dans Tableau Mobile, consultez [Rester au courant de vos métriques Tableau Pulse](#pulse).

Les métriques vous aident à suivre les données des chiffres clés, par exemple les ventes hebdomadaires. Optimisées pour les appareils mobiles, les métriques sont faciles à comprendre en un coup d’œil. Pour plus d’informations sur les métriques, consultez [Créer et dépanner des métriques](https://help.tableau.com/current/pro/desktop/fr-ca/metrics_create.htm).

Les métriques offrent une fonctionnalité, disponible uniquement sur Tableau Mobile, qui vous permet d’ajuster la plage de dates affichée sur la chronologie de la métrique et de modifier la comparaison. Ces ajustements vous aident à vous concentrer sur les données les plus importantes.

1. Ouvrez une métrique et sélectionnez le bouton Ajuster et comparer. Ce bouton n’apparaît que pour les métriques associées à une chronologie.
2. Sous Plage de dates, sélectionnez la plage à afficher dans la chronologie.
3. Sous Comparer par rapport à, sélectionnez la date à laquelle vous souhaitez comparer la valeur actuelle ou sélectionnez Aucune comparaison. Ce choix affecte la valeur de modification indiquée sous la valeur de la métrique.
4. Pour afficher une ligne de comparaison sur la chronologie de la métrique, activez Afficher la ligne de comparaison.
5. Sélectionnez le bouton Précédent pour afficher vos modifications appliquées à la métrique.

![Tableau de comparaison entre deux années de données métriques](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/mobile_metrics_comparison.png)

### Les métriques affichent les données du point de vue de leur propriétaire

Lorsque vous consultez une métrique, les nombres affichés pour une mesure peuvent être différents des nombres qui s’affichent sur la vue connectée. En effet, certaines vues filtrent les données en fonction des identifiants de l’utilisateur. Les identifiants du propriétaire sont utilisés lors de l’obtention des données pour une métrique, de sorte que vous consultez les données du point de vue du propriétaire.

## Partager du contenu

Lorsque vous partagez du contenu directement avec d’autres utilisateurs via Tableau, ils reçoivent une notification avec un lien vers ce contenu, et le contenu est également ajouté à Partagé avec moi, afin qu’ils puissent facilement le retrouver plus tard. Les notifications peuvent être envoyées par e-mail, dans le centre de notifications intégré à l’application ou dans l’application Tableau pour Slack si le site est connecté à un espace de travail Slack.

Pour partager directement via Tableau :

1. Sur le contenu à partager, sélectionnez l’icône Partager.
2. Sélectionnez Avec des personnes via Tableau. Les métriques Tableau Pulse ne prennent pas en charge l’option de partage avec des personnes via Tableau.  
    ![Menu des options de partage](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/mobile_share_options.png)
3. Entrez le nom ou le nom d’utilisateur de la personne avec laquelle vous souhaitez partager, puis sélectionnez l’utilisateur dans la liste. Cette personne doit avoir un compte sur votre site Tableau.
4. Sélectionnez la flèche d’envoi.

Les options de partage répertoriées sous Autres options vous permettent de copier le lien vers le contenu ou d’envoyer le lien via d’autres applications tierces que vous avez installées, mais elles n’envoient pas de notification dans l’application Tableau ou Slack, et le contenu ne figure pas dans Partagé avec moi du destinataire.

Le partage dans Tableau n’accorde pas au destinataire l’autorisation d’afficher le contenu partagé. Les utilisateurs peuvent demander l’accès au contenu qu’ils ne sont pas autorisés à visualiser, si la demande d’accès est activée sur votre site. Les autorisations ne peuvent pas être configurées dans Tableau Mobile; utilisez plutôt Tableau Cloud ou Tableau Server dans un navigateur Web. Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/server/fr-ca/permissions.htm).

## Lien d’une vue à une autre

Les liens d’une vue Tableau vers une autre s’ouvrent directement dans Tableau Mobile plutôt que dans un navigateur. Vous n’avez donc pas besoin de revenir à l’application. Vous apprécierez tout particulièrement cette fonction si votre entreprise utilise des groupes de liens de tableau de bord pour accéder à d’autres contenus Tableau.

## Ouvrir des liens externes vers des vues et des métriques

Si une personne vous envoie un lien vers une vue ou une métrique, ou si vous recevez un courriel de notification contenant un lien, vous pouvez ouvrir le lien directement dans Tableau Mobile. Il suffit de sélectionner le lien, et il sera ouvert soit dans l’application, soit dans un navigateur Web avec redirection automatique vers l’application. Si une invite vous demande l’autorisation d’ouvrir le lien dans Tableau Mobile, acceptez l’invite.

Si vous ouvrez un lien pour une version de Tableau Server antérieure à la version 2020.2, ou si votre administrateur Tableau a désactivé cette fonctionnalité, le lien ne s’ouvrira pas automatiquement dans l’application. Au lieu de cela, le lien s’ouvrira dans un navigateur Web, et vous pourrez sélectionner la bannière Ouvrir dans Tableau Mobile pour l’ouvrir dans l’application.

![Open in Tableau Mobile banner](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/mobile_open_banner.png)

Pour plus d’informations, consultez [Contrôler les liens ciblés pour Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/fr-ca/admin_mobile_links.htm).