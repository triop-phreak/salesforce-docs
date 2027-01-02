---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca02faea6f4d10e2015ca2f44a52321538b11222ec2873ff82b0271fb2cea30f
title: Utiliser Tableau Bridge pour garder les données à jour
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/qs_refresh_local_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/qs_refresh_local_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30d3761252e457f40b7d8e50d9394b20d26aebbc0462658b040ff41cc17ea3ae
description: Use Tableau Bridge to keep data behind a firewall fresh in Tableau Cloud.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Utiliser Tableau Bridge pour garder les données à jour

Pour les sources de données ou les données de connexions virtuelles auxquelles Tableau Cloud ne peut pas accéder directement, vous pouvez utiliser Tableau Bridge pour garder les données à jour. Par exemple, utilisez Bridge lorsque votre source de données se connecte à des données hébergées derrière un pare-feu.

**Remarque :** Si une source de données se connecte à des données sous-jacentes hébergées dans le nuage et accessibles depuis l’Internet public, les connexions s’exécutent directement depuis Tableau Cloud.

## Présentation de Bridge

Tableau Bridge est un logiciel client qui s’exécute sur un ordinateur de votre réseau. Le client travaille avec Tableau Cloud pour garder à jour les sources de données qui se connectent aux données de réseau privé auxquelles Tableau Cloud ne peut accéder directement. Les données de réseau privé incluent les données locales et les données dans le nuage.

## Fonctionnement

Tableau Bridge sert de canal entre les données de réseau privé, par exemple des fichiers Excel et des données SQL Server, et Tableau Cloud. Le client communique avec Tableau Cloud via une connexion sortante chiffrée pour activer la connectivité entre les données derrière un pare-feu et votre site Tableau Cloud.

![montre la connectivité entre les données derrière un pare-feu et Tableau Cloud](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/bridge_basic_overview_cloud2_sz.png)

Pour plus d’informations sur la façon dont Bridge communique avec Tableau Cloud, consultez [Sécurité de Tableau Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_security.htm).

## Qui peut l’utiliser

Bien que tout utilisateur autorisé de Tableau Cloud puisse utiliser Bridge, Bridge est optimisé pour les utilisateurs qui exécutent les fonctions suivantes dans une entreprise: administrateurs de site et propriétaire de sources de données.

Les **administrateurs de site**, ou les utilisateurs dotés du rôle Administrateur de site ou Administrateur de site - Creator sur Tableau Cloud, installent et gèrent les clients Bridge. Pour plus d’informations, consultez [Planifier votre déploiement Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_scale.htm).

Les **propriétaires de contenu**, ou les utilisateurs qui ont le rôle Creator ou Explorer (peut publier) sur Tableau Cloud, publient et gèrent généralement leur propre contenu. Les propriétaires de contenu utilisent Bridge pour faciliter les connexions en direct et les connexions aux extraits entre Tableau Cloud et les données de réseau privé.

- Pour les **connexions en direct**, Bridge est détecté automatiquement dans le cadre du processus de publication de la source de données ou de la connexion virtuelle. La prise en charge des connexions en direct est activée via la mise en pool.
    
    **En savoir plus sur les sources de données :** les utilisateurs voient la possibilité de publier la source de données avec une connexion en direct pendant le processus de publication. Cette option est disponible lorsque les connexions en direct sont prises en charge pour les bases de données relationnelles ou dans le nuage accessibles uniquement depuis le réseau.
    
    Une fois que l’utilisateur a publié la source de données, un client disponible dans le pool facilite les requêtes en direct. Rien de plus simple.
    
    Pour démarrer, les utilisateurs publient une source de données sur Tableau Cloud et sélectionnent l’option de maintien d’une connexion en direct. Vous pouvez également publier un classeur, et puis spécifier une connexion en direct. Pour plus d’informations sur la publication de sources de données, consultez [Publier une source de données Bridge avec une connexion en direct](https://help.tableau.com/current/online/fr-ca/to_bridge_livequery.htm).
    
    **Remarque :** Si vous publiez une source de données qui se connecte à une base de données dans le nuage privée, suivez les étapes décrites dans [Publier des sources de données dans le nuage privées](https://help.tableau.com/current/online/fr-ca/to_bridge_vpc.htm) afin d’utiliser Bridge pour faciliter les tâches d’actualisation des données.
- Pour les **connexions d’extrait**, les utilisateurs peuvent configurer des programmes d’actualisation pour les sources de données ou les connexions virtuelles. Pour plus d’informations, consultez [Configurer une programmation d’actualisation Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_schedule.htm).
    
    **Remarque :** Si vous publiez une source de données qui se connecte à une base de données dans le nuage privée, suivez les étapes décrites dans [Configurer des programmations pour les sources de données dans le nuage privées](https://help.tableau.com/current/online/fr-ca/to_bridge_vpc.htm) afin d’utiliser les programmations d’actualisations facilitées par Bridge.