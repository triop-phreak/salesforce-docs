---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 491caf2a5004633e35224ddce34ac3fc3700898dc265d7a0588090f0d6da463f
title: Connecteurs créés à l’aide du SDK connecteur de données Web 3.0
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/examples_wdc_connector_sdk.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/examples_wdc_connector_sdk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 126a6f88a1dba79ce88c04a1f6e86a47d929ee1d4bf66332ba2725334f662a8e
description: Use and build connectors with the Web Data Connector 3.0 SDK for web data and APIs.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Connecteurs créés à l’aide du SDK connecteur de données Web 3.0

Le Connecteur de données Web 3.0 est la dernière version du connecteur de données Web. Cette solution de Tableau permet de se connecter aux données dans les applications et services Web exposés par l’intermédiaire des API plutôt que des pilotes ODBC/JDBC.

Le SDK connecteur de données Web 3.0 vous offre les outils nécessaires pour personnaliser votre propre connecteur pour les données Web. De plus, des connecteurs conçus par des partenaires peuvent être utilisés à partir de Tableau Exchange.

**Remarque :** le Connecteur de données Web 3.0 faisait partie de la version 2022.3 de Tableau.

## À propos du connecteur de données Web 3.0

Contrairement aux versions précédentes du connecteur de données Web et aux versions assimilées du SDK Tableau Connector, le connecteur de données Web 3.0 vous permet de créer un connecteur personnalisé pour les données Web et de le compresser sous forme de fichier .taco. Les connecteurs de données Web 3.0 peuvent être utilisés comme n’importe quel connecteur basé sur un pilote créé à l’aide du SDK Tableau Connector et ne vous obligent pas à héberger le connecteur sur votre propre serveur Web.

À l’instar des autres connecteurs .taco, les connecteurs de données Web 3.0 sont des fichiers .jar compressés et signés contenant un ensemble de fichiers XML et Javascript/TypeScript. Ces fichiers définissent l’apparence et le comportement du connecteur, notamment :

- une interface utilisateur de connecteur basée sur le Web
- des appels d’API pour récupérer des données à partir du point de terminaison de votre application ou votre service
- des instructions pour mapper les données récupérées dans des extraits Tableau

### Limitations du connecteur de données Web 3.0

- En utilisant une source de données du connecteur de données Web 3.0 dans une connexion dans Tableau, l’ajout de plusieurs connexions à d’autres sources de données _n’est pas_ pris en charge.
- Le connecteur de données Web 3.0 est composé uniquement d’extraits, mais vous permet par ailleurs de visualiser vos données et de publier votre analyse comme n’importe quelle autre source de données.

## Créer votre propre connecteur

