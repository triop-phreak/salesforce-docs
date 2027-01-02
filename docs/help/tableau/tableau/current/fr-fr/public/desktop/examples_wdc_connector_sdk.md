---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d286e7e636cf2cbb73323c82df24e243729a22968452b85df298446d4bc692b4
title: Connecteurs créés à l’aide du connecteur de données Web 3.0 SDK
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/examples_wdc_connector_sdk.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/examples_wdc_connector_sdk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a2cfe272fc6b0706f3b9f8a4f4deb466e8e82d2b9c2df60084c94b7a29e7dce0
description: Use and build connectors with the Web Data Connector 3.0 SDK for web data and APIs.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Connecteurs créés à l’aide du connecteur de données Web 3.0 SDK

Le connecteur de données Web 3.0 est la version la plus récente du connecteur de données Web, à savoir la solution de Tableau pour se connecter aux données dans les applications et services Web qui sont exposés via des API plutôt que des pilotes ODBC/JDBC.

Le SDK Connecteur de données Web 3.0 fournit les outils dont vous avez besoin pour créer votre propre connecteur personnalisé aux données Web.De plus, des connecteurs conçus par des partenaires peuvent être utilisés à partir de Tableau Exchange.

**Remarque :** le connecteur de données Web 3.0 faisait partie de la version 2022.3 de Tableau.

## À propos du connecteur de données Web 3.0

Contrairement aux versions précédentes du connecteur de données Web et comme pour le SDK Connecteur Tableau, le connecteur de données Web 3.0 vous permet de créer un connecteur personnalisé pour les données Web et de compresser le connecteur sous forme de fichier .taco.Les connecteurs WDC 3.0 peuvent être utilisés comme n’importe quel connecteur basé sur un pilote créé avec le SDK Connecteur Tableau et ne vous obligent pas à héberger le connecteur sur votre propre serveur Web.

Comme les autres connecteurs .taco, les connecteurs WDC 3.0 sont des fichiers .jar compressés et signés contenant un ensemble de fichiers XML et Javascript/TypeScript.Ces fichiers définissent l’apparence et le comportement du connecteur, notamment :

- Une interface utilisateur de connecteur basée sur le Web
- Des appels d’API pour récupérer des données à partir de votre application ou point de terminaison de service
- Des instructions pour mapper les données récupérées dans des extraits Tableau

### Limitations du connecteur WDC 3.0

- Lors de l’utilisation d’une source de données WDC 3.0 dans une connexion dans Tableau, l’ajout de plusieurs connexions à d’autres sources de données _n’est pas_ pris en charge.
- Le connecteur de données Web 3.0 demeure uniquement un extrait, mais vous permet par ailleurs de visualiser vos données et de publier votre analyse comme n’importe quelle autre source de données.

## Créer votre propre connecteur

