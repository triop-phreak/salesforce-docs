---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8314ec7e88369570ad1b1ec14e3009e494819e92d4be5ede4c6ce914c1b3224c
title: Créer des flux Tableau Prep avec Tableau Agent
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/prep/prep_einstein.md
canonical_url: https://help.tableau.com/current/prep/fr-fr/prep_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd96dc0334583cee06431aef505b00ee008f7730011449a6a6b34f720366cc93
description: Build Tableau Prep flows using Tableau Agent generative AI.
---
[Passer au contenu principal](#main-content)

# Créer des flux Tableau Prep avec Tableau Agent

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

_Pris en charge dans Tableau Prep Builder et la création Web Tableau Prep dans Tableau Cloud à partir de la version 2025.2, et de Tableau Server à partir de la version 2025.3._

Tableau Agent dans Tableau Prep est une fonctionnalité d’IA générative qui peut vous aider à nettoyer et à transformer vos données.Dans les versions précédentes, vous pouviez utiliser Tableau Agent pour vous aider à créer des champs calculés au fur et à mesure que vous construisiez votre flux.À partir de la version 2025.2, vous pouvez utiliser Tableau Agent pour vous aider à nettoyer vos données et créer votre flux, et aussi créer des champs calculés.Cette fonctionnalité est disponible dans Tableau Prep Builder et la création Web Tableau Prep dans Tableau Cloud et Tableau Server (à partir de la version 2025.3).

Pour utiliser Tableau Agent, décrivez simplement ce que vous aimeriez faire en langage naturel, par exemple « Diviser le champ Détails du vol en des champs séparés pour le vol, la date, la classe et le prix » ou « Modifier les valeurs du champ Date de commande sur Mois ».Tableau Agent vous renvoie un résumé décrivant comment accomplir votre tâche et suggère un ensemble d’étapes à appliquer à votre flux, et il crée même des calculs si nécessaire.

![Tableau Agent dans Tableau Prep montrant un plan de nettoyage des données dans un flux.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_plan_superstore.png)

En tant qu’humain aux commandes, vous pouvez examiner les étapes suggérées et appliquer chacune d’elles individuellement ou appliquer toutes les étapes du plan.Tableau Agent effectue les étapes pour vous, en créant votre flux et en ajoutant les modifications au volet Modifications.Vous pouvez interagir manuellement avec toutes les modifications apportées par Tableau Agent, par exemple modifier un calcul ou utiliser Annuler ou Refaire, et ainsi toujours garder le contrôle de votre flux.

![Tableau Agent dans Tableau Prep montrant les étapes et les modifications appliquées.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_plan_superstore_applied.png)

Tableau Agent peut effectuer une action unique, par exemple créer un champ calculé, ou des actions plus complexes nécessitant plusieurs étapes.Selon les actions nécessaires pour mener à bien la tâche, Tableau Agent vous montrera l’action unique que vous pouvez vérifier et appliquer, ou vous renverra un plan si la tâche exige des actions plus complexes et plusieurs étapes.Tableau Agent gère un maximum de 10 étapes.Si l’action nécessite plus de 10 étapes, divisez votre demande en plusieurs questions.

Tableau Agent prend en charge l’anglais (en\_US) et un sous-ensemble d’autres langues.Lorsque vous utilisez Tableau Agent dans Tableau Cloud ou Tableau Server (à partir de la version 2025.3), la langue utilisée dans la réponse de l’IA générative est basée sur la Langue définie dans Paramètres de Mon compte.Si le paramètre dans Paramètres de Mon compte est défini sur Indéterminé, le paramètre de langue du navigateur est utilisé à la place.

Lorsque vous utilisez Tableau Agent dans Tableau Desktop et Tableau Prep Builder, la langue utilisée dans la réponse de l’IA générative est basée sur la langue sélectionnée dans le menu Aide > Choisir la langue.Pour plus d’informations sur les langues prises en charge, voir [Langues et paramètres régionaux pris en charge par IA dans Tableau](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust.htm#supported_lingual).

## Tableau Agent et la confiance

Tableau Agent dans Tableau Cloud repose sur la [couche de confiance Einstein](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust_layer.htm) et hérite de toutes ses fonctionnalités de sécurité, gouvernance et confiance.Lorsque vous interagissez avec Tableau Agent, ni vos données ni vos conversations envoyées au modèle de langage de grande taille (LLM, ou Large Language Model) ne sont enregistrées dans le LLM, et aucune donnée client n’est jamais utilisée pour entraîner le modèle.Lorsque vous formulez une requête dans Tableau Prep, elle est envoyée à un modèle d’invite créé par Tableau.Le modèle d’invite demande au LLM de créer un plan ou un ensemble d’étapes pour votre tâche afin que vous puissiez examiner les étapes suggérées renvoyées par Tableau Agent avant de les appliquer à votre flux.

Tableau Agent n’utilise que les sources de données auxquelles votre flux est connecté, et dans le cas de Tableau Prep, seules les données des tables de l’étape sélectionnée sont envoyées à l’invite et au LLM, et non toutes les données de votre flux.

Tableau Agent ne connaît aucune autre source de données Tableau et ne peut donc pas suggérer de contenu pertinent, ni répondre à des questions de traçabilité des données ou encore des questions de connaissances générales.Les stratégies définies par l’utilisateur pour la sécurité au niveau des lignes et des colonnes sont respectées.Les données auxquelles un utilisateur a accès lors de l’utilisation de Tableau Agent sont conformes à toutes les stratégies de sécurité en vigueur au niveau des lignes ou des colonnes.

Lorsque vous ouvrez Tableau Agent pour la première fois, il indexe vos données afin de comprendre le contexte.Tableau Agent peut ainsi renvoyer des résultats pertinents en fonction de vos questions et de votre source de données.Les informations qu’il indexe comprennent les noms des colonnes et le type de données, ainsi que 5 exemples de lignes de la table référencée dans l’étape de flux.

La couche de confiance Einstein peut être utilisée pour masquer les données à caractère personnel (PII), en utilisant le masquage des données basé sur un modèle, avant qu’elles ne soient envoyées au LLM.À l’aide de techniques de machine learning et de correspondance de modèles, les données à caractère personnel dans les requêtes sont remplacées par des jetons génériques, puis affichées avec les valeurs d’origine dans la réponse.Pour plus d’informations sur la configuration du masquage des données, consultez [Sélection des données à masquer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) dans l’aide de Salesforce.Pour ajouter une couche de protection supplémentaire, la couche de confiance Einstein garantit qu’après avoir traité la requête et la réponse, le LLM oublie à la fois l’un et l’autre.

Si vous l’utilisez dans Tableau Server (à partir de la version 2025.3), Tableau Agent ne s’appuie pas sur la couche de confiance Einstein.Au lieu de cela, vous vous connectez directement à votre fournisseur de modèles de langage de grande taille.Pour plus d’informations, consultez [IA dans Tableau et la confiance](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust.htm).

## Considérations sur la facturation de Tableau Agent

**Remarque** : à compter d’octobre 2025, la fonctionnalité IA dans Tableau ne consomme plus de crédits Requêtes Einstein pour l’utilisation de l’IA.D’autres services, tels que les services Data 360, peuvent, quant à eux, continuer à consommer d’autres types de crédits.Les crédits Data 360 incluent les crédits de services de données et les crédits Flex.Le type et le nombre de crédits consommés varient en fonction du modèle de crédit que vous avez choisi pour votre organisation Salesforce.Pour plus d’informations, consultez [FAQ sur les mises à jour de la grille tarifaire des requêtes Einstein et des crédits flexibles](https://help.salesforce.com/s/articleView?id=005197697&type=1) et [Considérations relatives à la facturation pour l’audit et les commentaires](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) dans le Centre d’aide de Salesforce.

Lorsque vous utilisez les fonctionnalités d’IA générative en étant connecté à Tableau Cloud, elles peuvent consommer des crédits Data 360 si vous utilisez la fonctionnalité Collecte et stockage des données Einstein (également appelée Piste d’audit) dans le cadre de votre configuration d’IA dans Tableau.Pour plus d’informations, consultez [Utilisation d’IA dans Tableau](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_usage.htm).

Vous pouvez afficher votre consommation de crédits dans votre organisation Salesforce à l’aide de tableaux de bord prédéfinis et du portefeuille numérique. Vous pouvez aussi vous connecter à vos données Data 360 depuis Tableau et créer des visualisations à l’aide des données des tables du portefeuille numérique. Pour plus d’informations, consultez [Afficher la consommation de crédits](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_usage_view.htm).

## Actions prises en charge par Tableau Agent pour Tableau Prep

Tableau Agent n’a pas encore accès à toutes les fonctionnalités de Tableau Prep, mais vous pouvez toujours interagir avec votre flux pour effectuer ces actions manuellement.Par exemple, à l’heure actuelle, Tableau Agent ne peut créer un flux que de manière linéaire.Si vous avez besoin de ramifier votre flux, vous devrez le faire manuellement.

Vous trouverez ci-dessous la liste des actions de transformation que Tableau Agent prend en charge actuellement.Pour plus d’informations sur les limitations de Tableau Agent, consultez [Limitations de Tableau Agent pour Tableau Prep](#Tableau) plus loin dans cette rubrique.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><th>Action de transformation</th><th>Prise en charge par Tableau Agent</th></tr><tr><td><p><a href="https://help.tableau.com/current/prep/fr-fr/prep_explore.htm" class="xref">Examiner vos données</a></p></td><td><ul><li><p>Filtrer les données</p><ul><li><p>Créer des calculs de filtre (dans le cadre d’un plan de flux)</p></li><li><p>Filtrer les valeurs null</p></li><li><p>Filtrer les valeurs par plage de dates et d’heures</p></li><li><p>Filtrer les valeurs par filtre de dates relatives</p></li></ul></li><li><p>Supprimer des champs</p></li><li><p>Modifier les types de données</p></li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/prep/fr-fr/prep_clean.htm" class="xref">Nettoyer et organiser les données</a></td><td><ul><li><p>Appliquer des opérations de nettoyage rapide</p><ul><li><p>Mettre en majuscules</p></li><li><p>Mettre en minuscules</p></li><li><p>Écrire les initiales en majuscules</p></li><li><p>Supprimer tous les espaces</p></li><li><p>Supprimer les espaces supplémentaires</p></li><li><p>Supprimer les lettres</p></li><li><p>Supprimer les nombres</p></li><li><p>Supprimer toute la ponctuation</p></li><li><p>Supprimer des espaces</p></li></ul></li><li><p>Créer des calculs (individuellement ou dans le cadre d’un plan de flux)</p></li><li><p>Renommer des champs</p></li><li><p>Convertir un format de date</p></li><li><p>Scinder des valeurs</p></li><li><p>Identifier les lignes en double</p></li><li><p>Combler les lacunes dans des données séquentielles</p><ul><li><p>Étape Créer de <span class="uicontrol">nouvelles lignes</span> pour générer les lignes manquantes et définir les options de configuration</p></li></ul></li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/prep/fr-fr/prep_pivot.htm" class="xref">Permuter vos données</a></td><td><ul><li><p>Permuter les colonnes en lignes</p></li><li><p>Permuter les lignes en colonnes</p></li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/prep/fr-fr/prep_combine.htm" class="xref">Agréger, lier ou réunir des données</a></td><td><ul><li><p>Créer des étapes d’agrégation</p></li><li><p>Agréger et regrouper les valeurs dans le cadre de l’étape d’agrégation</p></li></ul></td></tr></tbody></table>

## Prise en main de Tableau Agent

Tableau Agent est disponible via un volet de conversation dans l’environnement de création Web d’un site Tableau Cloud ou d’un site Tableau Server (à partir de la version 2025.3) ou dans Tableau Prep Builder lorsque vous êtes connecté à un site Tableau Cloud ou Tableau Server configuré pour activer Tableau Agent.

Pour accéder à Tableau Agent :

- **Remarque** : connectez-vous à un site Tableau Cloud avec Tableau+ et une connexion à une organisation Salesforce sur laquelle l’IA générative Einstein est configurée pour utiliser les fonctionnalités Tableau Agent dans Tableau Prep.Vous devez également disposer des autorisations d’accès nécessaires à Tableau Agent.Pour plus d’informations, consultez [Activer l’IA dans Tableau pour votre site](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm).
    
    - Si vous n’avez pas Tableau+ mais que vous souhaitez essayer Tableau Agent, vous pouvez [vous inscrire](https://www.tableau.com/fr-fr/products/trial) à un essai gratuit de Tableau Cloud qui inclut désormais les fonctionnalités de Tableau Agent.
- **Tableau Server** (à partir de la version 2025.3) : connectez-vous à un site Tableau Server sur lequel la fonctionnalité IA dans Tableau est configurée et activée pour Tableau Prep.Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-fr/sites_gai_server.htm).
    
    **Remarque** : à partir de la version 2026.3, si Tableau Server se connecte à un fournisseur LLM via une passerelle personnalisée et utilise l’authentification OAuth, vous devrez d’abord ouvrir un classeur Tableau sur le Web où Tableau Agent est activé, lancer Tableau Agent et suivre les invites pour vous connecter à votre passerelle LLM.Vous pouvez ensuite revenir à Tableau Prep pour utiliser Tableau Agent.
- **Tableau Prep Builder** : connectez-vous à un site Tableau Cloud avec Tableau+ ou à un site Tableau Server.La fonctionnalité IA dans Tableau doit également être activée pour Tableau Prep.

Tableau Agent n’est pas en mesure de se connecter à vos sources de données, d’intégrer des données supplémentaires pour vous, d’optimiser l’échantillonnage ou de créer des étapes des données entrantes.Commencez donc par vous connecter à vos données et importez les tables avec lesquelles vous souhaitez travailler dans l’espace de travail Flux.

### Essai gratuit de Tableau Agent dans Tableau Prep

_Pris en charge dans Tableau Prep Builder et la création Web Tableau Prep dans Tableau Cloud à partir de la version 2026.3.1._

Si vous n’avez pas Tableau+, mais que vous disposez d’un site Tableau Cloud existant, vous pouvez essayer gratuitement Tableau Agent dans Tableau Prep.« Essayer l’IA » est un essai gratuit de 60 jours qui vous permet d’explorer la création de flux et la transformation de vos données dans Tableau Cloud en utilisant toutes les fonctionnalités offertes aux utilisateurs qui ne sont pas en mode essai et décrites dans cette rubrique.

Par défaut, Tableau Agent dans Tableau Prep est disponible pour tous les utilisateurs de votre site.Si vous souhaitez que seul un sous-ensemble de vos utilisateurs puisse tester Tableau Agent dans Tableau Prep, vous pouvez limiter l’accès à des groupes d’utilisateurs spécifiques.

En dehors de la version d’évaluation, Tableau Agent dans Tableau Prep nécessite une édition sous licence de Tableau+.Au terme de la version d’évaluation, contactez votre représentant commercial pour acheter une édition de licence Tableau+ afin de continuer à avoir accès.

« Essayer l’IA » est le seul moyen de tester Tableau Agent dans Tableau Prep sur un site Tableau existant.« Essayer l’IA » ne donne pas accès à d’autres fonctionnalités d’IA dans Tableau, telles que Tableau Agent pour la création Web ou Tableau Agent pour les tableaux de bord Tableau.La seule façon de tester ces fonctionnalités d’IA dans Tableau est de tester un nouveau site Tableau Cloud.Pour plus d’informations, consultez [Activer IA dans Tableau avec une version d’évaluation sur un nouveau site Tableau Cloud](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm#GenAI_trial).

Pour plus d’informations sur l’activation d’Essayer l’IA pour Tableau Prep, consultez [Essayer Tableau Agent sur un site existant](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm#try-tableau-agent--on-an-existing-site).

![Flux Tableau Prep affichant Tableau Agent avec la bannière d’essai gratuit indiquant le temps restant de la version d’évaluation.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_tab_agent_try_AI.png)

### Lancer Tableau Agent

Vous pouvez lancer Tableau Agent depuis la barre d’outils dans Tableau Prep Builder ou la création Web Tableau Prep dans Tableau Cloud ou Tableau Server (à partir de la version 2025.3), ou depuis la boîte de dialogue de calcul.Pour plus d’informations sur le lancement de Tableau Agent depuis la boîte de dialogue de calcul, consultez [Créer des champs calculés avec Tableau Agent](#Create) dans cette rubrique.

1. Dans le volet Flux, sélectionnez l’icône Tableau Agent dans la barre d’outils à côté de Alertes.
    
    **Remarque** : si vous ne voyez pas l’icône, vérifiez que vous êtes connecté à un site Tableau Cloud (Serveur > Connexion dans Tableau Prep Builder) ou un site Tableau Server sur lequel la fonctionnalité IA dans Tableau pour Prep est activée.Tableau Cloud requiert Tableau+ et vous devez également disposer des autorisations nécessaires pour Tableau Agent.
    
    ![Le volet Flux de Tableau Prep affichant l’icône Tableau Agent](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_tab_agent_icon.png)
2. Lorsque le volet s’ouvre, cliquez sur J’ai compris pour confirmer que vous avez pris connaissance de la clause de non-responsabilité et démarrez.Vous devrez peut-être défiler vers le bas pour voir le bouton.
    
    ![La page Flux de Tableau Prep affichant le volet Tableau Agent.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_tab_agent_launch.png)

### Nettoyer et préparer des données avec Tableau Agent

_L’exemple de cette section utilise les données d’un défi lancé par [Preppin Data](https://www.preppindata.com/challenges)._

Tableau Agent n’est pas un chatbot ouvert‌.Il fonctionne uniquement au sein de votre ensemble de données et effectue un ensemble spécifique d’actions liées au nettoyage et à la transformation des données de votre flux.Par exemple, Tableau Agent peut vous aider à scinder des champs, à permuter ou à agréger vos données, mais il ne peut pas répondre à des questions ouvertes du type « Parle-moi de ce flux » ou « Parle-moi de la table Commandes plus en détail ».

**Remarque** : actuellement, Tableau Agent ne peut pas exécuter le flux ou programmer son exécution, ni créer des étapes de sortie, ni vous aider lors de certains types d’étapes, comme les étapes de jointure, d’union, de script ou de prédiction.Pour plus d’informations, consultez [Limitations de Tableau Agent pour Tableau Prep](#Tableau).

1. Dans le volet Flux, sélectionnez l’étape à laquelle vous souhaitez que Tableau Agent applique l’action de nettoyage.Sélectionnez un type d’étape, par exemple saisie de données, nettoyage ou autre étape prise en charge.
    
    Actuellement, étant donné que Tableau Agent fonctionne sur la base d’une étape spécifique, vous devez donc d’abord sélectionner l’étape à laquelle vous souhaitez effectuer une action.Si vous souhaitez effectuer des opérations de nettoyage sur des tables présentes dans des étapes séparées, vous devrez effectuer cette opération une étape à la fois.
2. Dans le volet Tableau Agent, décrivez l’action pour laquelle vous sollicitez l’aide de Tableau Agent.
    
    ![Un flux Tableau Prep avec le volet Tableau Agent ouvert affichant une action demandée.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_agent_request.png)
    
    > [!TIP]
    > 
    > **Conseil** : pour optimiser les résultats obtenus avec Tableau Agent, soyez précis dans votre requête et fournissez autant de détails que possible pour aider Tableau Agent à comprendre le contexte.Dans cet exemple, la valeur de notre champ utilise deux délimiteurs différents.En incluant ces informations dans la requête **Peux-tu diviser le champ Détails du vol pour que j’aie des champs séparés pour la date, le numéro de vol, le départ, la destination, la classe et le prix ?Dans le champ Détails du vol, les données « Départ » et « Destination » s’affichent avec un tiret.Par exemple « Tokyo-New York ».**Tableau Agent peut alors mieux comprendre la requête et suggérer les actions appropriées.
3. Lorsque votre requête est prête, cliquez sur la flèche dans la zone de texte pour la transmettre à Tableau Agent.Tableau Agent indexe les données dans l’étape que vous avez sélectionnée pour évaluer votre requête par rapport aux données.Ensuite, la requête est transmise à un modèle d’invite, qui est ensuite transmis au modèle de langage de grande taille (LLM) qui traite les données et renvoie un plan.
4. Passez en revue les étapes du plan en développant chacune d’elles.
    
    ![Flux Tableau Prep montrant le volet Tableau Agent renvoyant un plan de scission d’un champ.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_agent_plan.png)
5. Cliquez sur Appliquer pour appliquer chaque étape individuellement ou cliquez sur Appliquer tout, dans quel cas Tableau Agent appliquera toutes les étapes du plan.
    
    ![Un flux Tableau Prep avec le volet Tableau Agent ouvert, affichant toutes les étapes du plan appliquées.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_agent_plan_apply_all.png)
6. Évaluez le résultat pour vous assurer que Tableau Agent a fait ce que vous attendiez.Une coche verte apparaît à côté de chaque étape qui a été menée à bien.Vous pouvez évaluer et modifier toutes les modifications répertoriées dans le volet Modifications et également mettre à jour la description ajoutée à l’étape dans le volet Flux.
7. Continuez à demander à Tableau Agent de nettoyer vos données, puis ajoutez une étape Sortie afin de terminer votre flux.
    
    ![Un flux Tableau Prep avec Tableau Agent ouvert, affichant la prochaine requête et la réponse d’action.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_agent_plan_next_request.png)

## Créer des champs calculés avec Tableau Agent

_Pris en charge dans la création Web Tableau Prep dans Tableau Cloud, Tableau Server à partir de la version 2025.3 et Tableau Prep Builder à partir de la version 2025.2._

Grâce à Tableau Agent, il n’a jamais été aussi facile de créer des champs calculés.Lancez Tableau Agent depuis la boîte de dialogue Calcul, décrivez simplement un calcul et Tableau Agent créera la formule, ce qui vous permet d’ajouter en un seul clic des champs calculés puissants à vos flux Prep.Auparavant, la création de formules pour les champs calculés nécessitait une compréhension des objets et des champs, des fonctions disponibles et de diverses limitations basées sur les types de données, les types de formules, etc.

Tableau Agent simplifie grandement la tâche de création de fonctions personnalisées.Désormais, aussi bien les utilisateurs techniques que non techniques peuvent facilement créer des calculs en langage simple.Avec la possibilité de créer rapidement et efficacement des champs de formule au niveau des lignes et des formules récapitulatives à partir de descriptions en langage naturel, vous pouvez effectuer la préparation des données, ce qui facilite et accélère la combinaison, la mise en forme et le nettoyage des données à des fins d’analyse.

## Créer des champs calculés

**Remarque** : à partir de la version 2025.2, lorsque vous demandez de l’aide à Tableau Agent pour un calcul, un volet Conversation s’ouvre pour que vous puissiez poser des questions, plutôt que poser des questions directement dans la boîte de dialogue de calcul.

1. Cliquez sur une étape de nettoyage dans le volet Flux.
2. Dans la barre d’outils du volet Profil, cliquez sur Créer un champ calculé, ou dans une fiche de profil ou une grille de données, cliquez sur le menu Options supplémentaires ![](/tableau/current/fr-fr/prep/fr-fr/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Calcul personnalisé.
    
    ![La boîte de dialogue de calcul de Tableau Prep affichant le bouton Créer avec Tableau Agent.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_calc_agent_256.png)
3. Cliquez sur Créer avec Tableau Agent.La boîte de dialogue de calcul se ferme et le volet Tableau Agent s’ouvre.
4. Dans le volet Conversation, sélectionnez J’ai compris pour confirmer que vous avez pris connaissance de la décharge de responsabilité, puis démarrez.
    
    ![Page de flux Tableau Prep avec affichage du volet Tableau Agent et du message de bienvenue.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_agent_calc_pane_welcome.png)
5. Étant donné que vous avez ouvert Tableau Agent depuis la boîte de dialogue de calcul, il est déjà rempli avec votre intention.Dans la zone de texte de Tableau Agent, décrivez le calcul souhaité.Fournissez autant de détails que possible afin d’obtenir les meilleurs résultats possibles.
    
    ![Flux Tableau Prep montrant Tableau Agent avec une requête de calcul.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_agent_calc_dialog_request.png)
6. Lorsque votre requête est prête, cliquez sur la flèche dans la zone de texte pour la transmettre à Tableau Agent.
    
    ![Flux Tableau Prep montrant Tableau Agent avec une réponse à une requête de calcul.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_agent_calc_dialog_response.png)
    
    **Remarque** : si Tableau Agent ne peut pas fournir un calcul valide, vous pouvez nous faire part de vos commentaires.
7. Évaluez le résultat pour vous assurer que c’est ce que vous recherchez.Cliquez sur Modifier pour ouvrir la boîte de dialogue de calcul et personnalisez le calcul manuellement et appliquez-le. Sinon, cliquez sur Appliquer et Tableau Agent ajoute le calcul à votre flux.
    
    ![Flux Tableau Prep avec Tableau Agent appliquant un nouveau champ calculé.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_agent_calc_dialog_applied.png)

### Exemples de calcul

**Remarque** : parfois, Tableau Agent affiche le calcul suggéré dans le volet Tableau Agent pour que vous puissiez le vérifier et l’appliquer, et parfois, il n’affiche qu’une description résumée que vous pouvez appliquer, puis vérifier et modifier dans le volet Modifications.

#### Exemple de calcul 1 :

Rapide : _Écrire un calcul pour trouver le nom du mois des commandes dans le champ Date de commande._

![Volet Tableau Agent affichant une suggestion de calcul pour extraire le nom du mois du champ Date de commande.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_agent_calc_ex1.png)

![La boîte de dialogue de calcul affichant le calcul résultant à partir de Tableau Agent.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_agent_calc_dialog_result_ex1.png)

![](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_calc_month.png)

#### Exemple de calcul 2 :

Rapide : _Écrire un calcul pour limiter les valeurs du champ Quantité à une valeur maximale de 10._

![Tableau Agent montrant une suggestion de calcul pour limiter le nombre de valeurs du champ Quantité à un maximum de 10.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_agent_calc_ex2.png)

Dans cet exemple, une invite supplémentaire est ajoutée pour affiner les calculs afin de conserver les valeurs supérieures au seuil.

Rapide : _Si la quantité est supérieure à 10, la remplacer par le texte « Au-dessus du seuil » et conserver les valeurs d’origine._

![Tableau Agent affichant une itération de l’invite à affiner les résultats du calcul.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_agent_calc_ex3.png)

![Le résultat fourni par Tableau Agent appliquant le calcul affiné pour la quantité limitée.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_agent_calc_result_ex3.png)

## Conseils pour obtenir des résultats optimaux

Tableau Agent fait de son mieux pour comprendre votre intention et vos données.Mais il est encore en cours d’apprentissage.Utilisez les conseils suivants pour aider Tableau Agent à fonctionner de manière optimale et à vous fournir d’excellents résultats.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><th>Conseil</th><th>Problème</th><th>Solution</th></tr><tr><td><b>Formulez explicitement votre intention</b></td><td>Tableau Agent fait de son mieux pour déduire votre intention, mais il peut arriver que sa compréhension ne soit pas correcte.</td><td>Si vous souhaitez que Tableau Agent scinde un champ, indiquez-lui les champs que vous souhaitez qu’il crée.Ou si vous souhaitez que Tableau Agent crée un calcul, commencez par exemple votre requête par la phrase «&nbsp;Créer un calcul qui...&nbsp;»</td></tr><tr><td><b>Masquez les champs non pertinents</b></td><td>Des champs qui portent le même nom dans votre ensemble de données peuvent être sources de confusion pour Tableau Agent.</td><td>Masquez les champs dont vous n’avez pas besoin et Tableau Agent n’utilisera pas ces champs masqués.</td></tr><tr><td><b>Attention aux synonymes</b></td><td>Tableau Agent est capable de comprendre les synonymes courants.Par exemple, il saurait que les «&nbsp;titres&nbsp;» et «&nbsp;films&nbsp;» peuvent s’appliquer à un champ appelé «&nbsp;films&nbsp;».Par contre, il ne connaît aucune terminologie ou acronyme spécifique à votre entreprise que vous pouvez éventuellement utiliser.</td><td>Reportez-vous aux champs spécifiques qui vous intéressent pour aider Tableau Agent à être plus précis.</td></tr><tr><td><b>Utilisez un langage spécifique dans vos demandes</b></td><td>Tableau Agent peut analyser votre source de données à la recherche des noms de champs et des données de ces champs, mais il ne comprend pas vraiment les données comme le ferait un humain.</td><td>Plus votre requête contient de détails, plus Tableau Agent est en mesure de fournir une visualisation pertinente.</td></tr><tr><td><b>Décomposez les tâches complexes</b></td><td>Tableau Agent peut créer un plan par étapes, mais il peut avoir du mal à mener à bien plusieurs tâches complexes dans un seul plan d’envergure.</td><td><p>Décomposez vos tâches en différentes parties et répétez le processus.Par exemple&nbsp;:</p><ul><li><p>&lt;Task 1=""&gt; "Scinder mon champ Vol en "Vol", "Date", "Prix" et "Destination""</p></li><li><p>&lt;Task 2=""&gt; "Modifier le type de données "Prix" sur Décimal et le champ "Date" sur Date et heure"</p></li></ul></td></tr><tr><td><b>Posez uniquement des questions sur vos données</b></td><td>Tableau Agent n’est pas un chatbot à usage général.Il ne peut pas répondre à des questions consultatives telles que «&nbsp;comment nettoyer mes données&nbsp;?&nbsp;» ou des questions générales telles que «&nbsp;quelle est la meilleure race de chat pour un animal de compagnie&nbsp;?&nbsp;»</td><td>Posez des questions ciblées sur l’exécution d’actions de nettoyage spécifiques de vos données et l’itération du processus pour les résultats.</td></tr></tbody></table>

## Aidez Tableau Agent à s’améliorer

Tableau Agent est encore en cours d’apprentissage.Par exemple, certains calculs créés par Tableau Agent ne seront pas écrits comme vous l’attendiez.Dans ce cas, vos commentaires sur ce qui ne va pas dans le calcul aident Tableau Agent à continuer de s’améliorer pour créer des calculs de plus en plus précis.

![](/tableau/current/fr-fr/prep/fr-fr/Img/prep_en_calc_feedback.png)

## Limitations de Tableau Agent pour Tableau Prep

Tableau fournit des outils puissants pour l’analyste humain, et il en va de même pour Tableau Agent.La fonction IA dans Tableau n’est pas destinée à remplacer les analystes et les explorateurs de données. Elle est là pour vous donner un coup de main.Votre participation au processus est cruciale.

### Types d’analyses

Tableau Agent ne prend pas encore en charge les questions de type consultatif, telles que « Que fait ce flux ? », « Peux-tu m’expliquer ce calcul ? » ou vous aider à résoudre les problèmes de votre flux, par exemple « Comment corriger cette erreur ? »Au lieu de cela, demandez-lui de vous assister dans des tâches de nettoyage spécifiques, telles que « Extraire le code bancaire du code de transaction » ou « Additionner les transactions par banque et par mois ».

### Fonctionnalités non prises en charge

Actuellement, Tableau Agent peut prendre en charge de nombreuses opérations de nettoyage courantes dont vous avez besoin.Mais ce n’est que le début.Voici quelques-unes des opérations qu’il ne peut pas encore prendre en charge.Cependant, vous avez toujours la possibilité d’interagir avec le flux et d’effectuer n’importe laquelle de ces tâches manuellement.

- Choisir une source de données pour vous ou ajouter des données au flux, par exemple des unions d’entrée
- Procéder à des modélisations de données, telles que des jointures et des unions
- Prendre en charge certains types d’étapes, par exemple les prédictions, les scripts et les étapes de sortie
- Fournir une réponse qui nécessite l’analyse de plus d’une étape du flux
- Ramifier le flux.Actuellement, Tableau Agent ne peut créer que des étapes linéaires.
- Optimiser votre flux (aide à l’échantillonnage des données ou à l’amélioration des performances)
- Prendre en charge certaines fonctionnalités (paramètres, recommandations, permutation à l’aide de la recherche avec caractères génériques, etc.)
- Exécuter ou planifier votre flux
- Prendre en charge toutes les langues.Tableau Agent prend en charge l’anglais (en\_US) et un sous-ensemble d’autres langues.Si les noms et valeurs des champs de votre source de données ne sont pas dans la même langue que vos paramètres de langue utilisateur ou ne sont pas identiques à la langue dans laquelle vous interagissez avec Tableau Agent, utilisez le nom et les valeurs exacts du champ dans vos demandes.Pour plus d’informations sur les langues actuellement prises en charge par Tableau Agent, consultez [Langues et paramètres régionaux pris en charge par IA dans Tableau](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust.htm#supported_lingual).