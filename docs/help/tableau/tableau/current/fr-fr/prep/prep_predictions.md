---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 901693bb2b3a40444208bb1e1bc963072edc444b9e2587ff7853f13ea158b35d
title: Ajouter des prédictions Einstein Discovery à votre flux
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/prep/prep_predictions.md
canonical_url: https://help.tableau.com/current/prep/fr-fr/prep_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1980a560466d5d93d95c2e0f757c4b61a90d959067488070a30030f4f840a643
description: Add Einstein Discovery predictions to a Tableau Prep flow.
---
[Passer au contenu principal](#main-content)

# Ajouter des prédictions Einstein Discovery à votre flux

_Pris en charge dans Tableau Prep Builder à partir de la version 2021.1.3 et sur le Wab dans Tableau Cloud et Tableau Server à partir de la version 2021.2.0._

Utilisez des modèles optimisés par Einstein Discovery pour exécuter des tâches de score en masse d’une prédiction pour les données de votre flux. Les prédictions peuvent vous aider à prendre des décisions plus informées et à appliquer des mesures pour améliorer les résultats de votre entreprise.

Lors de l’application de ces modèles, un nouveau champ pour les résultats prédits (sous forme de scores de probabilité ou de moyennes estimées) est automatiquement ajouté à votre flux. Vous pouvez également ajouter les champs des principaux prédicteurs et des améliorations principales à vos données de flux en sélectionnant ces options lors de l’application de votre modèle. Les principaux prédicteurs indiquent les facteurs qui ont le plus contribué à la prédiction. Les améliorations principales suggèrent des mesures à prendre pour améliorer les résultats prédits.

Par exemple, pour prédire la rétention du personnel, vous pouvez créer un modèle à l’aide de données historiques (où vous connaissez déjà le résultat) dans Einstein Discovery, puis appliquer ce modèle à l’ensemble de données de votre flux puis générer les résultats prédits. Les résultats de prédiction sont appliqués au niveau des lignes, ce qui vous aide à approfondir votre analyse dans Tableau.

Si vous devez appliquer plusieurs modèles à votre ensemble de données, vous pouvez inclure plusieurs étapes de prédiction dans votre flux. Chaque étape de prédiction applique un modèle de prédiction unique au flux. Depuis la version 2021.2, vous pouvez vous connecter à plusieurs serveurs Einstein Discovery en un seul flux pour choisir les modèles dont vous avez besoin. Les versions antérieures vous limitent à un seul serveur Einstein Discovery par flux.

**Remarque** : vous devez avoir une licence Salesforce et un compte utilisateur configuré pour accéder à Einstein Discovery et utiliser cette fonctionnalité. Consultez [Conditions préalables](#Prerequisites) pour obtenir plus d’informations.

## Qu’est-ce qu’Einstein Discovery ?

Einstein Discovery augmente votre BI avec la modélisation statistique et le machine learning supervisé pour identifier, faire apparaître et visualiser les informations exploitables de vos données métier. Il passe rapidement au crible des millions de lignes de données pour identifier des corrélations importantes, prédire les résultats et suggérer des moyens d’améliorer ces résultats prédits.

Pour plus d’informations sur Einstein Discovery, consultez [Premiers pas avec Einstein Discovery](http://pages.mail.salesforce.com/gettingstarted/analytics-cloud/einstein-data-discovery/) et [Explication, prédiction et action avec Einstein Discovery](https://help.tableau.com/current/prep/fr-fr/%3Chttp://Explain, predict, and take action with Einstein Discovery in Salesforce>) dans l’aide de Salesforce. Vous pouvez également élargir vos connaissances avec le parcours [Recueil de connaissances avec Einstein Discovery](https://trailhead.salesforce.com/fr/content/learn/trails/wave_analytics_einstein_discovery) dans [Trailhead](https://trailhead.salesforce.com/fr/home).

**Remarque** : Einstein Discovery dans Tableau est optimisé par [salesforce.com](https://www.salesforce.com/). Consultez les conditions applicables dans votre contrat avec [salesforce.com](https://www.salesforce.com/).

## Conditions préalables

Pour configurer et utiliser les prédictions Einstein Discovery dans votre flux, vous avez besoin de licences, d’accès et d’autorisations spécifiques dans Salesforce et Tableau.

#### Exigences Salesforce

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">exigence</th><th class="table--plain" style="text-align: left;">description</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licence Salesforce</b></p></td><td class="table--plain"><p>L’une des licences suivantes&nbsp;:</p><ul><li>Licence Einstein Discovery dans Tableau</li><li>Licence Tableau CRM Plus</li><li>Licence Einstein Predictions</li></ul><p>Ces licences sont disponibles pour un coût supplémentaire.</p></td></tr><tr><td class="table--plain"><p><b>Compte utilisateur Salesforce</b></p></td><td class="table--plain"><p>Compte configuré pour accéder à Einstein Discovery.</p><p>Si vous utilisez la licence Einstein Discovery dans Tableau, votre compte utilisateur doit disposer de l’autorisation système d’<b>affichage des recommandations Einstein Discovery via l’API Connect</b>.</p><p>Si vous utilisez la licence Tableau CRM Plus ou la licence Einstein Predictions :</p><ul><li>Pour obtenir des prédictions à l’aide de modèles Einstein Discovery déjà déployés, le compte doit disposer de l’autorisation système d’<b>affichage des recommandations Einstein Discovery</b>.</li><li>Pour construire, déployer et gérer les prédictions dans Einstein Discovery, le compte doit disposer de l’<b>autorisation de gestion d’Einstein Discovery</b>.</li></ul><p>Pour configurer les comptes utilisateur, consultez <a href="https://help.salesforce.com/articleView?id=sf.bi_edd_help_setup.htm&amp;type=5" target="_blank" title="Lien vers la rubrique d’aide Configurer Einstein Discovery dans l’aide de Salesforce." alt="Link to Set Up Einstein Discovery help topic in Salesforce help.">Configurer Einstein Discovery</a> dans l’aide de Salesforce.</p></td></tr><tr><td class="table--plain"><p><b>Paramètres de l’administrateur</b></p></td><td class="table--plain"><p>Les administrateurs Salesforce auront besoin des éléments suivants :</p><ul><li><b>Extensions Tableau Prep&nbsp;</b>: vous pouvez configurer Salesforce pour la <a href="https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&amp;type=5" target="_blank">création d’une application cliente externe</a> (recommandé) ou la <a href="https://help.salesforce.com/articleView?id=sf.connected_app_create.htm&amp;type=5" target="_blank">création d’une application connectée</a> (obsolète) pour Tableau Server (<a href="https://help.salesforce.com/articleView?id=sf.connected_app_create_basics.htm&amp;type=5" target="_blank">paramètres de base</a>). Requis pour Tableau Server uniquement.</li></ul></td></tr></tbody></table>

#### Exigences Tableau Prep

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">exigence</th><th class="table--plain" style="text-align: left;">description</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licence et autorisations Tableau Prep</b></p></td><td class="table--plain"><p>Licence Creator.</p><p>En tant que Creator, vous devez être en mesure de vous connecter au compte Salesforce org pour accéder aux définitions de prédiction et ajouter des modèles à votre flux.</p></td></tr><tr><td class="table--plain"><p><b>Compte utilisateur Tableau</b></p></td><td class="table--plain"><p>Dans Tableau Server et Tableau Cloud 2021.2 et versions ultérieures, les utilisateurs peuvent enregistrer les informations d’identification des comptes utilisateur Salesforce ainsi que leur compte utilisateur Tableau.</p><p>Pour plus d’informations sur la connexion aux données Salesforce, consultez <a href="https://help.tableau.com/current/prep/fr-fr/prep_connect.htm#salesforce_data" class="xref">Se connecter à des données Salesforce</a>.</p></td></tr><tr><td class="table--plain"><b>Paramètres de l’administrateur</b></td><td class="table--plain"><p>Les administrateurs de Tableau Server devront configurer Tableau Server de manière à l’intégrer avec Einstein Discovery pour Tableau Prep. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server/fr-fr/config_einstein_extensions.htm#einstein-discovery-tableau-prep-extensions" target="_blank">Configurer l’intégration Einstein Discovery</a> dans l’aide de Tableau Server.</p></td></tr></tbody></table>

## Ajouter des données de prédiction à votre flux

**Remarque** : dans les versions 2021.1.4 et antérieures, les flux qui incluent des étapes de prédiction ne peuvent être exécutés manuellement que dans Tableau Prep Builder.

Pour appliquer les prédictions Einstein Discovery à votre flux, vous aurez besoin des éléments suivants :

- Accès à une org Salesforce.
- Accès à Tableau Prep Builder 2021.1.3 ou ultérieur.
- Si vous créez ou exécutez des flux sur le Web, accédez à Tableau Cloud ou Tableau Server version 2021.2 ou ultérieure qui a été activé pour les prédictions Einstein Discovery.
- Modèles de prédiction Einstein Discovery qui sont déployés dans Salesforce.
- Données source dans Tableau Prep avec des champs correspondant aux champs de modèles requis par le modèle de prédiction Einstein Discovery.

1. Ouvrez Tableau Prep et connectez-vous à une source de données.
2. Appliquez des opérations de nettoyage au besoin.
3. Cliquez sur l’icône plus ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png) et sélectionnez Prédiction dans le menu Ajouter.
    
    ![Un menu de ligne de flux Tableau Prep est ouvert et l’option Prep est affichée.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_predictions_menu.png)
4. Dans le volet Prédiction de l’onglet Paramètres, effectuez l’une des opérations suivantes, selon votre version :
    
    - **Version 2021.2 et versions ultérieures** : dans la liste déroulante Connexion, connectez-vous à votre serveur Salesforce ou sélectionnez votre serveur Salesforce dans la liste si une connexion est déjà établie.
        
        ![L’onglet Paramètres est sélectionné et le menu Connexion est ouvert. Salesforce est sélectionné.](/tableau/current/fr-fr/prep/fr-fr/Img/Prep_predictions_select_connection.png)
    - **Version 2021.1.4 et versions antérieures** : cliquez sur Connexion à Einstein Discovery.
        
        ![Un message d’erreur vous invite à saisir les informations d’identification Salesforce pour vous connecter à Einstein Discovery.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_predictions_signin.png)
    
    Lorsque vous vous connectez pour la première fois, une page Web s’ouvre, vous demandant de vous connecter à votre compte Salesforce à l’aide de vos informations d’identification Salesforce. Une fois que vous vous êtes connecté, une page Web s’ouvre pour demander si vous souhaitez autoriser Tableau à accéder à vos données Salesforce. Cliquez sur **Autoriser** pour continuer, puis fermez l’onglet résultant dans votre navigateur.
5. Cliquez sur Sélectionner une définition de prédiction. La liste des modèles déployés auxquels vous avez accès s’ouvre. Les modèles sont créés et déployés dans Salesforce à l’aide d’Einstein Discovery. Pour plus d’informations sur les modèles prédictifs, consultez [À propos des modèles](https://help.salesforce.com/articleView?id=sf.bi_edd_model_about.htm&type=5) dans l’aide de Salesforce.
    
    ![L’écran Prédiction est défini sur l’onglet Paramètres. Le bouton Sélectionner une définition de prédiction est sélectionné.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_predictions_definition1.png)
6. Dans le dialogue Définitions de prédiction, sélectionnez la définition de prédiction qui correspond à votre ensemble de données. Pour générer des résultats prédits à l’aide de vos données de flux, tous les champs du modèle doivent être mappés à un champ de flux correspondant.
    
    ![La boîte de dialogue Définitions des prédictions affiche une table de définitions. La prédiction de rétention des employés est sélectionnée.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_predictions_definition2.png)
7. Dans la section Options, sélectionnez les principaux prédicteurs et améliorations (jusqu’à 3) à inclure dans vos données de flux. Il s’agit de données supplémentaires que vous pouvez ajouter à votre flux.
    
    - Les prédicteurs principaux indiquent quels facteurs ont le plus contribué au résultat prévu.
    - Les améliorations les plus importantes suggèrent des mesures à prendre pour améliorer les résultats prédits.
    
    ![Dans l’onglet Paramètres, les cases à cocher pour les principaux prédicteurs et les principales améliorations sont sélectionnées sous l’en-tête Options.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_predictions_options.png)
8. Dans la section Mapper les champs, mappez vos champs de flux à vos champs de modèles.
    
    - Tous les champs de modèle doivent être mappés à un champ de flux correspondant.
    - Les noms de champ qui correspondent exactement sont automatiquement mappés.
    - Vous ne pouvez pas mapper le même champ de flux à plusieurs champs de modèle.
    - Les types de données des champ de modèle et de flux doivent correspondre.
        
        Si votre champ de flux est affecté à un type de données différent, vous devrez le modifier pour qu’il corresponde au type de données attribué au champ de modèle.
        
        Pour modifier le type de données, dans la section Mapper les champs, cliquez simplement sur le type de données du champ de flux, puis sélectionnez le nouveau type de données dans le menu. Vous pouvez ensuite remodifier le type de données dans une étape de nettoyage ultérieure.
        
        Pour plus d’informations sur la modification des types de données, consultez [Vérifier les types de données affectés à vos données](https://help.tableau.com/current/prep/fr-fr/prep_explore.htm#reviewdatatypes).
    
    ![Options des champs de carte, y compris des dimensions et des mesures.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_predictions_map_fields.png)
9. Pour appliquer vos paramètres et exécuter le modèle sur vos données, cliquez sur Appliquer. Les résultats de la prédiction s’affichent dans le volet Profil et la grille de données.
    
    Si vous modifiez des paramètres, vous pouvez cliquer à nouveau sur Appliquer pour réexécuter le modèle avec vos modifications. Si vous quittez l’étape Prédiction avant de cliquer surAppliquer, le modèle ne s’exécute pas et vos modifications sont perdues.
    
    ![Le flux Tableau Prep Builder affichant une prédiction ajoutée au flux.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_predictions_results.png)

### Vérification de vos résultats

Après avoir appliqué le modèle prédictif à vos données de flux, vous pouvez générer votre sortie de flux et utiliser la nouvelle source de données pour analyser les résultats prédits au niveau des lignes dans Tableau. Pour comprendre les résultats du modèle de prédiction, prenons un exemple.

Dans cette rubrique, nous avons appliqué le modèle de prédiction de rétention du personnel à nos données d’employés dans Tableau Prep pour obtenir un score de probabilité qu’un employé restera avec l’entreprise.

Nous avons obtenu les résultats suivants :

![Une table avec un champ dans la colonne ID employé sélectionnée.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_predictions_results2.png)

Examinons ce que ces résultats nous disent pour l’employé 2 :

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">question</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">prédiction</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">où est-ce&nbsp;?</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Quelle est la probabilité que cet employé reste&nbsp;?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Einstein Discovery prédit qu’il y a 81,38&nbsp;% de chances que l’employé reste dans l’entreprise.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Champ de prédiction</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Quels sont les facteurs qui influent sur ce résultat&nbsp;?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Les années avec le responsable actuel réduisent de 2,2&nbsp;% les chances que cet employé reste dans l’entreprise.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Champ Prédicteur&nbsp;1 (prédicteur principal)</p><p>Impact du Prédicteur&nbsp;1 (impact en pourcentage du prédicteur principal)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Qu’est-ce qui peut améliorer ce résultat prédit&nbsp;?</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">L’augmentation du salaire mensuel de l’employé entre 4923 et 5725 augmente de 3,86&nbsp;% la probabilité que l’employé reste dans l’entreprise.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Champ Amélioration&nbsp;1 (amélioration principale)</p><p>Impact de l’Amélioration 1 (impact, en pourcentage, du changement suggéré)</p></td></tr></tbody></table>