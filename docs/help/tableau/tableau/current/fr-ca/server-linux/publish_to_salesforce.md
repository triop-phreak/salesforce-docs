---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f2d3e5f79ba17b80f0054e81af0de93178e472b167aa03371a813dbdd3a1d5c6
title: Publier des vues sur Salesforce
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/publish_to_salesforce.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/publish_to_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c26e4766098813df21f01aee129362bb87094a5be7e8abce0acff8f91d6609bb
description: Publish Tableau views to a Salesforce CRM Analytics app or Lightning page.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Publier des vues sur Salesforce

Apportez vos vues de Tableau Cloud ou de Tableau Server directement dans votre écosystème Salesforce en publiant des vues dans une application CRM Analytics ou une page Salesforce Lightning.

Pour en savoir plus, consultez [Publier du contenu Tableau sur Salesforce Analytics](https://help.salesforce.com/s/articleView?id=sf.bi_publish_tableau_online.htm&language=fr_ca&type=5) dans l’aide de Salesforce.

## Conditions préalables

Consultez une liste complète de [conditions préalables](https://help.salesforce.com/s/articleView?id=sf.bi_tableauviews_setup_prereq.htm&type=5) dans l’aide de Salesforce, y compris les licences requises, la configuration du compte et les autorisations.

## Publier une vue sur Salesforce

Sélectionnez une ou plusieurs vues, y compris des tableaux de bord, des feuilles et des récits. Ensuite, choisissez une destination dans une liste d’applications CRM Analytics auxquelles vous avez accès pour modifier ou gérer.

1. Sélectionnez la vue que vous souhaitez publier sur Salesforce.

**Remarque :** vous pouvez sélectionner un maximum de 25 vues à la fois à publier sur Salesforce.

3. Pour Actions, sélectionnez Publier sur Salesforce.
4. Sélectionnez les informations d’identification Salesforce que vous souhaitez utiliser pour la publication.
5. Sélectionnez la application de destination sur laquelle vous souhaitez publier. Vous ne pouvez voir que les applications que vous pouvez modifier ou gérer avec l’utilisateur Salesforce connecté.
  
![Boîte de dialogue Publier sur Salesforce affichant la liste des applications que vous pouvez choisir.](/tableau/current/fr-ca/server-linux/fr-ca/Img/publish-to-salesforce-dialog.png)  
9. Cliquez sur Publier.

## Qui peut voir la vue publiée dans Salesforce?

Lorsque vous publiez une vue sur Salesforce, toute personne ayant accès à l’application CRM Analytics ou à la page Lightning sélectionnée peut voir que le contenu existe. Cependant, seules les personnes connectées avec des autorisations Tableau existantes peuvent voir la vue.