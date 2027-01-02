---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bce5f8c9b43cf3e4adc2120ad95ba967ceca6ca41a00b1b1c4f4433ffcd3a0d4
title: Ressources développeur
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/dev_resources.md
canonical_url: https://help.tableau.com/current/online/fr-fr/dev_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f841fcf8526e7d77c15f35bac0d669ccf1f66487b8d6430fbd3d844023f1c74
description: Overview of developer resources like the JavaScript API, REST API, and Developer Portal.
---
[Passer au contenu principal](#main-content)

# Ressources développeur

Le [Portail des développeurs Tableau](https://www.tableau.com/fr-fr/developer) est la référence en matière d’extension et d’automatisation de Tableau. Il donne accès aux rubriques suivantes :

- **JavaScript API** : Intégrez les vues Tableau dans vos propres applications Web.
- **API REST de Tableau Cloud Manager** : administrez et configurez de manière centralisée plusieurs sites Tableau Cloud et leurs utilisateurs au niveau du locataire.
- **API REST de Tableau** : gérez la mise en service, les autorisations et la publication sur Tableau Server ou Tableau Cloud via HTTP. REST API vous permet d’accéder aux fonctionnalités derrière les sources de données, les projets, les classeurs, les sites utilisateur et les sites. Vous pouvez utiliser cet accès pour créer des applications personnalisées ou des scripts d’interactions avec les ressources du serveur.
- **Tableau SDK** : utilisez C, C++, Java ou Python pour créer des extraits à partir de données puis publier vos extraits.
- **API Metadata de Tableau** : Utilisez GraphQL pour découvrir et interroger le contenu Tableau ainsi que les ressources externes et les métadonnées associées.
- **Connecteur de données Web**—Créez une connexion Tableau dans JavaScript vers quasiment toute donnée accessible sur HTTP. Cela peut inclure les services Web internes, les données JSON, les données XML, les REST API et de nombreuses autres sources.
- Connecteur ODBC—Créez une connexion à l’aide de ODBC (Open Database Connectivity), qui est un protocole d’accès aux données pris en charge par une large gamme de sources de données. Dans Tableau Desktop, vous pouvez vous connecter à toute source compatible avec ODBC en utilisant le connecteur ODBC intégré.

Outre ces ressources, vous pouvez obtenir une documentation complète et des exemples, et collaborer avec la communauté des développeurs Tableau.

### **Remarques pour les utilisateurs de Tableau Cloud**

- Lorsque vous passez des appels REST API vers Tableau Cloud, vous devez utiliser l’URL de l’instance sur laquelle se trouve votre site. Par exemple, https://10ay.online.tableau.com/
    
    Pour plus d’informations, voir **Spécifier des ressources pour Tableau Cloud** sous [Utilisation d’URI pour spécifier des ressources](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_concepts_fundamentals.htm#using_uris_for_resources).
- Les méthodes fournies dans Tableau REST API ne s’appliquent pas toutes à Tableau Cloud. Pour plus d’informations, voir la liste d’API par catégorie dans [Référence API](https://help.tableau.com/current/api/rest_api/fr-fr/help.htm#REST/rest_api_ref.htm).

[Accéder à la communauté des développeurs](https://community.tableau.com/s/topic/0TO4T000000QF8eWAG/developers)