Pour commencer à créer votre propre connecteur personnalisé, reportez-vous à la [documentation relative au connecteur de données Web 3.0](https://help.tableau.com/current/api/webdataconnector/fr-ca/index.html).

## Utiliser un connecteur créé à l’aide du SDK connecteur de données Web 3.0

Une fois que vous avez créé un SDK connecteur de données Web 3.0, procédez comme suit pour l’utiliser avec Tableau :

1. Téléchargez le fichier connecteur, \[nom du connecteur\].taco.
2. Placez le fichier .taco dans le répertoire suivant (emplacement par défaut)  :
    - Pour la version 2021.2 et plus récente : <table class="simple-table" style="width: 100%;"><colgroup><col style="width: 264px;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>Pour <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>Pour Tableau Prep Builder</th><th>Pour Tableau Server</th></tr><tr><td><ul><li>Windows - C:\Utilisateurs\[Utilisateur Windows]\Documents\Mon référentiel Tableau\Connecteurs</li><li>macOS - /Utilisateurs/[utilisateur]/Documents/Mon référentiel Tableau/Connecteurs</li></ul></td><td><ul><li>Windows&nbsp;: C:\Utilisateurs\[Utilisateur Windows]\Documents\Mon référentiel Tableau Prep\Connecteurs</li><li>MacOS&nbsp;: /Utilisateurs//Documents/Mon référentiel Tableau Prep/Connecteurs</li></ul></td><td><ul><li><p>Windows&nbsp;: C:\Program Files\Tableau\Connectors</p></li><li><p>Linux&nbsp;: /opt/tableau/connectors</p></li></ul></td></tr></tbody></table>
    - Pour la version 2021.1 et versions antérieures :<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>Pour <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>Pour Tableau Prep Builder</th><th>Pour Tableau Server, Tableau Prep Conductor, Création de flux Tableau Prep</th></tr><tr><td><ul><li>Windows - C:\Utilisateurs\[Utilisateur Windows]\Documents\Mon référentiel Tableau\Connecteurs</li><li>macOS - /Utilisateurs/[utilisateur]/Documents/Mon référentiel Tableau/Connecteurs</li></ul></td><td><ul><li>Windows&nbsp;: C:\Utilisateurs\[Utilisateur Windows]\Documents\Mon référentiel Tableau Prep\Connecteurs</li><li>MacOS&nbsp;: /Utilisateurs//Documents/Mon référentiel Tableau Prep/Connecteurs</li></ul></td><td><ul><li>Tableau Server&nbsp;: [Répertoire_d’installation_de_Tableau_Server]/data/tabsvc/vizqlserver/Connecteurs</li></ul><p>Pour activer votre connecteur pour Prep, vous devez également ajouter votre taco aux emplacements suivants&nbsp;:</p><ul><li>Tableau Prep Conductor&nbsp;: [Répertoire_d’installation_de_Tableau_Server]/data/tabsvc/flowprocessor/Connectors</li><li>Création de flux Tableau Prep&nbsp;: [Répertoire_d’installation_de_Tableau_Server]/data/tabsvc/flowqueryservice/Connectors</li></ul></td></tr></tbody></table>

**Remarque :** une fois installé, le connecteur apparaîtra dans la liste des connecteurs dans Tableau.

En cas de problème avec la bibliothèque WDC, le simulateur ou tout exemple de développeur, [soumettez un problème sur Github](https://github.com/tableau/wdc3/issues).

## Connecter Tableau aux données

1. Démarrez Tableau, et sous Connecter, sélectionnez le nom du connecteur que vous venez d’installer. Pour obtenir la liste complète des connecteurs de données, sélectionnez Plus sous Vers un serveur.
2. Entrez les renseignements qui vous sont demandés, puis sélectionnez Se connecter.
3. Patientez le temps que le connecteur récupère vos données dans Tableau.
4. Sélectionnez l’onglet de la feuille pour démarrer votre analyse.

## Ordre de chargement des connecteurs

Si un connecteur a la même classe qu’un connecteur déjà enregistré, le nouveau connecteur sera rejeté. Les connecteurs chargés en premier ont préséance lorsque deux connecteurs portent le même nom de classe.

Tableau charge les connecteurs par répertoire dans l’ordre suivant :

1. Connecteurs Tableau intégrés
2. Connecteurs situés dans `C:\Program Files\Tableau\Connectors` (Windows) ou`/opt/tableau/connectors` (Linux)
3. Connecteurs situés dans `My Tableau Repository/Connectors`
4. (Facultatif) Connecteurs dans le chemin dev spécifié par `-DConnectPluginsPath`

## Problèmes connus (Tableau Server uniquement)

Lorsque vous essayez de vous connecter à un connecteur WDC 3.0 sur Tableau Server, les utilisateurs peuvent voir s’afficher un message d’erreur « Tableau Server (version <numéro de version>) a rencontré une erreur lors de l’utilisation de cette feuille de calcul ».

Cette erreur se produit parce que le connecteur de données Web 3.0 avec lequel le classeur a été créé n’est pas compatible avec un serveur Tableau Server multi-nœuds. Ce problème a été résolu dans une version de maintenance. Pour plus d’informations, consultez l’article de connaissance [Lors de la création Web à l’aide de connecteurs WDC 3.0, réception d’un message HTTP 503 accompagné de l’erreur « a rencontré une erreur »](https://issues.salesforce.com/issue/a028c00000yDv5zAAC/unable-to-use-the-connector-created-by-customers-as-the-taco-file-with-wdc-30-sdk-and-receiving-http-status-code-503).

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/public/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/public/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.

- [SDK Tableau Connector :](https://github.com/tableau/connector-plugin-sdk) trouvez des informations et des outils pour créer et tester votre propre connecteur personnalisé.
- [Utiliser des connecteurs créés par des partenaires depuis Tableau Exchange](https://help.tableau.com/current/public/desktop/fr-ca/gallery_connectors.htm) Recherchez et installez un connecteur depuis Tableau Exchange.