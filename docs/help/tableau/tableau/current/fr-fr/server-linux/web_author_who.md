---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c50905f23a45abc9cf5712b7ff68ecd49c36907cc21ff6c30c563b2171a62e36
title: Définir des accès Modification Web, Enregistrement et Téléchargement pour le contenu
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/web_author_who.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/web_author_who.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec648d96a38bb1a446252d565de64a9d94ee1eb41c88d4da9a0a406b65a0295c
description: Control whether users can edit, save, and download content on a Tableau site with permissions and site roles.
---
[Passer au contenu principal](#main-content)

# Définir des accès Modification Web, Enregistrement et Téléchargement pour le contenu

Si vous activez la fonction de création Web sur votre site, vous pouvez configurer de manière plus précise quels utilisateurs du site ont accès à cette fonction.En utilisant des rôles sur le site et des règles d’autorisation au niveau du contenu, vous pouvez accorder ou refuser des fonctionnalités Modification Web, Enregistrer ou Télécharger sur les projets, les classeurs et les sources de données.

**Remarque :** ce document s’applique à utiliser l’expression _Modification sur le Web_ pour spécifier le nom de la fonctionnalité dans les règles d’autorisation, et _Création Web_ pour désigner la fonction générale de création et de modification des classeurs sur le serveur.Vous pouvez par contre constater que ces deux expressions sont utilisées de manière interchangeable.

## Pourquoi autoriser les utilisateurs à travailler directement sur le site

En tant qu’administrateur, il se peut que vous soyez initialement sceptique pour ce qui est d’autoriser les utilisateurs à remplir un site avec du contenu. Toutefois, avec quelques commandes, vous pouvez limiter les emplacements concernés, tout en procurant, à vous-même et à vos utilisateurs, les avantages importants liés à une gestion centralisée du contenu.

### Avantages et inconvénients de la création Web

Pour les publicateurs et les utilisateurs professionnels, voici quelques avantages de la création Web :

- Elle fournit aux équipes d’analystes qui travaillent en collaboration un emplacement central où fournir des données.
- Elle permet aux utilisateurs ne possédant pas Tableau Desktop de se connecter à des sources de données et de créer des classeurs.
- Elle permet aux utilisateurs d’accéder à un contenu lorsqu’ils ne sont pas à leur ordinateur Tableau Desktop ou sur un VPN, que ce soit sur un ordinateur ou un appareil portable.
- Elle fournit un cadre de travail qui permet de générer des rapports Tableau cohérents. Avec la mise à disposition des modèles de classeurs sur le site, les analystes peuvent télécharger ou créer de nouveaux classeurs dont les connexions de données, le branding et les mises en forme sont déjà en place.

Les administrateurs peuvent en retirer les avantages suivants :

- Moins de déploiements Tableau Desktop à gérer et à prendre en charge.
- Moins d’ordinateurs sur lesquels installer les pilotes de base de données.
- Fonctionnalité de gestion du contenu.
- Une surveillance plus précise de ce que les utilisateurs font avec Tableau.

Voici quelques inconvénients de la modification Web :

- Pour les analystes, la fonctionnalité de modification sur le Web n’est pas aussi complète que dans Tableau Desktop (même si elle continue à évoluer vers cette parité).
- Pour les administrateurs, un plus grand nombre de personnes travaillant sur le serveur peut signifier une mise à niveau des systèmes.
- Sans la publication de directives, il peut se produire une prolifération du contenu sur le site.  
    Ce phénomène peut dérouter les personnes qui s’appuient sur des tableaux de bord et des sources de données Tableau publiés, mais également dégrader les performances du serveur et la qualité des données, avec un risque potentiel pour la sécurité des données.

## Gestion des autorisations pour aider les utilisateurs à éviter la prolifération de contenu

Pour aider les utilisateurs à éviter la prolifération de contenu sur le site, de nombreux administrateurs Tableau utilisent des projets pour autoriser divers niveaux d’accès au contenu.Par exemple, un projet peut être configuré de manière à autoriser tous les utilisateurs à modifier et enregistrer les classeurs. Un autre peut autoriser les publicateurs approuvés uniquement à enregistrer un nouveau contenu.

Pour avoir une idée plus précise de ce mode de fonctionnement, consultez les ressources suivantes :

- [Configurer les projets, les groupes, les ensembles de groupes et les autorisations pour le libre-service géré](https://help.tableau.com/current/server-linux/fr-fr/projects_data_gov.htm)
- [Governed Self-Service at Scale](https://www.tableau.com/fr-fr/learn/whitepapers/governed-self-service-analytics-scale "Consultez un livre blanc décrivant un environnement de serveur en libre service gouverné"), un livre blanc Tableau par Rupali Jain.  
    Pour afficher le PDF, vous devrez peut-être fournir vos informations d’identification pour le site Web de Tableau.Ce sont les mêmes informations que vous utilisez pour l’accès aux forums de la communauté ou pour la soumission de cas de support.

## Coordonner les fonctionnalités de modification et d’enregistrement avec les rôles sur le site pour le niveau d’accès approprié

Pour modifier, enregistrer et télécharger des classeurs, les utilisateurs doivent posséder un rôle sur le site qui autorise ces actions, ainsi que les fonctionnalités (définies dans les règles d’autorisations) qui accordent ou refusent l’accès lié à la modification.

### Accès des rôles sur le site

- Lorsque les autorisations appropriées sont configurées au niveau du contenu, le rôle sur le site Creator ou Explorer (Peut publier) offre à la fois les fonctions Enregistrer (remplacer) et Enregistrer sous/télécharger.
    
    Notez que **Fichier > Enregistrer** n’est disponible que pour le propriétaire du classeur.Lorsque la capacité d’autorisation **Enregistrer** a été accordée au niveau du projet et du classeur, un utilisateur non propriétaire peut écraser le classeur existant dans la création Web en sélectionnant **Fichier > Enregistrer sous** et en utilisant le même nom de classeur.Cela remplace le contenu existant et ils en deviennent les propriétaires et obtiennent un accès complet au contenu.
- Le rôle sur le site Explorer peut se voir attribuer les fonctions **Modification sur le Web** et **Enregistrer sous/télécharger**, mais il ne pourra pas enregistrer (ni remplacer les modifications existantes, ni enregistrer les modifications apportées à un nouveau classeur).

Pour pour plus d’informations, consultez [Modification sur le Web et création Web](https://help.tableau.com/current/server-linux/fr-fr/permissions.htm#webauthor).