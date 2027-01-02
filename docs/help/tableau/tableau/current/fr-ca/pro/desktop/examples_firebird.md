---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd057ff741a2b980791bef18f1b5bb06205a64e421a084fc6347a0a1b0fd9f31
title: Firebird 3
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_firebird.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_firebird.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 872c953ef3e5b2b25313c9e816430ca652ca0dfb55d17151675bbc4541d06b37
description: Connect Tableau to a Firebird 3 database and set up the data source.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Firebird 3

Cet article décrit comment connecter Tableau à une base de données Firebird et configurer la source de données.

**Remarque :** dans la version 2020.1, le connecteur Firebird 3 a remplacé le connecteur Firebird. Si vous utilisez une version antérieure de Tableau, allez à la page d’[Aide de Tableau](https://www.tableau.com/fr-ca/support/help) et sélectionnez la version dont vous avez besoin dans la liste déroulante à gauche. Cherchez ensuite « Firebird » pour trouver des informations sur ce connecteur.

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- Nom du serveur qui héberge la base de données à laquelle vous souhaitez vous connecter
- Emplacement de la base de données
- Nom d’utilisateur et mot de passe

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Firebird 3. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Entrez le nom du serveur qui héberge la base de données.
    2. Saisissez la base de données ou accédez à son emplacement.
    3. Entrez votre nom d’utilisateur et votre mot de passe, puis sélectionnez Se connecter.
        
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur réseau ou votre administrateur de base de données pour une aide supplémentaire.
2. Sur la page Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Sélectionnez une table, faites-la glisser vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour commencer l’analyse.

Depuis 2019.2, le connecteur Firebird ne prend plus en charge les connexions SQL personnalisées.

## Connexion sur un Mac

Si vous utilisez Tableau Desktop sur un Mac, lorsque vous entrez le nom du serveur auquel vous connecter, utilisez un nom de domaine totalement qualifié, par exemple mydb.test.ourdomain.lan, plutôt qu’un nom de domaine relatif tel que mydb ou mydb.test.

Vous pouvez sinon ajouter le domaine à la liste des Domaines de recherche pour l’ordinateur Mac. De cette manière, lorsque vous vous connectez, vous n’avez qu’à fournir le nom du serveur. Pour actualiser la liste des domaines de recherche, accédez à Préférences Système > Réseau > Avancé, puis ouvrez l’onglet DNS.

## Mettre à niveau un extrait Firebird

À compter de la version 10.5, Tableau a modifié le format des extraits sur le format .hyper. Ce changement de format nécessite d’ouvrir les extraits Firebird et de les enregistrer dans une version antérieure de Tableau avant qu’ils puissent être utilisés avec la version actuelle de Tableau ou mis à niveau au format .hyper. Lorsque vous ouvrez ou enregistrez l’extrait Firebird dans une version antérieure de Tableau, l’extrait Firebird est mis à niveau au format .tde. Pour mettre à niveau un extrait Firebird, suivez les étapes ci-dessous.

1. Procurez-vous une version plus ancienne de Tableau Desktop. Pour obtenir une version antérieure de Tableau Desktop, consultez la page [Site de téléchargement alternatif](https://www.tableau.com/fr-ca/support/esdalt) de Tableau.
2. Installez la version plus ancienne de Tableau Desktop, puis utilisez-la pour ouvrir l’extrait Firebird.
3. Enregistrez l’extrait.
4. Ouvrez l’extrait Firebird mis à niveau en utilisant la version actuelle de Tableau Desktop. L’extrait devrait fonctionner comme prévu.

**Remarque :** Depuis la version 10.5, Tableau utilise le format .hyper. Vous pouvez mettre à niveau votre extrait du format .tde au format .hyper en sélectionnant Données > Extrait > Mettre à niveau. Pour plus d’informations, consultez [Mise à niveau d’extraits vers le format .hyper](https://help.tableau.com/current/pro/desktop/fr-ca/extracting_upgrade.htm). Il n’est plus possible d’utiliser ou de mettre à niveau les fichiers .tde dans les versions 2024.3 et ultérieures de Tableau.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.