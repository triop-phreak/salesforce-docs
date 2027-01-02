---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f482bab0e292b6626b65adf1946ac19afc592a214ad9c3206a67bc11b7d8409
title: Data Connect pour les données de réseau privé
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/data_connect_intro.md
canonical_url: https://help.tableau.com/current/online/fr-fr/data_connect_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 812d723180c24ec86b235d60957e14059db2e1c8f4f80569e936604784820c77
description: Introduction to Data Connect for accessing private-network data, now being retired.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Data Connect pour les données de réseau privé

Depuis septembre 2025, Tableau Data Connect n’est plus disponible pour les nouveaux déploiements. Nous recommandons aux clients existants de migrer leur déploiement Data Connect vers [Connexion privée](https://help.tableau.com/current/online/fr-fr/private_connect_migrate_from_bridge.htm) ou [Tableau Bridge](https://help.tableau.com/current/online/fr-fr/data_fresh_sync_section.htm). Data Connect sera supprimé prochainement.

Data Connect est un service d’abonnement payant disponible pour les clients Tableau Cloud Enterprise et Tableau+. Une fois que vous aurez acheté Data Connect, l’administrateur de site pourra configurer le service dans la page des paramètres de Tableau Cloud.

Tableau Bridge offre un moyen d’accéder aux données d’un réseau privé qui se trouvent derrière un pare-feu d’entreprise ou verrouillées dans un cloud privé virtuel. Une fois la connexion établie avec Tableau Cloud, Bridge interroge vos données locales au fur et à mesure que les demandes arrivent et renvoie les résultats privés à Tableau Cloud.

Comme Tableau Bridge, Data Connect donne accès aux données du réseau privé, mais fournit une solution surveillée, rationalisée et gérée à distance pour la connexion à vos données sur site.

![Différents composants de l’environnement Data Connect et responsabilité de la gestion de ces composants.](/tableau/current/fr-fr/online/fr-fr/Img/data_connect-security_656x447.png)

Data Connect fonctionne comme un modèle de responsabilité partagée. Avec ce modèle, vous fournissez les ressources de calcul, qui consistent en un cluster Data Connect Kubernetes hébergé dans votre environnement et Tableau est responsable de la gestion du cluster. Tableau contribue à réduire les frais d’administration en assurant la gestion, la surveillance et l’entretien à distance du cluster Kubernetes. Tableau a la capacité d’effectuer des actions correctives pour garantir une disponibilité continue, éliminant ainsi le besoin de surveiller le trafic et l’état de la connexion. De plus, pour réduire la latence et la congestion du réseau, Data Connect vous permet de déterminer le centre de données ainsi que les emplacements et environnements périphériques qui répondent le mieux à vos exigences de performances.

## Autres articles de cette section