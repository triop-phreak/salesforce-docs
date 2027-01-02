---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e1bf835773f1370940ca757ddde1bbceb9e6e4f45b81dac99d87b9c1f862797
title: Test de la mise à niveau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/sug_test.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/sug_test.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2b9408900ebb81d5cc07ab689eb46f3b166ec5c519c512eb38025af5bfa9c56
description: Test a Tableau Server upgrade in a test environment.
---
[Passer au contenu principal](#main-content)

# Test de la mise à niveau

La meilleure façon de mesurer l’impact d’une mise à niveau Tableau Server sur votre environnement actuel consiste à la tester. Savoir comment une mise à jour affectera vos utilisateurs et votre serveur vous aide à planifier et à communiquer avant la mise à niveau réelle, évitant ainsi de prendre les utilisateurs de court.

Si vous disposez d’un environnement de test Tableau Server, cette configuration est idéale pour tester la mise à niveau.

Nous recommandons la séquence suivante pour tester une mise à niveau de Tableau Server  :

1. [Préparer un environnement de test](#create-test-environment)
2. [Mettre à niveau l’environnement de test](#upgrade-test-environment)
3. [Confirmer le fonctionnement de la fonctionnalité existante](#confirm-existing-functionality)
4. [Tests des performances et d’acceptation des utilisateurs](#Performance-and-user-acceptance-testing)
5. [Test des nouvelles fonctionnalités](#test-new-features)
6. [Communiquer à propos de la mise à niveau](#communicate)

## Préparer un environnement de test

Pour démarrer, créez un environnement de test qui reflète le plus possible votre environnement de production. Plus votre environnement de test est proche de l’environnement réel que vous allez mettre à niveau, plus vous aurez une représentation précise de l’impact de la mise à niveau. Ceci comprend du matériel et des systèmes d’exploitation identiques ou similaires, ainsi que les mêmes options d’authentification et accès au réseau.

Une fois que vous avez préparé une machine virtuelle ou un ordinateur de test , suivez les étapes ci-dessous pour créer un environnement de test.

1. Dans l’environnement de production existant, créez une sauvegarde de Tableau Server à l’aide de la commande `[tsm maintenance backup](https://help.tableau.com/current/server-linux/fr-ca/cli_maintenance_tsm.htm#tsm)`.
    
    Pour plus d’informations, consultez [Création d’une sauvegarde avant mise à niveau](https://help.tableau.com/current/server-linux/fr-ca/db_backup.htm#Creating2).
2. Dans votre environnement de test, installez une copie de la même version de Tableau Server que celle dans votre environnement de production.
    
    **Remarque :** vous pouvez télécharger le programme d’installation de votre version actuelle depuis l’[Autre site de téléchargement](http://www.tableau.com/fr-ca/support/esdalt).
3. Restaurez vos données de base de données existantes à l’aide de la commande `[tsm maintenance restore](https://help.tableau.com/current/server-linux/fr-ca/cli_maintenance_tsm.htm#tsm3)`.
    
    Pour plus d’informations, consultez [Restaurer à partir d’une sauvegarde](https://help.tableau.com/current/server-linux/fr-ca/db_restore.htm).
4. Répliquez manuellement votre configuration Tableau Server existante.
    
    Vous devez configurer manuellement certains aspects de votre environnement. En effet, lorsque vous restaurez la base de données Tableau, elle n’inclut pas les détails de configuration et des personnalisations.

## Mettre à niveau l’environnement de test

Suivez les étapes appropriées pour mettre à niveau l’environnement de test :

- [Mise à niveau de Tableau Server (Linux)](https://help.tableau.com/current/server-linux/fr-ca/sug_plan.htm)

## Vérifiez que tout fonctionne normalement.

Une fois que la nouvelle version de Tableau Server est installée et configurée dans votre environnement de test, vous êtes prêt à la tester. Vous devriez tester es fonctionnalités de base, ainsi que les aspects spéciaux du serveur sur lesquels repose votre entreprise. Par exemple, si vous disposez d’abonnements clés dont votre entreprise a un besoin crucial, assurez-vous de les tester.

Domaines à envisager de tester :

- **Processus du serveur**. Connectez-vous à Tableau Server en tant qu’un administrateur de serveur, puis ouvrez la page État du serveur pour confirmer que tous les services et processus s’exécutent comme prévu (y compris sur tous les nœuds supplémentaires s’il s’agit d’une installation distribuée).
- **Accès utilisateur**. Confirmez que les utilisateurs Tableau Server peuvent se connecter. Testez votre processus normal de connexion des utilisateurs. Demandez à quelques-un des vos utilisateurs de prendre part au test pour s’assurer qu’ils parviennent à se connecter comme prévu et qu’ils voient le même contenu que s’ils avaient accès à votre environnement de production.
- **Publication de classeurs et de sources de données**. Demandez aux utilisateurs de publier et d’afficher des classeurs et des sources de données de Tableau Desktop pour vous assurer que tout fonctionne normalement.
- **Affichage de classeurs publiés**. Demandez aux utilisateurs qui sont familiers avec le contenu d’essayer d’afficher des classeurs publiés pour vous assurer qu’ils apparaissent comme prévu. Testez les vues intégrées dans les pages Web (par exemple, dans les pages SharePoint).
- **Abonnements et actualisations d’extraits**. Exécutez manuellement certaines actualisations d’extraits pour vérifier qu’elles se sont correctement déroulées. Exécutez certaines actualisations d’extraits clé pour vérifier qu’elles se sont terminées comme prévu.
- **Autorisations**. Confirmez que les autorisations sont toujours définies comme prévu pour les utilisateurs et le contenu.
- **Utilitaires de ligne de commande et API**. Le cas échéant, testez les utilitaires de ligne de commande (tsm et tabcmd) et l’accès au programme via les API.

## Tests des performances et d’acceptation des utilisateurs

Utilisez des outils tels que Tabjolt, Replayer et Scout pour effectuer un test des performances et d’acceptation des utilisateurs dans votre environnement de test. Pour plus d’informations sur ces outils et d’autres outils de test des performances, consultez [Outils de surveillance des performances](https://help.tableau.com/current/server-linux/fr-ca/perf_resources.htm).

## Test des nouvelles fonctionnalités

Prenez connaissance des nouvelles fonctionnalités que propose la version vers laquelle vous mettez à niveau et vérifiez si de nouvelles fonctionnalités ont été ajoutées entre votre version actuelle et la nouvelle. Cherchez comment aider vos utilisateurs à comprendre les avantages qu’elles présentent pour votre environnement.

Pour plus d’informations sur ces nouvelles fonctionnalités, consultez [Notes de version de Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/whatsnew_server.htm)..

## Communiquer à propos de la mise à niveau

La meilleure manière de faire une mise à niveau en douceur consiste à indiquer à votre entreprise que la mise à niveau va avoir lieu et comment elle pourrait les affecter. Si des utilisateurs vous ont aidé avec les tests, profitez de leur expérience en leur demandant de communiquer les modifications qu’ils ont constatées pendant les tests. Vous pouvez également fournir un accès utilisateur à l’environnement de test s’il y a des personnes clés qui devraient voir la version mise à niveau avant la mise à niveau réelle.