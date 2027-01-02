---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6bfbd0a49530671d19897a17452b23898e53259209d0f24cc795d23abd91c645
title: Publier des vues sur Salesforce
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/publish_to_salesforce.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/publish_to_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87ca62baf98ba6c73efa48bdb3fb5d4039925815025021075b65e35121a1e057
description: Publish Tableau views to a Salesforce CRM Analytics app or Lightning page.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Publier des vues sur Salesforce

Intégrez vos vues depuis Tableau Cloud ou Tableau Server directement dans votre écosystème Salesforce en publiant des vues dans une application CRM Analytics ou une page Salesforce Lightning.

Pour plus d’informations, voir [Publication de contenus Tableau dans CRM Analytics](https://help.salesforce.com/s/articleView?id=sf.bi_publish_tableau_online.htm&language=en_US&type=5) dans l’aide de Salesforce.

## Conditions préalables

Vous pouvez consulter une liste complète de [conditions préalables](https://help.salesforce.com/s/articleView?id=sf.bi_tableauviews_setup_prereq.htm&type=5) dans l’aide de Salesforce, y compris les licences requises, la configuration du compte et les autorisations.

## Publier une vue sur Salesforce

Sélectionnez une ou plusieurs vues, y compris des tableaux de bord, des feuilles et des histoires. Ensuite, choisissez une destination dans une liste d’applications CRM Analytics que vous êtes autorisé à modifier ou à gérer.

1. Sélectionnez la vue que vous souhaitez publier sur Salesforce.

**Remarque** : vous pouvez sélectionner un maximum de 25 vues à la fois à publier sur Salesforce.

3. Dans Actions, sélectionnez Publier sur Salesforce.
4. Sélectionnez les informations d’identification Salesforce que vous souhaitez utiliser pour la publication.
5. Sélectionnez la destination vers laquelle vous souhaitez publier. Vous ne pouvez voir que les applications que vous pouvez modifier ou gérer avec l’utilisateur Salesforce connecté.
  
![Boîte de dialogue Publier sur Salesforce affichant la liste des applications parmi lesquelles vous pouvez choisir.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/publish-to-salesforce-dialog.png)  
9. Cliquez sur Publier.

## Qui peut voir la vue publiée dans Salesforce ?

Lorsque vous publiez une vue sur Salesforce, toute personne ayant accès à l’application CRM Analytics ou à la page Lightning sélectionnée peut voir que le contenu existe. Cependant, seules les personnes connectées avec des autorisations Tableau existantes peuvent voir la vue.