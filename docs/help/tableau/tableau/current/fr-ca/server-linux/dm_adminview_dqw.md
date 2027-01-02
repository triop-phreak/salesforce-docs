---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03c540c797611fd39dffb262835da40b85735835fb82001b139b23bf677006e9
title: Historique des avertissements sur la qualité des données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/dm_adminview_dqw.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/dm_adminview_dqw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c2e1a4c72a76d95a8832bf8f2bc947ab92f04f7d12a101215a155a54a1968c9
description: Use the Data Quality Warning History admin view to see how warnings are used on a site.
products:
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Historique des avertissements sur la qualité des données

Lorsque Tableau Catalog est activé dans votre environnements, les administrateurs de site peuvent voir comment les avertissements sur la qualité des données sont utilisés sur le site à l’aide de la vue administrative prédéfinie Historique des avertissements sur la qualité des données.

Pour plus d’informations sur Tableau Catalog, une partie de Gestion des données, consultez « À propos de Tableau Catalog » dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-ca/dm_catalog_overview.htm) ou [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/dm_catalog_overview.htm).

Dans la page État du site, sélectionnez le tableau de bord Historique des avertissements sur la qualité des données :

![Vue administrative Historique des avertissements sur la qualité des données](/tableau/current/fr-ca/server-linux/fr-ca/Img/dm_dqw_admin_view0.png)

Le tableau de bord indique le nombre d’avertissements sur la qualité des données actifs sur une période donnée. Il montre également combien d’avertissements ont été modifiés (créés, mis à jour et supprimés) au cours de la même période.

## Afficher les détails de l’avertissement

Sous les graphiques en courbes, vous trouverez les détails des avertissements sur la qualité des données, y compris :

- **Date et heure :** à quel moment l’avertissement a été créé ou modifié pour la dernière fois.
- **Type de contenu** - le type de ressource sur lequel l’avertissement est défini, tel qu’une base de données, une table ou une source de données.
- **Nom du contenu :** nom de la ressource pour laquelle l’avertissement est défini.
- **Modifié par :** nom de la personne qui a créé ou modifié en dernier l’avertissement.
- **État :** indique si l’avertissement est actif ou inactif.
- **Type :** le type d’avertissement peut être : Données obsolètes, Avertissement, Obsolète, Données sensibles ou En maintenance.
- **Visibilité :** l’avertissement peut être configuré sur une visibilité normale (par défaut) ou élevée.
- **Message :** le message du créateur d’avertissement à l’attention des utilisateurs lorsqu’ils voient les détails de l’avertissement.

## Filtrer l’historique des avertissements

Lorsque vous examinez l’historique des avertissements sur la qualité des données, vous pouvez cliquer sur un repère dans la vue pour filtrer les détails affichés sous la vue.

![Tableau de bord de l’historique des avertissements sur la qualité des données qui affiche la quantité d’alertes sur la qualité des données actives et modifiées au fil du temps](/tableau/current/fr-ca/server-linux/fr-ca/Img/dm_dqw_admin_view.png)

Les nombres sur l’axe Jour représentent la date dans la plage de temps. Par exemple, si la date d’aujourd’hui est le 18 novembre et que vous appliquez un filtre sur les 7 derniers jours, l’axe Jour affiche 12-18.

Vous pouvez accéder à des filtres supplémentaires en cliquant sur l’icône du filtre en haut à droite : filtre par plage de temps et par type de contenu.

### Filtre par plage de temps

Vous pouvez configurer la plage de temps sur des années jusqu’à des minutes.

![Un menu de filtre qui vous permet de sélectionner une plage horaire](/tableau/current/fr-ca/server-linux/fr-ca/Img/dm_dqw_admin_view_filter_time.png)

### Filtre par type de contenu

Vous pouvez voir tous les avertissements sur la qualité des données sur votre site, ou vous pouvez filtrer pour voir les avertissements sur des types spécifiques de ressources telles qu’une source de données ou une table :

![Un menu de filtre avec des options pour la plage horaire et le type de contenu](/tableau/current/fr-ca/server-linux/fr-ca/Img/dm_dqw_admin_view_filter_type.png)

## Accéder aux données d’historique des avertissements sur la qualité des données

En plus d’utiliser la vue administrative Historique d’avertissement sur la qualité des données, vous pouvez également accéder aux données d’historique des avertissements sur la qualité des données dans la base de données PostgreSQL « groupe de travail » du référentiel Tableau Server. Avant de pouvoir accéder à ces données, vous devez [activer l’accès au référentiel Tableau Server](https://help.tableau.com/current/server/fr-ca/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository).

Voir [À propos du dictionnaire de données de Tableau Server](https://help.tableau.com/current/server/fr-ca/data_dictionary.htm). Vous y trouverez un lien permettant d’accéder au dictionnaire de données le plus récent où vous pourrez rechercher ces tables contenant des données historiques sur les avertissements de qualité :

- historical\_events
- historical\_event\_types
- hist\_data\_quality\_indicators
- data\_quality\_indicators

## Qui peut le faire?

Pour configurer un avertissement sur la qualité des données, vous devez être un administrateur de serveur ou de site.