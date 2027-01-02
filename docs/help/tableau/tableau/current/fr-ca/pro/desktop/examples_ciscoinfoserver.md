---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6fbbe6d697e272dd6ab9c92287143b9546388cc8157cd0f0ddd36b0f8dc65ba5
title: TIBCO Data Virtualization
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_ciscoinfoserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_ciscoinfoserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7f3fae686a0b1b2b02cd6df89412b9381b1c4fd057d69bcc74e2fd0ce78c01a
description: Connect Tableau to a TIBCO Data Virtualization (formerly Cisco Information Server) database.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# TIBCO Data Virtualization

Cet article explique comment connecter Tableau à une base de données virtuelle TIBCO Data Virtualization (précédemment appelée Cisco Information Server) et configurer la source de données.

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- Nom du serveur qui héberge les données auxquelles vous souhaitez vous connecter
- (Facultatif) Nom de domaine
- Nom de la source de données
- Méthode d’authentification : authentification Windows, Kerberos, ou un nom d’utilisateur et mot de passe
- Vous vous connectez à un serveur SSL?
- (Facultatif) Expression SQL initial à exécuter à chaque connexion de Tableau

Utilisez ce connecteur avec Tableau Desktop sur un ordinateur Windows.

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez TIBCO Data Virtualization. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Entrez le nom du serveur qui héberge les données auxquelles vous souhaitez vous connecter.
    2. (Facultatif) Entrez le nom du domaine.
    3. Entrez le nom de la Source de données à laquelle vous souhaitez vous connecter.
    4. Sélectionnez le mode de connexion au serveur. Spécifiez s’il faut utiliser l’authentification Windows, Kerberos, ou un nom d’utilisateur et mot de passe.
        
        Cochez la case Nécessite SSL lors de la connexion à un serveur SSL.
    5. (Facultatif) Sélectionnez SQL initial pour spécifier une commande SQL à exécuter au début de chaque connexion, par exemple lors de l’ouverture du classeur, de l’actualisation d’un extrait, de la connexion à Tableau Server ou de la publication sur Tableau Server. Pour plus d’informations, consultez [Exécuter SQL initial](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_initialsql.htm).
    6. Sélectionnez Se connecter.
        
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur réseau ou votre administrateur de base de données pour une aide supplémentaire.
2. Sur la page Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Dans la liste déroulante Catalogue, entrez le nom du catalogue dans la zone de texte, ou sélectionnez le catalogue dans la liste.
    3. Dans la liste déroulante Schéma, entrez le nom du schéma dans la zone de texte, ou sélectionnez le schéma dans la liste.
    4. Dans Table, entrez le nom de la table dans la zone de texte, ou sélectionnez la table dans la liste.
    5. Faites glisser la table vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour démarrer votre analyse.
        
        Utilisez SQL personnalisé pour vous connecter à une requête spécifique plutôt qu’à la source de données entière. Pour plus d’informations, consultez [Se connecter à une requête SQL personnalisée](https://help.tableau.com/current/pro/desktop/fr-ca/customsql.htm).

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.