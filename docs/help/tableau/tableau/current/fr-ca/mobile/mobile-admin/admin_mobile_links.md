---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d674cc0f6ca9edfbacb98d44bb679a56e22f77ebce48fda09709fe5fee36917
title: Contrôler les liens ciblés pour Tableau Mobile
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/mobile/mobile-admin/admin_mobile_links.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/fr-ca/admin_mobile_links.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9657b2351476ee8123bbb1c187c097e85b5af6dba43c1df59f995a041a965b5a
description: Les liens vers les vues et les métriques s’ouvrent dans Tableau Mobile, si les liens ciblés sont activés
---
[Passer au contenu principal](#main-content)

# Contrôler les liens ciblés pour Tableau Mobile

Les liens vers les vues et les métriques s’ouvrent dans Tableau Mobile, si les liens ciblés sont activés. Lorsque les utilisateurs sélectionnent des liens vers ces types de contenu, les liens s’ouvrent soit directement dans l’application, soit dans un navigateur Web avec redirection automatique vers l’application.

Notez que même si les liens vers les vues (les tableaux de bord individuels ou les feuilles d’un classeur) s’ouvrent dans Tableau Mobile, les liens vers des classeurs ou des projets entiers ne s’ouvrent pas dans l’application. Pour un aperçu des types de contenu dans Tableau, consultez [Visitez votre site Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/navigating.htm).

## Désactiver les liens ciblés vers Tableau Mobile

Par défaut, les liens ciblés sont activés. Si vous désactivez les liens ciblés, les liens s’ouvrent dans un navigateur Web au lieu de Tableau Mobile.

Pour désactiver les liens ciblés, entrez ce qui suit dans l’interface en ligne de commande de Tableau Services Manager:

`tsm configuration set -k mobile.deep_linking.on_prem.enabled -v false`

Consultez [Options TSM configuration set](https://help.tableau.com/current/server/fr-ca/cli_configuration-set_tsm.htm#mobile_link) pour plus d’informations.

## Différences dans le comportement des liens ciblés

Lorsqu’un utilisateur tente d’ouvrir un lien vers une vue ou une métrique dans Tableau Mobile, le comportement dépend des éléments suivants:

- Version de Tableau à laquelle le lien réfère
- Type d’appareil mobile utilisé
- La source du lien :

- Copié depuis la barre d’adresse du navigateur  
    ou
- Généré par les abonnements, les alertes ou la boîte de dialogue de partage. Pour plus d’informations sur ces fonctionnalités, consultez [Créer un abonnement à une vue ou à un classeur](https://help.tableau.com/current/pro/desktop/fr-ca/subscribe_user.htm), [Envoyer des alertes générées par les données](https://help.tableau.com/current/pro/desktop/fr-ca/data_alerts.htm) ou [Partager le contenu Web](https://help.tableau.com/current/pro/desktop/fr-ca/shareworkbooks.htm).

**Remarque:** les liens vers un contenu autre que des vues et des métriques s’ouvrent dans le navigateur, et non dans Tableau Mobile.

<table class="table--plain"><thead><tr><th>Version de Tableau</th><th>Appareil</th><th>Comportement</th></tr></thead><tbody><tr><td rowspan="2">Tableau Cloud</td><td>Android</td><td>Les liens vers les vues envoyées par les abonnements ou les alertes ou les liens copiés ou envoyés à partir de la boîte de dialogue de partage s’ouvrent directement dans l’application.<p>Les liens vers les vues copiées depuis la barre d’adresses s’ouvrent dans le navigateur et redirigent vers l’application.</p><p>Les liens vers des métriques provenant de n’importe quelle source s’ouvrent dans l’application.</p></td></tr><tr><td>iOS</td><td>Les liens provenant d’abonnements, d’alertes ou de partages s’ouvrent directement dans l’application.<p>Les liens copiés depuis la barre d’adresses s’ouvrent directement dans l’application pour iOS&nbsp;13 et versions ultérieures. Pour iOS&nbsp;12 et versions antérieures, les liens s’ouvrent dans le navigateur et redirigent vers l’application.</p></td></tr><tr><td>Tableau Server</td><td>Android et iOS</td><td>Les liens provenant d’abonnements, d’alertes ou de partages et les liens copiés depuis la barre d’adresses s’ouvrent dans le navigateur et redirigent vers l’application.</td></tr></tbody></table>