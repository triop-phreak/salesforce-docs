---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea5c84c23e9231247b2e49814577b50a404d34705b33c2afec53f7a1f8b5e999
title: Utiliser des scripts R et Python dans votre flux
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/prep/prep_scripts.md
canonical_url: https://help.tableau.com/current/prep/fr-fr/prep_scripts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7cf7b75a5747f9147c1dabe9d505d8854b0c76e770b92f5e0d904252270905a4
description: Overview about using R and Python scripts in a Tableau Prep flow for advanced operations.
---
[Passer au contenu principal](#main-content)

# Utiliser des scripts R et Python dans votre flux

Depuis la version 2019.3.1, vous pouvez utiliser des scripts R et Python pour effectuer des opérations de nettoyage plus complexes ou intégrer des données de modélisation prédictive dans votre flux. Les données sont transmises à partir du flux en entrée par l’étape de script R ou Python, puis renvoyées sous forme de données de sortie que vous pouvez continuer à nettoyer à l’aide des fonctionnalités et des fonctions de Tableau Prep Builder.

**Remarque** : la connexion aux scripts en tant qu’étape des données entrantes pour votre flux n’est pas encore prise en charge. En outre, les étapes de script ne sont pas encore prises en charge pour les flux créés ou publiés sur Tableau Cloud.

![Tableau Prep ajoute une étape de script.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_script_step2.png)

Configurez votre serveur Rserve ou votre serveur Tableau Python (TabPy) et ajoutez une étape de script à votre flux. Tableau Prep transmet les données à Rserve pour R ou au serveur Tableau Python (TabPy) pour Python et renvoie les données résultantes au flux sous la forme de table. Vous pouvez continuer à appliquer des opérations de nettoyage aux résultats et générer vos résultats pour analyse.

Lorsque vous créez votre script, vous devrez inclure une fonction qui spécifie un dataframe comme argument de la fonction. Pour retourner des champs différents de ceux que vous entrez, vous devrez inclure une fonction getOutputSchema dans votre script qui définit les types de sortie et de données. Sinon, la sortie utilisera les champs des données d’entrée.

Si vous créez ou modifiez des flux dans Tableau Server (à partir de la version 2020.4.1) qui incluent des étapes de script, Tableau Server doit également avoir une connexion à un serveur Rserve ou TabPy pour exécuter les étapes de script. Pour plus d’informations sur la configuration de R ou de Python à utiliser dans vos flux et sur la création de vos scripts, voir [Utiliser des scripts R (Rserve) dans votre flux](https://help.tableau.com/current/prep/fr-fr/prep_scripts._R.htm) ou [Utiliser des scripts Python dans votre flux](https://help.tableau.com/current/prep/fr-fr/prep_scripts_TabPy.htm).

Besoin d’aide pour déboguer un flux ? Essayez d’activer l’option Activer la journalisation des requêtes dans le menu Aide\>Paramètres et Performances. Pour plus d’informations, consultez [Activer la journalisation des requêtes](https://help.tableau.com/current/prep/fr-fr/prep_troubleshoot.htm#enable-query-logging).

## Autres articles de cette section