Pour vous lancer dans la création de votre propre connecteur personnalisé, reportez-vous à la [Documentation officielle du connecteur de données Web 3.0](https://help.tableau.com/current/api/webdataconnector/fr-fr/index.html).

## Connecteurs créés avec le SDK du connecteur de données Web 3.0

Une fois que vous avez créé un connecteur avec le SDK du connecteur de données Web 3.0, procédez comme suit pour l’utiliser avec Tableau :

1. Téléchargez le fichier connecteur, \[nom du connecteur\].taco.
2. Placez le fichier .taco dans le répertoire suivant (emplacement par défaut) :
    - Pour 2021.2 et plus récent :<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 264px;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>Pour <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>Pour Tableau Prep Builder</th><th>Pour Tableau Server</th></tr><tr><td><ul><li>Windows - C:\Users\[Windows User]\Documents\My Tableau Repository\Connectors</li><li>macOS - /Users/[user]/Documents/My Tableau Repository/Connectors</li></ul></td><td><ul><li>Windows : C:\Users\[Windows User]\Documents\My Tableau Prep Repository\Connectors</li><li>MacOS&nbsp;: /Users//Documents/My Tableau Prep Repository/Connectors</li></ul></td><td><ul><li><p>Windows&nbsp;: C:\Program Files\Tableau\Connecteurs</p></li><li><p>Linux&nbsp;: /opt/tableau/connectors</p></li></ul></td></tr></tbody></table>
    - Pour 2021.1 et versions antérieures :<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>Pour <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>Pour Tableau Prep Builder</th><th>Pour Tableau Server, Tableau Prep Conductor, création de flux Tableau Prep</th></tr><tr><td><ul><li>Windows - C:\Users\[Windows User]\Documents\My Tableau Repository\Connectors</li><li>macOS - /Users/[user]/Documents/My Tableau Repository/Connectors</li></ul></td><td><ul><li>Windows : C:\Users\[Windows User]\Documents\My Tableau Prep Repository\Connectors</li><li>MacOS&nbsp;: /Users//Documents/My Tableau Prep Repository/Connectors</li></ul></td><td><ul><li>Tableau Server:&nbsp;[Tableau_Server_Installation_Directory]/data/tabsvc/vizqlserver/Connectors</li></ul><p>Pour activer votre connecteur pour Prep, vous devez également ajouter votre fichier taco aux emplacements suivants&nbsp;:</p><ul><li>Tableau Prep Conductor: [Tableau_Server_Installation_Directory]/data/tabsvc/flowprocessor/Connectors</li><li>Création de flux Tableau Prep&nbsp;: [Tableau_Server_Installation_Directory]/data/tabsvc/flowqueryservice/Connectors</li></ul></td></tr></tbody></table>

**Remarque :** Une fois installé, le connecteur apparaîtra dans la liste des connecteurs dans Tableau.

En cas de problème avec la bibliothèque WDC, le simulateur ou tout exemple de développeur, [soumettez un problème sur Github](https://github.com/tableau/wdc3/issues).

## Connecter Tableau aux données

1. Démarrez Tableau, et sous Connecter, sélectionnez le nom du connecteur que vous venez d’installer.Pour obtenir la liste complète des connecteurs de données, sélectionnez Plus sous Vers un serveur.
2. Entrez les informations qui vous sont demandées, puis sélectionnez Connexion.
3. Patientez le temps que le connecteur récupère vos données dans Tableau.
4. Sélectionnez l’onglet de la feuille pour démarrer votre analyse.

## Ordre de chargement des connecteurs

Si un connecteur a la même classe qu’un connecteur déjà enregistré, le nouveau connecteur sera rejeté.Les connecteurs chargés en premier ont préséance lorsque deux connecteurs partagent le même nom de classe.

Tableau charge les connecteurs par répertoire dans l’ordre suivant :

1. Connecteurs Tableau intégrés
2. Connecteurs situés dans `C:\Program Files\Tableau\Connectors` (Windows) ou`/opt/tableau/connectors` (Linux)
3. Connecteurs situés dans `My Tableau Repository/Connectors`
4. (Facultatif) Connecteurs dans le chemin dev spécifié par `-DConnectPluginsPath`

## Problèmes connus (Tableau Server uniquement)

Lorsque vous essayez de vous connecter à un connecteur basé sur WDC 3.0 dans Tableau Server, les utilisateurs peuvent voir un message d’erreur « Tableau Server (version <numéro de version>) a rencontré une erreur lors de l’utilisation de cette feuille de calcul ».

Cette erreur se produit car le connecteur basé sur Web Data Connector 3.0 avec lequel le classeur a été créé n’est pas compatible avec un serveur Tableau Server multi-nœuds.Ce problème a été résolu dans une version de maintenance.Pour plus d’informations, consultez l’article [Lors de la création de sites Web à l’aide de connecteurs basés sur WDC 3.0, réception du message HTTP 503 accompagné de l’erreur « a rencontré une erreur »](https://help.tableau.com/current/public/desktop/fr-fr/%3Chttps://issues.salesforce.com/issue/a028c00000yDv5zAAC/unable-to-use-the-connector-created-by-customers-as-the-taco-file-with-wdc-30-sdk-and-receive- http-code-de-statut-503>) dans la Base de connaissances.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/public/desktop/fr-fr/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/public/desktop/fr-fr/design_and_analyze.htm) – Lancez votre analyse de données.

- [SDK Connecteur Tableau](https://github.com/tableau/connector-plugin-sdk) : trouvez des informations et des outils pour créer et tester votre propre connecteur personnalisé.
- [Utiliser des connecteurs créés par des partenaires depuis Tableau Exchange](https://help.tableau.com/current/public/desktop/fr-fr/gallery_connectors.htm) : recherchez et installez un connecteur depuis Tableau Exchange.