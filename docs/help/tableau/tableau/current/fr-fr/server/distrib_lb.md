---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eeb51b5b1cd8a2c5c8bb7ab279343e260974352d4b9e2f24315c703db3666df6
title: Ajouter un équilibreur de charge
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/distrib_lb.md
canonical_url: https://help.tableau.com/current/server/fr-fr/distrib_lb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a9095f52cb191b522de63fa1d9010757d6275a1bc4a6794c3ab6f018e91eb28
description: Add a load balancer to distribute requests across multiple Tableau Server gateways.
---
[Passer au contenu principal](#main-content)

# Ajouter un équilibreur de charge

Pour améliorer la fiabilité de Tableau Server, exécutez des passerelles sur plusieurs nœuds et configurez un équilibreur de charge afin de répartir les requêtes sur plusieurs passerelles. Contrairement au processus du référentiel, qui peut être actif ou passif, tous les processus des passerelles sont actifs. Si l’une des passerelles d’un cluster devient non disponible, l’équilibreur de charge arrête de lui envoyer des requêtes. L’algorithme de l’équilibreur de charge choisi détermine la façon dont les passerelles routent les requêtes client.

- **Kerberos** : si vous prévoyez d’utiliser l’authentification Kerberos, vous devez configurer Tableau Server pour qu’il accepte votre équilibreur de charge avant de configurer Tableau Server pour Kerberos. Pour plus d’informations, consultez [Configurer Kerberos](https://help.tableau.com/current/server/fr-fr/config_kerberos.htm).
    
    L’authentification Windows SSPI n’est pas prise en charge avec un équilibreur de charge.
- **Équilibreurs de charge testés** : Les clusters Tableau Server disposant de plusieurs passerelles ont été testés avec des équilibreurs de charge Apache et F5.
    
    Si vous utilisez un équilibreur de charge Apache et que vous créez des vues administratives personnalisées, vous devez vous connecter directement au référentiel Tableau Server. Vous ne pouvez pas vous connecter par l’intermédiaire de l’équilibreur de charge.
- **URL Tableau Server** : Lorsqu’un équilibreur de charge est devant un cluster Tableau Server, l’URL servant aux utilisateurs de Tableau Server appartient à l’équilibreur de charge et non au nœud Tableau Server initial.
- **Point de terminaison unique de l’équilibreur de charge** : vous devez configurer vos équilibreurs de charge pour un seul point de terminaison d’URL. Vous ne pouvez pas configurer différents hôtes de points de terminaison pour rediriger vers le même déploiement Tableau Server. L’URL externe unique est définie dans `gateway.public.host` lorsque vous configurez Tableau Server, comme décrit dans la procédure [Configuration des serveurs proxy et des équilibreurs de charge pour Tableau Server](https://help.tableau.com/current/server/fr-fr/proxy.htm).
- **Paramètres des hôtes de confiance** : l’ordinateur exécutant l’équilibreur de charge doit être identifié sur Tableau Server en tant qu’hôte de confiance comme décrit dans [Configuration des serveurs proxy et des équilibreurs de charge pour Tableau Server](https://help.tableau.com/current/server/fr-fr/proxy.htm).

## Configurer Tableau Server pour qu’il utilise un équilibreur de charge

Les paramètres servant à identifier un équilibreur de charge dans Tableau Server sont les mêmes que ceux utilisés pour identifier un serveur proxy inverse. Si votre cluster Tableau Server nécessite à la fois un serveur proxy et un équilibreur de charge, les deux doivent utiliser une URL externe unique définie dans `gateway.public.host` et l’ensemble des serveurs proxy et des équilibreurs de charge doivent être spécifiés dans `gateway.trusted` et `gateway.trusted_hosts`. Consultez [Configuration des serveurs proxy et des équilibreurs de charge pour Tableau Server](https://help.tableau.com/current/server/fr-fr/proxy.htm).