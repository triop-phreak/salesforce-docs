---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 31cece3c9fee7f8803026a8a8afc7594555d19b57f62284c767e68eb4bf91125
title: Intégrer les prédictions Einstein Discovery dans Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/einstein_discovery_predictions.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/einstein_discovery_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b2188721d8548b8e87c0d2f2c1549d9019a4c5f39d35c5735c921e7ecdfa0554
description: Integrate Einstein Discovery predictions into Tableau views via calculated fields and extensions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Intégrer les prédictions Einstein Discovery dans Tableau

Révélez les prédictions dynamiques d’Einstein Discovery dans vos vues et tableaux de bord Tableau. Dans Tableau 2021.1 et ultérieur, vous pouvez accéder à la puissance des prédictions Einstein Discovery comme suit :

- Connectez-vous à l’[extension d’analytique Einstein Discovery](#Analytic) pour interagir avec les modèles prédictifs optimisés par Einstein Discovery depuis Tableau.
- Intégrez des prédictions dans un classeur Tableau en collant des [scripts de calcul de table générés depuis Einstein Discovery](#Access) dans des champs calculés dans Tableau.
- Fournissez aux utilisateurs des prédictions dynamiques sur demande basées sur leurs données Tableau à l’aide de l’[extension de tableau de bord Einstein Discovery](#Einstein).
- Dans Tableau Prep, [ajoutez des étapes de prédiction Einstein Discovery aux flux](https://help.tableau.com/current/prep/fr-ca/prep_predictions.htm) pour enrichir votre sortie de flux avec des prédictions et, éventuellement, des améliorations et des facteurs principaux.

**Remarque :** pour une introduction à Einstein Discovery dans Tableau, consultez la page [Einstein Discovery dans Tableau](https://www.tableau.com/fr-ca/products/add-ons/einstein-discovery) et la [démo](https://www.tableau.com/learn/webinars/einstein-discovery-tableau-demo) sur [tableau.com](https://www.tableau.com/fr-ca/).

## Qu’est-ce qu’Einstein Discovery?

Einstein Discovery est un outil analytique qui augmente votre analyse des données avec la puissance de l’intelligence artificielle grâce à des modèles d’apprentissage automatique et une analyse statistique complète. Einstein Discovery passe rapidement au crible des millions de lignes de données pour trouver des corrélations importantes, prédire des résultats et suggérer des moyens d’améliorer ces résultats prédits.

Pour plus d’informations sur Einstein Discovery, consultez le parcours [Recueil d’apreçus avec Einstein Discovery](https://trailhead.salesforce.com/fr/content/learn/trails/wave_analytics_einstein_discovery) dans [Trailhead](https://trailhead.salesforce.com/fr/home).

**Remarque :** Einstein Discovery dans Tableau est optimisé par [salesforce.com](https://www.salesforce.com/). Consultez les conditions applicables dans votre contrat avec [salesforce.com](https://www.salesforce.com/).

## Conditions d’accès

Pour configurer et utiliser les prédictions d’Einstein Discovery dans Tableau, vous-même et toute personne appelée à afficher des prédictions dans un classeur Tableau aurez besoin de licences, accès et autorisations spécifiques dans Salesforce et Tableau.

#### Exigences Salesforce

L’intégration de Tableau avec Einstein Discovery est prise en charge dans Tableau version 21.1 ou ultérieure. L’intégration nécessite :

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">exigence</th><th class="table--plain" style="text-align: left;">description</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licence Salesforce</b></p></td><td class="table--plain"><p>L’une des licences suivantes&nbsp;:</p><ul><li>Licence Einstein Discovery dans Tableau</li><li>Licence Tableau CRM Plus</li><li>Licence Einstein Predictions</li></ul><p>Ces licences sont disponibles pour un coût supplémentaire.</p></td></tr><tr><td class="table--plain"><p><b>Compte utilisateur Salesforce</b></p></td><td class="table--plain"><p>Compte configuré pour accéder à Einstein Discovery.</p><p>Si vous utilisez la licence Einstein Discovery dans Tableau, votre compte utilisateur doit disposer de l’autorisation système d’<b>affichage des recommandations Einstein Discovery sur l’API Connect</b>.</p><p>Si vous utilisez la licence Tableau CRM Plus ou la licence Einstein Predictions&nbsp;:</p><ul><li>Pour obtenir des prédictions à l’aide de prédictions Einstein Discovery déjà déployées, le compte doit disposer de l’autorisation système d’<b>affichage des recommandations Einstein Discovery</b>.</li><li>Pour construire, déployer et gérer les prédictions dans Einstein Discovery, le compte doit disposer de l’<b>autorisation de gestion d’Einstein Discovery</b>.</li></ul><p>Pour configurer les comptes utilisateur, consultez <a href="https://help.salesforce.com/articleView?id=sf.bi_edd_help_setup.htm&amp;type=5" target="_blank" title="Lien vers la rubrique d’aide Configurer Einstein Discovery dans l’aide de Salesforce." alt="Link to Set Up Einstein Discovery help topic in Salesforce help.">Configurer Einstein Discovery</a> dans l’aide de Salesforce.</p></td></tr><tr><td class="table--plain"><p><b>Paramètres de l’administrateur</b></p></td><td class="table--plain"><p>Les administrateurs Salesforce auront besoin des éléments suivants&nbsp;:</p><ul><li><b>Extension d’analytique&nbsp;:</b> Configurer Salesforce pour <a href="https://help.salesforce.com/articleView?id=sf.connected_app_create.htm&amp;type=5" target="_blank">créer une application connectée</a> pour Tableau Server (<a href="https://help.salesforce.com/articleView?id=sf.connected_app_create_basics.htm&amp;type=5" target="_blank">de base</a>). Requis pour Tableau Server uniquement.</li><li><b>Extension de tableau de bord&nbsp;:</b> Ajoutez le domaine Tableau Server ou Tableau Cloud à la liste d’autorisations CORS (Cross-Origin Resource Sharing) de Salesforce.</li></ul></td></tr></tbody></table>

#### Exigences Tableau  
  

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">exigence</th><th class="table--plain" style="text-align: left;">description</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licence et autorisations Tableau</b></p></td><td class="table--plain"><p>Les auteurs qui ont besoin de configurer l’extension du tableau de bord Einstein Discovery devront posséder une licence Creator ou Explorer et des autorisations qui leur permettent de modifier et d’enregistrer des classeurs.</p><p>Les utilisateurs de type Creator, Explorer et Viewer devront être connectés au compte Salesforce org pour accéder aux prédictions de l’extension de tableau de bord Einstein Discovery dans Tableau.</p></td></tr><tr><td class="table--plain"><p><b>Compte utilisateur Tableau</b></p></td><td class="table--plain"><p>Dans Tableau Cloud et Tableau Server, les utilisateurs peuvent enregistrer les informations d’identification des comptes utilisateur Salesforce ainsi que leur compte utilisateur Tableau.</p></td></tr><tr><td class="table--plain"><p><b>Paramètres de l’administrateur</b></p></td><td class="table--plain"><p>Les administrateurs de Tableau Server devront configurer Tableau Server pour OAuth (permet l’accès aux prédictions depuis Tableau). Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server/fr-ca/config_einstein_extensions.htm" target="_blank">Configurer l’intégration Einstein Discovery</a> dans l’aide de Tableau Server.</p><p>Pour permettre aux utilisateurs de voir les prédictions dans les calculs de table publiés, les administrateurs de Tableau Server doivent activer les extensions analytiques pour le site. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server/fr-ca/config_r_tabpy.htm" target="_blank">Configurer la connexion avec les extensions analytiques</a> dans l’aide de Tableau Server.</p><p>Pour plus d’informations sur la configuration de Tableau Server, consultez <a href="https://help.tableau.com/current/server/fr-ca/config_einstein_extensions.htm" target="_blank">Configurer l’intégration Einstein Discovery (Tableau Server)</a>.</p><p>Pour plus d’informations sur la configuration de Tableau Server, consultez <a href="https://help.tableau.com/current/online/fr-ca/config_einstein_extensions.htm" target="_blank">Configurer l’intégration Einstein Discovery (Tableau Cloud)</a>.</p></td></tr></tbody></table>

## Prise en charge des extensions analytiques pour les prédictions Einstein Discovery

Einstein Discovery dans Tableau fournit des prédictions et des améliorations fiables et intuitives d’Einstein Discovery à tous les utilisateurs Tableau de votre entreprise. Les auteurs de classeurs peuvent créer et partager des visualisations et des tableaux de bord qui intègrent de manière dynamique les prédictions des modèles prédictifs déployés dans [Einstein Discovery](https://help.salesforce.com/articleView?id=sf.bi_edd_about.htm&type=5) de Salesforce.

Les auteurs configurent l’extension d’analytique Einstein Discovery pour une utilisation dans un classeur, puis peuvent intégrer des prédictions optimisées par Einstein Discovery directement dans Tableau à l’aide de champs calculés.

![Une boîte de dialogue avec un message pour se connecter à Einstein Discovery.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/external_analytics_05.png)

### Accéder aux prédictions Einstein Discovery dans les champs calculés Tableau

Avec Tableau connecté à l’extension d’analytique Einstein Discovery, vous pouvez intégrer des prédictions directement dans des champs calculés. Dans Salesforce, utilisez le Gestionnaire de modèles pour générer automatiquement un script de calcul de table Tableau, puis collez ce script dans un champ calculé pour l’utiliser dans un classeur Tableau. Le script de calcul de table permet d’accéder aux modèles prédictifs déployés dans Salesforce en appelant l’ID de prédiction et en transmettant les données requises pour le modèle.

![Un extrait de code qui montre un script définissant un modèle de prédiction pour une livraison à temps.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/EDpredictions_calcfieldscript.png)

Vous pouvez créer des visualisations améliorées par les prédictions dans Tableau Desktop, Tableau Cloud ou Tableau Server (création Web), ou les publier sur Tableau Server.

Pour plus de détails, consultez [Einstein Discovery](https://help.tableau.com/current/pro/desktop/fr-ca/r_connection_manage.htm#Einstein2) dans [Transmettre des expressions avec les extensions d’analytiques](https://help.tableau.com/current/pro/desktop/fr-ca/r_connection_manage.htm).

## Extension de tableau de bord Einstein Discovery dans Tableau

Intégrez les prédictions sur demande et interprétables d’Einstein Discovery dans les tableaux de bord Tableau. Les auteurs créent des feuilles de calcul et le tableau de bord, puis configurent l’extension de tableau de bord Einstein Discovery pour utiliser une définition de prédiction Einstein Discovery sélectionnée. Cette dernière utilise les données source disponibles dans le tableau de bord pour déduire des prédictions. Les observateurs et les utilisateurs du tableau de bord peuvent cliquer sur différents repères dans la visualisation Tableau pour explorer les prédictions.

![Exemple de tableau de bord avec des prédictions d’Einstein Discovery](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/EDpredictions_dashext_intro.gif)

Pour plus d’informations, consultez [Explorer les prédictions dans Tableau avec l’extension de tableau de bord Einstein Discovery](https://help.tableau.com/current/pro/desktop/fr-ca/einstein_discovery_dashboard_extension.htm).

## Autres articles de cette section