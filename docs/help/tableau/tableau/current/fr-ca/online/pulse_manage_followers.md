---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4cb6abc5a09b03ef503074f4acda111da63913a6537b346fa59877921311169f
title: Suivre les métriques et gérer les abonnés dans Tableau Pulse
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/pulse_manage_followers.md
canonical_url: https://help.tableau.com/current/online/fr-ca/pulse_manage_followers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ccece54b567288696349c6c534162eca2f94abda3e9a0aa3a4031982245f919b
description: How to add and remove followers for metrics in Tableau Pulse.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Suivre les métriques et gérer les abonnés dans Tableau Pulse

Vous suivez les métriques Tableau Pulse en lvous y abonnant. Les abonnés sont spécifiques à chaque métrique, et non à la définition de la métrique. De cette façon, vous pouvez suivre les métriques qui concernent votre rôle et ne recevoir que des informations pertinentes. Chaque fois que vous modifiez les filtres d’une métrique, vous créez une nouvelle métrique, à moins qu’une métrique n’existe déjà avec cette combinaison de filtres. Les abonnés ne sont pas reportés de la métrique précédente à la nouvelle. Vous devez vous abonner à la nouvelle métrique. Pour plus d’informations sur la création de métriques, consultez [Créer des métriques](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#create-metrics).

## Suivre les métriques

1. Ouvrez la métrique que vous souhaitez suivre.
2. Sélectionnez Suivre. Vous pouvez également utiliser le menu Plus d’actions (...) sur la fiche d’une métrique et sélectionner Suivre.

Vous verrez cette métrique sur votre page d’accueil Tableau Pulse et dans les synthèses. Pour plus d’informations sur la configuration de vos synthèses, consultez [Gérer votre synthèse Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_explore_metrics.htm#manage-digest).

Lorsque vous suivez deux métriques ou plus, Tableau Pulse fournit un résumé des connaissances dans les synthèses et sur la page d’accueil de Tableau Pulse pour vous aider à obtenir rapidement les dernières mises à jour de vos métriques. Pour que ces résumés apparaissent, votre administrateur Tableau doit activer le paramètre de site pour les résumés des connaissances. Pour plus d’informations, consultez [Activer les résumés des connaissances sur les métriques](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#pulse-insight-summaries).

## Ne plus suivre les métriques

1. Ouvrez la métrique que vous ne souhaitez plus suivre.
2. Sélectionnez Abonné. Vous pouvez également utiliser le menu Plus d’actions (...) sur la fiche d’une métrique et sélectionner Ne plus suivre.

Si vous ne suivez plus une métrique, elle n’apparaîtra plus sur votre page d’accueil Tableau Pulse ni dans les synthèses. Si vous suivez une métrique en tant que membre d’un groupe d’utilisateurs, vous ne pouvez pas annuler le suivi de cette métrique pour vous-même. Le groupe doit être supprimé de la liste des abonnés. Pour en savoir plus, consultez [Supprimer des abonnés](#remove).

## Ajouter des abonnés

Vous pouvez ajouter des utilisateurs ou des groupes en tant qu’abonnés d’une métrique.

1. Ouvrez la métrique à laquelle vous souhaitez ajouter des abonnés.
2. Cliquez sur le bouton Abonnés.
3. Dans la zone de recherche, saisissez le nom de l’utilisateur ou du groupe que vous souhaitez ajouter.
4. Sélectionnez Ajouter.

Si vous ajoutez des utilisateurs à une métrique à titre collectif, ils ne pourront pas se retirer individuellement. Si vous souhaitez que les utilisateurs puissent contrôler les métriques qu’ils suivent, ajoutez-les à titre individuel.

## Supprimer des abonnés

1. Ouvrez la métrique dont vous souhaitez supprimer des abonnés.
2. Cliquez sur le bouton Abonnés.
3. En regard du nom de l’abonné, sélectionnez Supprimer.

Les abonnés ne sont pas notifiés s’ils sont supprimés d’une métrique. Soyez donc prudent en supprimant des groupes d’abonnés. Si les utilisateurs d’un groupe reçoivent plus de synthèses Tableau Pulse qu’ils n’en souhaitent, ils peuvent désactiver les synthèses pour un canal ou diminuer la fréquence des synthèses en ajustant leurs préférences. Les utilisateurs peuvent également désactiver les alertes pour des métriques individuelles. Pour plus d’informations, consultez [Gérer votre synthèse Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_explore_metrics.htm#manage-digest) et [Désactiver les alertes pour une métrique](https://help.tableau.com/current/online/fr-ca/pulse_alerts.htm#turn-off).