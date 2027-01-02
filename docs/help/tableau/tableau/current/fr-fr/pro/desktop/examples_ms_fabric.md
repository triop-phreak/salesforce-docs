---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7640f8940880bf4c6bfbe92ddd330c013a9a66a7a7f7e776270fcdf8d59f8575
title: Microsoft Fabric
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/examples_ms_fabric.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/examples_ms_fabric.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e03aa78405a6a40274dd9d023c1db4b68bf1d01f6c33bfb3ec6554373082e04
description: Connect Tableau to Microsoft Fabric using the Azure SQL Database connector or Power BI.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Microsoft Fabric

Cet article décrit comment connecter Tableau à Microsoft Fabric.

## Connexion à l’aide de MSFT Fabric Warehouse ou d’un point de terminaison Lakehouse SQL (recommandé)

Tableau peut se connecter en mode natif au point de terminaison Microsoft Fabric Warehouse ou Lakehouse SQL à l’aide du connecteur Tableau [Azure SQL Database](https://help.tableau.com/current/pro/desktop/fr-fr/examples_azure_sql_database.htm). Il s’agit de la configuration recommandée car elle offre l’expérience utilisateur la plus fiable et la plus performante.

**Remarque :** pour plus d’informations sur la connexion aux modèles sémantiques Power BI, consultez [Établir la connexion Power BI](#make_cx_powerBI) ci-dessous.

### Avant de commencer

Avant de procéder à la connexion à Microsoft Fabric, vérifiez que vous disposez des éléments suivants :

- Un compte Entra ID valide avec des autorisations de configuration de l’authentification utilisateur. Pour plus d’informations, consultez [Configurer Azure AD pour OAuth et l’authentification moderne](https://help.tableau.com/current/server/fr-fr/config_oauth_azure_ad.htm).
    
    - **Remarque :** l’authentification SQL [n’est pas prise en charge](https://learn.microsoft.com/fr-fr/fabric/data-warehouse/connectivity#considerations-and-limitations) pour les points de terminaison Microsoft Fabric SQL.
- Une capacité Microsoft Fabric avec les [autorisations requises](https://learn.microsoft.com/fr-fr/fabric/data-warehouse/share-warehouse-manage-permissions#manage-permissions) pour accéder à l’espace de travail Fabric et partager les ensembles de données pertinents.
- Un espace de travail Microsoft Fabric avec un point de terminaison Lakehouse ou Warehouse SQL.
- Assurez-vous d’avoir [accordé l’accès](https://learn.microsoft.com/fr-fr/fabric/data-warehouse/share-warehouse-manage-permissions) au point de terminaison SQL.
- Installez le [pilote Azure SQL Database](https://www.tableau.com/fr-fr/support/drivers "Lien vers la page de téléchargement de pilotes") de Tableau et lisez la documentation d’[Azure SQL Database](https://help.tableau.com/current/pro/desktop/fr-fr/examples_azure_sql_database.htm).

### Établir la connexion à Microsoft Fabric

1. Démarrez Tableau et sous **Connexion**, sélectionnez **Azure SQL Database**.
2. Dans l’onglet Général de la boîte de dialogue de connexion, entrez ce qui suit :
    1. Serveur : copiez la [chaîne de connexion SQL](https://learn.microsoft.com/fr-fr/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) à partir du point de terminaison Fabric SQL.
    2. **Base de données (facultatif)** : nom de votre entrepôt Fabric.
    3. Choisissez votre méthode d’authentification :  
        Pour plus d’informations, consultez [Méthode d’authentification](https://help.tableau.com/current/pro/desktop/fr-fr/examples_azure_sql_database.htm#azure-auth-method).
    4. Cliquez sur Connexion

Tableau affiche les tables disponibles. Vous pouvez commencer votre analyse comme vous le feriez avec n’importe quelle connexion SQL.

## Établir la connexion Power BI

Vous pouvez également connecter Tableau à un modèle sémantique Power BI à l’aide du connecteur [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/fr-fr/examples_msas.htm) existant de Tableau. Toutefois, ce connecteur n’est pas recommandé pour les situations de production et n’est pas pris en charge par Tableau.

**Remarque :** les modèles sémantiques Power BI, anciennement appelés jeux de données Power BI, sont basés sur des modèles tabulaires SQL Server Analysis Services (SSAS) et exposent la connectivité via un point de terminaison XMLA. En raison de la nature tabulaire propriétaire de SSAS et de l’incompatibilité du protocole XMLA avec SQL, des limitations s’appliquent et nous ne recommandons pas cette approche.

### Avant de commencer

Avant de vous connecter aux modèles sémantiques Fabric, assurez-vous de disposer des éléments suivants :

- Un compte Entra ID valide avec des autorisations de configuration de l’authentification utilisateur. Pour plus d’informations, consultez [Configurer Azure AD pour OAuth et l’authentification moderne](https://help.tableau.com/current/server/fr-fr/config_oauth_azure_ad.htm).
- Un compte Entra ID valide avec des autorisations de configuration de l’authentification utilisateur. Pour plus d’informations, consultez [Configurer Azure AD pour Oauth](https://learn.microsoft.com/fr-fr/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) dans l’aide de Tableau Server.
- Une licence Microsoft Power BI Pro avec un contenu publié sur une capacité Microsoft Fabric.
- Configurez le [point de terminaison XMLA](https://learn.microsoft.com/fr-fr/power-bi/enterprise/service-premium-connect-tools#enable-xmla-read-write) sur l’espace de travail Fabric.
- Pilote requis téléchargé. Consultez [ici](https://learn.microsoft.com/fr-fr/analysis-services/client-libraries?view=asallproducts-allversions) la bibliothèque cliente de Microsoft et pour plus d’informations sur la configuration du connecteur, consultez [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/fr-fr/examples_msas.htm).

### Pour vous connecter à Power BI :

1. Copiez l’URL à partir de la chaîne de connexion du point de terminaison XMLA de l’espace de travail Fabric.
2. Ouvrez Tableau Desktop.
3. Dans le volet Connexion, sélectionnez le connecteur **Microsoft Analysis Services**.
4. Entrez ce qui suit :
    
    1. Serveur : copiez la [chaîne de connexion SQL](https://learn.microsoft.com/fr-fr/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) à partir du point de terminaison Fabric SQL.
    2. Authentification : sélectionnez votre méthode d’authentification.  
        **Remarque :** Tableau ne prend en charge que l’authentification Windows et le nom d’utilisateur/mot de passe.
5. Sélectionnez votre base de données (ensemble de données) et vos cubes.
    
    **Remarque :** il se peut que vous rencontriez des problèmes de résolution de schéma et diverses limitations de fonctionnalité. Ils sont dus à des différences de compatibilité entre Tableau et le moteur du modèle sémantique Power BI. Consultez [Sources de données de type cube](https://help.tableau.com/current/pro/desktop/fr-fr/cubes.htm) pour plus d’informations.

## Informations associées

- [Azure SQL Database](https://help.tableau.com/current/pro/desktop/fr-fr/examples_azure_sql_database.htm)
- [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/fr-fr/examples_msas.htm)
- [Connectivité de l’entrepôt dans MSFT Fabric](https://learn.microsoft.com/fr-fr/fabric/data-warehouse/connectivity) (Microsoft)
- [Point de terminaison XMLA dans Power BI](https://learn.microsoft.com/fr-fr/power-bi/enterprise/service-premium-connect-tools) (Microsoft)

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-fr/design_and_analyze.htm) – Lancez votre analyse de données.