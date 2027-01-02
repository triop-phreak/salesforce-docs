---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd06c1f0be890775d87ed95098025cfb8bd9c355edd5a6c635e50fb06ee51987
title: Connecteurs créés à l’aide de Tableau Connector SDK
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_connector_sdk.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_connector_sdk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4796206fbeee7499f80f17e3772f6fcbdaaa8cdc548ef12dac4c8717600a0707
description: Use and install connectors built with the Tableau Connector SDK from the Tableau Exchange.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Connecteurs créés à l’aide de Tableau Connector SDK

Tableau offre une grande connectivité qui vous permet de visualiser les données de pratiquement n’importe où. En plus de ses dizaines de connecteurs intégrés et de connecteurs supplémentaires créés par des partenaires (disponibles dans [Tableau Exchange](https://extensiongallery.tableau.com/)), Tableau vous fournit les outils nécessaires pour créer un connecteur personnalisé avec le SDK Tableau Connector.

**Remarque :** Les connecteurs créés à l’aide de Tableau Connector SDK sont parfois appelés plug-ins parce qu’ils « se branchent » sur Tableau afin que vous puissiez vous connecter à vos données.

## À propos du SDK Tableau Connector et des fichiers de connecteurs

Vous pouvez utiliser Tableau Connector SDK pour créer et personnaliser un connecteur. Les connecteurs créés par des partenaires (qu’ils soient créés par vous ou quelqu’un d’autre) prennent généralement en charge la plupart des mêmes fonctionnalités que les connecteurs Tableau intégrés. Ils permettent par exemple de [définir une source de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm), de [visualiser vos données](https://help.tableau.com/current/pro/desktop/fr-ca/getstarted_buildmanual_ex1basic.htm), de [publier sur un serveur](https://help.tableau.com/current/pro/desktop/fr-ca/publish_overview.htm) (si le serveur est équipé du connecteur), et ainsi de suite.

Chaque connecteur est composé d’un ensemble de fichiers XML et JavaScript, zippé dans un seul fichier .jar compressé, et avec une extension de fichier « .taco ». Ce fichier TACO est signé par le développeur à l’aide d’une autorité de certification publique de confiance. Les fichiers XML et JavaScript sont des fichiers de configuration qui décrivent :

- Les éléments d’interface utilisateur nécessaires pour collecter les données entrantes utilisateur en vue de créer une connexion à une source de données
- Les dialectes ou personnalisations nécessaires à la connexion
- Comment se connecter à l’aide du pilote ODBC ou JDBC

Un connecteur développé à l’aide du SDK Tableau Connector est adapté pour la connexion à un pilote ODBC ou JDBC qui s’interface à l’aide de SQL. La technologie sous-jacente fonctionne bien avec les bases de données relationnelles.

## Prise en charge des connecteurs créés par des partenaires

Tableau ne prend pas directement en charge les connecteurs créés par des partenaires. Toutefois, si vous avez besoin d’aide, vous pouvez visiter quelques sites pour obtenir plus d’informations.

- Certaines pages de partenaires sur Tableau Exchange fournissent un lien direct de Support permettant d’obtenir de l’aide.
- Recherchez le lien Support ou le fichier README sur la page Téléchargement de pilotes associée à votre connecteur.
- Contactez les créateurs du connecteur en suivant le lien Site Web du développeur dans Tableau Exchange.

## Créer votre propre connecteur

Pour créer votre propre connecteur personnalisé, utilisez les outils et les instructions du référentiel [SDK Tableau Connector](https://github.com/tableau/connector-plugin-sdk) sur GitHub.

**Remarque :** si vous rencontrez un problème avec le SDK ou l’un des exemples des développeurs, [soumettez un problème sur Github](https://github.com/tableau/connector-plugin-sdk/issues).

## Soumettre un connecteur à Tableau Exchange

Si vous souhaitez soumettre votre connecteur à Tableau Exchange, suivez les [étapes décrites dans le SDK Tableau Connector](https://tableau.github.io/connector-plugin-sdk/docs/gallery-submission).

## Utiliser un connecteur créé avec le SDK Tableau Connector

Une fois que vous avez créé un connecteur avec le SDK Tableau Connector, procédez comme suit pour l’utiliser avec Tableau :

1. Téléchargez le fichier connecteur, \[nom du connecteur\].taco.
2. Placez le fichier .taco dans le répertoire suivant (emplacement par défaut)  :
    
    <table class="simple-table" style="width: 100%;"><colgroup><col style="width: 264px;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>Pour <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>Pour Tableau Prep Builder</th><th>Pour Tableau Server, Tableau Prep Conductor, Création de flux Tableau Prep</th></tr><tr><td><ul><li>Windows - C:\Utilisateurs\[Utilisateur Windows]\Documents\Mon référentiel Tableau\Connecteurs</li><li>macOS - /Utilisateurs/[utilisateur]/Documents/Mon référentiel Tableau/Connectors</li></ul></td><td><ul><li>Windows&nbsp;: C:\Utilisateurs\[Utilisateur Windows]\Documents\Mon référentiel Tableau Prep\Connecteurs</li><li>MacOS&nbsp;: /Utilisateurs//Documents/Mon référentiel Tableau Prep/Connecteurs</li></ul></td><td><ul><li><p>Windows&nbsp;: C:\ProgramData\Tableau\Tableau Server\data\tabsvc\vizqlserver\Connectors</p></li><li><p>Windows&nbsp;: C:\ProgramData\Tableau\Tableau Server\data\tabsvc\vizqlserver\Connectors</p></li><li><p>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\vizqlserver\Connectors</p></li><li><p>Linux&nbsp;: /opt/tableau/connectors</p></li></ul></td></tr></tbody></table>
3. Avant de vous connecter, installez le pilote ODBC ou JDBC. Suivez les instructions d’installation du pilote fournies par la source de vos données.

Une fois installé, le connecteur apparaîtra dans la liste des connecteurs dans Tableau.

## Connecter Tableau aux données

1. Démarrez Tableau, et sous Connecter, sélectionnez le nom du connecteur que vous venez d’installer. Pour obtenir la liste complète des connecteurs de données, sélectionnez Plus sous Vers un serveur.
2. Entrez les renseignements qui vous sont demandés, puis sélectionnez Se connecter.
3. Patientez le temps que le connecteur récupère vos données dans Tableau.
4. Sélectionnez l’onglet de la feuille pour démarrer votre analyse.

## À propos de l’ordre de chargement des connecteurs

Si un connecteur a la même classe qu’un connecteur déjà enregistré, le nouveau connecteur sera rejeté. Cela signifie que les connecteurs chargés en premier ont préséance lorsque deux connecteurs partagent le même nom de classe.

Tableau charge les connecteurs par répertoire dans l’ordre suivant :

1. Connecteurs Tableau intégrés
2. Connecteurs situés dans `C:\Program Files\Tableau\Connectors` (Windows) ou`/opt/tableau/connectors` (Linux)
3. Connecteurs situés dans `My Tableau Repository/Connectors`
4. (Facultatif) Connecteurs dans le chemin dev spécifié par `-DConnectPluginsPath`

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.

- [SDK Tableau Connector :](https://github.com/tableau/connector-plugin-sdk) trouvez des informations et des outils pour créer et tester votre propre connecteur personnalisé.
- [Utiliser des connecteurs créés par des partenaires depuis Tableau Exchange](https://help.tableau.com/current/pro/desktop/fr-ca/gallery_connectors.htm) Recherchez et installez un connecteur depuis Tableau Exchange.