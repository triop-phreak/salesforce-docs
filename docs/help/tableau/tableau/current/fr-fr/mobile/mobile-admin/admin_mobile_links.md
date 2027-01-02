---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a096005c1a1c0599e9cad2630384de9c8f1c6d45f762d61f47d9b6f882c6cec7
title: Contrôler les liens ciblés pour Tableau Mobile
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/mobile/mobile-admin/admin_mobile_links.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/fr-fr/admin_mobile_links.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a49f4722279130dabb1f3e68abb3e0cea52d0748e2df8ea190835f99f7554209
description: Les liens vers les vues et les métriques s’ouvrent dans Tableau Mobile, si les liens ciblés sont activés
---
[Passer au contenu principal](#main-content)

# Contrôler les liens ciblés pour Tableau Mobile

Les liens vers les vues et les métriques s’ouvrent dans Tableau Mobile, si les liens ciblés sont activés. Lorsque les utilisateurs sélectionnent des liens vers ces types de contenu, les liens s’ouvrent soit directement dans l’application, soit dans un navigateur Web avec redirection automatique vers l’application.

Notez que si les liens vers les vues (les feuilles ou les tableaux de bord individuels au sein d’un classeur) s’ouvrent dans Tableau Mobile, les liens vers l’intégralité des classeurs ou des projets ne s’ouvrent pas dans l’application. Pour une vue d’ensemble des types de contenu dans Tableau, consultez [Visite guidée de votre site Tableau](https://help.tableau.com/current/pro/desktop/fr-fr/navigating.htm).

## Désactiver les liens ciblés vers Tableau Mobile

Par défaut, les liens ciblés sont activés. Si vous désactivez les liens ciblés, les liens s’ouvrent dans un navigateur Web au lieu de Tableau Mobile.

Pour désactiver les liens ciblés, entrez ce qui suit dans l’interface en ligne de commande de Tableau Services Manager :

`tsm configuration set -k mobile.deep_linking.on_prem.enabled -v false`

Pour plus d’informations, consultez [Options TSM configuration set](https://help.tableau.com/current/server/fr-fr/cli_configuration-set_tsm.htm#mobile_link).

## Différences dans le comportement des liens ciblés

Lorsqu’un utilisateur tente d’ouvrir un lien vers une vue ou une métrique dans Tableau Mobile, le comportement dépend des éléments suivants :

- Version de Tableau à laquelle le lien réfère
- Type d’appareil mobile utilisé
- Source du lien :

- Copié depuis la barre d’adresses du navigateur  
    ou
- Généré par des abonnements, des alertes ou la boîte de dialogue de partage. Pour plus d’informations sur ces fonctionnalités, consultez [Créer un abonnement à une vue ou à un classeur](https://help.tableau.com/current/pro/desktop/fr-fr/subscribe_user.htm), [Envoyer des alertes basées sur les données](https://help.tableau.com/current/pro/desktop/fr-fr/data_alerts.htm) ou [Partager un contenu Web](https://help.tableau.com/current/pro/desktop/fr-fr/shareworkbooks.htm).

**Remarque :** les liens vers un contenu autre que des vues et des métriques s’ouvrent dans le navigateur, et non dans Tableau Mobile.

<table class="table--plain"><thead><tr><th>Version de Tableau</th><th>Appareil</th><th>Comportement</th></tr></thead><tbody><tr><td rowspan="2">Tableau Cloud</td><td>Android</td><td>Les liens vers les vues envoyées par des abonnements ou des alertes ou les liens copiés ou envoyés depuis la boîte de dialogue de partage s’ouvrent directement dans l’application.<p>Les liens vers les vues copiées depuis la barre d’adresses s’ouvrent dans le navigateur et redirigent vers l’application.</p><p>Les liens vers des métriques provenant de n’importe quelle source s’ouvrent dans l’application.</p></td></tr><tr><td>iOS</td><td>Les liens provenant d’abonnements, d’alertes ou de partages s’ouvrent directement dans l’application.<p>Les liens copiés depuis la barre d’adresses s’ouvrent directement dans l’application pour iOS 13 et versions ultérieures. Pour iOS 12 et versions antérieures, les liens s’ouvrent dans le navigateur et redirigent vers l’application.</p></td></tr><tr><td>Tableau Server</td><td>Android et iOS</td><td>Les liens provenant d’abonnements, d’alertes ou de partages et les liens copiés depuis la barre d’adresses s’ouvrent dans le navigateur et redirigent vers l’application.</td></tr></tbody></table>