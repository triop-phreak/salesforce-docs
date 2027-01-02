---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 000d18551a94f383ea8e7561e979b926baea260fa433625a0fe585c9817be8ea
title: Utiliser Tableau Bridge pour garder les données à jour
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/qs_refresh_local_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/qs_refresh_local_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a9d44431d02f922536bf367db311fda8a9cf6080b17096941b1ae9ab616ce5da
description: Use Tableau Bridge to keep data behind a firewall fresh in Tableau Cloud.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Utiliser Tableau Bridge pour garder les données à jour

Pour les données de sources de données et de connexions virtuelles auxquelles Tableau Cloud ne peut pas accéder directement, vous pouvez utiliser Tableau Bridge pour garder les données à jour. Par exemple, utilisez Bridge lorsque votre source de données se connecte à des données hébergées derrière un pare-feu.

**Remarque :** si une source de données se connecte à des données sous-jacentes hébergées dans le cloud et accessibles depuis l’Internet public, les connexion s’exécutent directement depuis Tableau Cloud.

## Présentation de Bridge

Tableau Bridge est un logiciel client qui s’exécute sur un ordinateur de votre réseau. Le client travaille en conjonction avec Tableau Cloud pour garder à jour les sources de données qui se connectent aux données de réseau privé auxquelles Tableau Cloud ne peut accéder directement. Les données de réseau privé incluent les données sur site et les données cloud de réseau privé.

## Fonctionnement

Tableau Bridge sert de canal entre les données de réseau privé, par exemple des fichiers Excel et des données SQL Server, et Tableau Cloud. Le client communique avec Tableau Cloud via une connexion sortante cryptée pour activer la connectivité entre les données derrière un pare-feu et votre site Tableau Cloud.

![montre la connectivité entre les données derrière un pare-feu et Tableau Cloud](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/bridge_basic_overview_cloud2_sz.png)

Pour plus d’informations sur la façon dont Bridge communique avec Tableau Cloud, consultez [Sécurité de Tableau Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_security.htm).

## Qui peut l’utiliser

Bien que tout utilisateur autorisé de Tableau Cloud puisse utiliser Bridge, Bridge est optimisé pour les utilisateurs qui exécutent les fonctions suivantes dans une organisation : administrateurs de site et propriétaire de sources de données.

Les **Administrateurs de site**, ou les utilisateurs dotés du rôle Administrateur de site ou Administrateur de site - Creator sur Tableau Cloud, installent et gèrent les clients Bridge. Pour plus d’informations, voir [Planifier votre déploiement Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_scale.htm).

En général, les **Propriétaires de contenu**, ou les utilisateurs dotés du rôle Creator ou Explorer (peut publier) sur Tableau Cloud, publient et gèrent leur propre contenu. Les propriétaires de contenu utilisent Bridge pour faciliter les connexions en direct et les connexions aux extraits entre Tableau Cloud et les données de réseau privé.

- Pour les **connexions en direct**, Bridge est détecté automatiquement dans le cadre du processus de publication de source de données ou de connexion virtuelle. La prise en charge des connexions en direct est activée via la mise en pool.
    
    **En savoir plus sur les sources de données :** les utilisateurs voient l’option de publier la source de données avec une connexion en direct pendant le processus de publication. Cette option est disponible lorsque les connexions en direct sont prises en charge pour les bases de données relationnelles ou cloud accessibles uniquement depuis le réseau.
    
    Une fois que l’utilisateur a publié la source de données, un client disponible dans le pool facilite les requêtes en direct. Rien de plus simple.
    
    Pour démarrer, les utilisateurs publient une source de données sur Tableau Cloud et sélectionnent l’option de maintien d’une connexion en direct. Sinon, publiez un classeur, puis spécifiez une connexion en direct. Pour plus d’informations sur la publication de sources de données, consultez [Publier une source de données Bridge avec une connexion en direct](https://help.tableau.com/current/online/fr-fr/to_bridge_livequery.htm).
    
    **Remarque :** si vous publiez une source de données qui se connecte à une base de données cloud privée, suivez les étapes décrites dans [Publier des sources de données cloud privées](https://help.tableau.com/current/online/fr-fr/to_bridge_vpc.htm) afin d’utiliser Bridge pour faciliter les tâches d’actualisation des données.
- Pour les **connexions d’extrait**, les utilisateurs peuvent configurer des programmes d’actualisation pour les sources de données ou les connexions virtuelles. Pour plus d’informations, consultez [Configurer une programmation d’actualisation Bridge](https://help.tableau.com/current/online/fr-fr/to_sync_schedule.htm).
    
    **Remarque :** si vous publiez une source de données qui se connecte à une base de données cloud privée, suivez les étapes décrites dans [Configurer des programmations pour les sources de données cloud privées](https://help.tableau.com/current/online/fr-fr/to_bridge_vpc.htm) afin d’utiliser les programmations d’actualisations facilitées par Bridge.