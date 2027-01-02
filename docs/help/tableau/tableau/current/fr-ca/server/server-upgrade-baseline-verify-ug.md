---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f65ddc2ad972ec6ed24c9d44874ce89ace854a3ec765c04fe71ef08bba1cb73d
title: Vérifier la mise à niveau de Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/server-upgrade-baseline-verify-ug.md
canonical_url: https://help.tableau.com/current/server/fr-ca/server-upgrade-baseline-verify-ug.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9560eda49d264a212ed7f14ee0d393380aaf7d0a39a7a135fcd6560bd0be91ac
description: Verify that a Tableau Server upgrade was successful.
---
[Passer au contenu principal](#main-content)

# Vérifier la mise à niveau de Tableau Server

Parcourez les sections de cette rubrique pour vérifier si la mise à niveau du serveur s’est correctement déroulée.

## Vérifier les processus de service de Tableau

Démarrez votre processus de vérification en vous connectant à TSM avec la ligne de commande et en vérifiant l’état des processus Tableau Server.

1. Ouvrez une nouvelle invite de commande en tant qu’utilisateur doté d’accès administrateur.
    
    Pour plus d’informations sur l’utilisation de la ligne de commande tsm, consultez [Utilisation de l’interface en ligne de commande tsm](https://help.tableau.com/current/server/fr-ca/tsm.htm#Using).
2. Exécutez la commande suivante pour afficher l’état de tous les processus Tableau Server : `tsm status -v.`

**Que se passe-t-il si une erreur de refus d’accès s’affiche lorsque je tente d’exécuter des commandes TSM?**

Vérifiez que le groupe que vous utilisez appartient au groupe Administrateurs locaux sur l’ordinateur Windows sur lequel vous installez Tableau Server.

## Vérifier les paramètres globaux de TSM

Dans le cadre de la préparation de la mise à niveau, vous devez avoir pris des captures d’écran des paramètres d’interface utilisateur Web TSM. [Se connecter à l’interface utilisateur Web Tableau Services Manager](https://help.tableau.com/current/server/fr-ca/sign_in_tsm.htm)et comparez les paramètres avec les captures d’écran.

## Activer les abonnements et les programmations

1. [Se connecter à la zone d’administration de Tableau Server](https://help.tableau.com/current/server/fr-ca/sign_in_server_admin.htm) en tant qu’administrateur Tableau Server.
2. Accédez à la page Programmations à l’échelle du serveur :
    
    - Sur une installation Tableau Server monosite (par défaut), cliquez sur Programmations dans le volet gauche.
    - Sur une installation Tableau Server contenant plus d’un site, cliquez sur Gérer tous les sites dans le menu déroulant en haut du volet gauche, puis cliquez sur Programmations.
3. Dans la page Programmations, cliquez sur Tout sélectionner.
4. Dans le menu Actions, sélectionnez Activer, puis cliquez sur Activer dans l’invite résultante.

## Vérifier l’accès utilisateur

Avec un compte utilisateur, connectez-vous à Tableau Server avec Tableau Desktop et un navigateur.

Si Tableau Server est disponible depuis l’extérieur de votre entreprise, vérifiez la connectivité à partir d’Internet.

Si votre entreprise prend en charge la connectivité mobile vers Tableau Server, connectez-vous au serveur avec un appareil mobile.

Si vous utilisez OAuth et que vous ne pouvez pas vous connecter depuis Tableau Desktop, confirmez que le fichier `net.properties` n’a pas besoin d’être mis à jour. Pour plus d’informations, consultez [Personnalisation du proxy](https://help.tableau.com/current/server/fr-ca/server-upgrade-prepare-gather-config.htm#JREProxy).

## Affichage des classeurs publiés

Avec un compte utilisateur, connectez-vous à Tableau Server et parcourez les classeurs publiés. Ouvrez des classeurs pour les afficher dans un navigateur

## Vérifier la publication de classeurs et de sources de données

À l’aide d’un compte doté d’une licence Creator, vérifiez la fonctionnalité de création Web pour vous connecter aux données et pour créer et publier des classeurs et des sources de données :

- [Se connecter à des données sur le Web](https://help.tableau.com/current/pro/desktop/fr-ca/creator_connect.htm)
- [Publier une source de données sur le Web](https://help.tableau.com/current/pro/desktop/fr-ca/publish_datasource_on_web.htm)
- [Téléverser des classeurs sur un site Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/upload.htm)

## Vérifier Tableau Prep Builder

Si votre entreprise exécute Tableau Prep Builder, vérifiez que vous pouvez vous connecter aux données, ouvrir un flux et effectuer d’autres tâches Prep. Consultez [Tableau Prep : Se connecter aux données](https://help.tableau.com/current/prep/fr-ca/prep_connect.htm).

## Vérifier le nombre d’objets Tableau

Dans le cadre de la préparation de la mise à niveau, vous devez avoir noté le nombre de projets, de classeurs, de vues, de sources de données, d’utilisateurs et de groupes inclus dans votre déploiement. Vérifiez que tous les objets apparaissent toujours.

[Se connecter à la zone d’administration de Tableau Server](https://help.tableau.com/current/server/fr-ca/sign_in_server_admin.htm) en tant qu’administrateur Tableau Server.

- Vérifier le nombre de projets, de classeurs, de vues et de sources de données
- Vérifier le nombre d’utilisateurs et de groupes

## Vérifier la fonctionnalité de l’API

Si votre entreprise a déployé ou développé des contenus avec l’API Tableau, vérifiez qu’ils sont opérationnels.

### API REST

Vérifiez l’accès et l’authentification de l’API REST en exécutant l’exemple cURL depuis [Tutoriel de prise en main : Introduction et configuration :](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_get_started_tutorial_intro.htm)

`curl "https://MY-SERVER/api/3.8/auth/signin" -X POST -d @signin.xml`

Contenu de signin.xml :

<tsRequest>
  <personalAccessTokenName="MY\_PAT\_NAME" 
	<credentials name="username" password="password" >
	 <site contentUrl="MarketingSite" />
  </credentials>
</tsRequest>

Exemple de réponse :

<tsResponse version-and-namespace-settings>
  <credentials token="12ab34cd56ef78ab90cd12ef34ab56cd">
	<site id="9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d"
	contentUrl="MarketingSite"/>
  </credentials>
</tsResponse>

### Test de compatibilité

Pour d’autres fonctionnalités développées, effectuez des tests de compatibilité pour vérifier que la version mise à niveau de Tableau Server fonctionne comme prévu avec vos solutions existantes :

- Extensions de tableau de bord
- API JavaScript pour Tableau intégré
- Connecteurs (connecteur de données Web, Tacos)

Accédez à [Nettoyage après la mise à niveau](https://help.tableau.com/current/server/fr-ca/server-upgrade-baseline-post-ug-cleanup.htm).