---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36baf0a9d3ee43d2cab01550d903f763b9c26a3cd4dc692475800e43d94e3db6
title: Data Connect pour les données d’un réseau privé
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/data_connect_intro.md
canonical_url: https://help.tableau.com/current/online/fr-ca/data_connect_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1cb2aa69c22aff1fc86499e5a458008c6ffb24933627c7b7fbc280dc4189763
description: Introduction to Data Connect for accessing private-network data, now being retired.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Data Connect pour les données d’un réseau privé

Depuis septembre 2025, Tableau Data Connect n’est plus disponible pour les nouveaux déploiements. Nous recommandons aux clients existants de migrer leur déploiement Data Connect vers [Private Connect](https://help.tableau.com/current/online/fr-ca/private_connect_migrate_from_bridge.htm) ou [Tableau Bridge](https://help.tableau.com/current/online/fr-ca/data_fresh_sync_section.htm). Data Connect sera retiré prochainement.

Data Connect est un service d’abonnement payant disponible pour les clients Tableau Cloud Enterprise et Tableau+. Après avoir acheté Data Connect, l’administrateur de site pourra configurer le service dans la page des paramètres de Tableau Cloud.

Tableau Bridge permet d’accéder aux données d’un réseau privé protégées par un pare-feu d’entreprise ou sécurisées dans un nuage privé virtuel. Une fois que Tableau Cloud est connecté, Bridge interroge vos données locales à l’arrivée des requêtes et renvoie les résultats privés à Tableau Cloud.

Comme Tableau Bridge, Data Connect permet d’accéder aux données d’un réseau privé, mais il offre une solution de gestion, de suivi et d’optimisation à distance pour la connexion à vos données locales.

![Les différents composants de l’environnement Data Connect et la responsabilité de la gestion de ces composants.](/tableau/current/fr-ca/online/fr-ca/Img/data_connect-security_656x447.png)

Data Connect utilise un modèle de responsabilité partagée. Avec ce modèle, vous définissez les ressources informatiques, dont un groupement Kubernetes de Data Connect hébergé dans votre environnement, et Tableau assure la gestion du groupement. Tableau réduit les charges administratives en gérant, en surveillant et mettant à jour à distance le groupement Kubernetes. De par sa capacité à entreprendre une réparation pour garantir une disponibilité continue, Tableau élimine la nécessité de surveiller le trafic et l’état de la connexion. De plus, pour réduire la latence et l’encombrement du réseau, Data Connect vous permet de déterminer le centre de données et les sites et environnements périphériques les mieux adaptés aux niveaux de performance requis.

## Autres articles de cette section