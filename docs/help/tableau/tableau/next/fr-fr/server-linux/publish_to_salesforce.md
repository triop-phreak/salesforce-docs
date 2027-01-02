---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 70498d2f88da7ce964437aa8c89e338f13c620a2d753f63221ad57ac38b629c5
title: Publier des vues sur Salesforce
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/publish_to_salesforce.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/publish_to_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 81314b28697f25109bf4c9e51d9cae98ae6938df151767324333c92bb4691195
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
  
![Boîte de dialogue Publier sur Salesforce affichant la liste des applications parmi lesquelles vous pouvez choisir.](/tableau/next/fr-fr/server-linux/fr-fr/Img/publish-to-salesforce-dialog.png)  
9. Cliquez sur Publier.

## Qui peut voir la vue publiée dans Salesforce ?

Lorsque vous publiez une vue sur Salesforce, toute personne ayant accès à l’application CRM Analytics ou à la page Lightning sélectionnée peut voir que le contenu existe. Cependant, seules les personnes connectées avec des autorisations Tableau existantes peuvent voir la vue.