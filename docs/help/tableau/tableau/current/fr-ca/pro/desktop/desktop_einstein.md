---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16ce36934756d58a365bfaf35f7567e4f6b601318e89329e2d3b23625c5f0ebe
title: Créer des vues et explorer les données avec Tableau Agent
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/desktop_einstein.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/desktop_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dadbeff7595c2142fee5643583c4c09bb4d6a18e748f4af212f9a47b3fcc4bf1
description: Build views and explore data using the generative AI Tableau Agent in Tableau Desktop.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer des vues et explorer les données avec Tableau Agent

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

_Pris en charge dans Tableau Desktop 2025.1 et les versions ultérieures._

Tableau Agent est une fonctionnalité d’IA générative disponible dans Tableau Desktop, dans Tableau Cloud et dans Tableau Server (2025.3 et versions ultérieures), qui utilise un assistant conversationnel qui pourra vous aider à découvrir des connaissances.

Avec Tableau Agent, vous pouvez :

- Explorer vos données
- Créer des visualisations
- Créer et expliquer des calculs
- Configurez Tableau Agent dans les paramètres de tableaux de bord.

Connectez-vous à un classeur ou à une source de données et effectuer des analyses visuelles en utilisant le langage naturel.Utilisez Tableau Agent conjointement avec l’interface utilisateur de Tableau pour obtenir des aperçus plus rapidement.Avec Tableau Agent, il n’est plus nécessaire de plonger dans l’inconnu.

![Feuille de calcul Tableau Desktop affichant l’écran d’accueil de Tableau Agent.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/tab_gai_desktop_welcome.png "onglet")

Tableau Agent peut vous assister pour certaines tâches comme :

- **Accélérer vos analyses** : Tableau Agent peut suggérer des questions analytiques basées sur vos données.
- **Créer une visualisation** : « Combien de films d’action ont été réalisés par chaque réalisateur? »
- **Choisir le meilleur type de graphique pour une analyse** : « Montrez-moi la répartition des notes des élèves »
- **Effectuer une analyse dans le temps** : « Quel est le mois où le nombre de donateurs a le plus augmenté par rapport au mois précédent? »
- **Créer des champs calculés** : « Créer un champ qui calcule la différence entre les dates d’ouverture et de clôture d’un dossier et l’arrondir aux semaines »
- **Expliquer les calculs** : « Expliquer le calcul des Jours effectifs avant l’expédition »
- **Filtrer et trier les données** : « Ne considérez que les eaux salées et montrez-moi les poissons avec les plus petites palettes d’aquarium »

## Tableau Agent dans les tableaux de bord

Tableau Agent dans les tableaux de bord permet aux utilisateurs de tableaux de bord d’obtenir un résumé du tableau de bord ou de trouver rapidement des connaissances.Les utilisateurs peuvent également poser des questions approfondies sur leurs données en utilisant un langage naturel.

**Remarque** : Depuis la version 2026.3 de Tableau Desktop, vous pouvez configurer Tableau Agent uniquement dans les paramètres de tableau de bord.Pour accéder à cette fonctionnalité, vous devez être connecté à un site Tableau Cloud avec Tableau Cloud+ ou Tableau+ (ou un site d’essai Tableau Cloud) sur lequel Tableau Agent est activé dans les tableaux de bord.Tableau Agent dans les tableaux de bord n’est pas disponible si vous êtes connecté à un site Tableau Server.Pour utiliser les fonctionnalités complètes de Tableau Agent dans les tableau de bord, ouvrez votre tableau de bord sur le Web.Pour plus d’informations, consultez [Tableau Agent dans les tableaux de bord](https://help.tableau.com/current/pro/desktop/fr-ca/dashboard_narratives_overview.htm).

### Configurer Tableau Agent dans les tableaux de bord

Pour permettre aux utilisateurs de votre tableau de bord d’accéder aux fonctionnalités « Vue d’ensemble du tableau de bord », « Connaissances du tableau de bord » et « Q et R de tableau de bord », vous pouvez activer ou désactiver chaque fonctionnalité individuellement.

**Remarque** : Vous devez également leur accorder les autorisations « Accès par l’IA » et « Requête de données complètes ».Lorsque vous accordez ces autorisations à vos utilisateurs, toutes les fonctionnalités sont activées par défaut et accessibles dans le tableau de bord.Depuis la version 2026.3.1, les utilisateurs peuvent également demander des autorisations directement dans Tableau Agent.Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/online/fr-ca/permissions.htm#DashboardAgent).

Tableau Agent dans les tableaux de bord prend en charge les fonctionnalités suivantes :

- **Q et R de tableau de bord** : permet aux utilisateurs de poser des questions de type « Quoi » et « Pourquoi » en langage naturel.Par exemple : « Quels établissements de soins d’urgence en Californie ont un temps d’attente moyen supérieur à 90 minutes? »« Pourquoi le ‘‘Client A’’ affiche-t-il un bénéfice négatif important? »Cette fonctionnalité permet aux utilisateurs d’approfondir les données du tableau de bord, et de la source de données sous-jacente si les autorisations de requête de données complètes leur sont accordées.
- **Vue d’ensemble du tableau de bord** : analyse les visualisations d’un tableau de bord et génère une synthèse qui permet à l’utilisateur Viewer de comprendre en quoi consiste le tableau de bord.Cela lui permet d’appréhender rapidement le contexte du tableau de bord et de savoir qu’il lui est destiné.
- **Connaissances du tableau de bord** : crée un ensemble de synthèses des connaissances basé sur les visualisations du tableau de bord.Grâce à la fonctionnalité Connaissances du tableau de bord, les utilisateurs de tableaux de bord peuvent rapidement se concentrer sur les connaissances les plus pertinentes, une visualisation à la fois.
    
    ![Volet des paramètres de configuration de Tableau Agent.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/tab_gai_dashboard_config_desktop_264.png)

En tant qu’auteur de tableau de bord, vous pouvez également modifier les paramètres des connaissances pour n’inclure que les visualisations que vous souhaitez que la fonctionnalité « Connaissances du tableau de bord »prenne en compte.

![Volet des paramètres de configuration de Tableau Agent affichant les options permettant d’inclure ou d’exclure des visualisations.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/tab_gai_dashboard_config_desktop_included_viz_264.png)

Pour plus d’informations, consultez « Explorer vos tableaux de bord avec Tableau Agent (bêta) »

## Tableau Agent et la confiance

Tableau Agent (dans Tableau Cloud) repose sur la [couche de confiance Einstein](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_einstein_trust_layer.htm) et hérite de toutes ses fonctionnalités de sécurité, de gouvernance et de confiance.Lorsque vous interagissez avec Tableau Agent, les données et les conversations envoyées au grand modèle de langage (Large Language Model, LLM) ne sont pas enregistrées dans le LLM.Aucune donnée client n’est jamais utilisée pour entraîner le modèle.Pour plus d’informations sur l’IA dans Tableau et sur la couche de confiance Einstein, consultez [IA dans Tableau](https://help.tableau.com/current/tableau/fr-ca/about_tableau_gai.htm).

Dans Tableau Server (version 2025.3 et versions ultérieures), Tableau Agent n’utilise pas la couche de confiance Einstein.Au lieu de cela, vous serez directement connecté à votre fournisseur de grands modèles de langage.Pour plus d’informations, consultez [IA dans Tableau et Trust](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_einstein_trust.htm) et [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-ca/sites_gai_server.htm).

## Éléments à prendre en compte pour la facturation de Tableau Agent

**Remarque** : Depuis octobre 2025, l’IA dans Tableau ne consomme plus de crédits Einstein Request pour son utilisation de l’IA. D’autres services, comme les services Data 360, peuvent néanmoins consommer d’autres types de crédits. Les crédits Data 360 incluent les crédits Data Service et les crédits Flex. Le type et le nombre de crédits consommés varient en fonction du modèle de crédit que vous avez choisi pour votre organisation Salesforce. Pour plus d’informations, consultez [FAQ sur les mises à jour de la fiche de tarification des requêtes Einstein et des crédits Flex](https://help.salesforce.com/s/articleView?id=005197697&type=1) et [Considérations relatives à la facturation pour l’audit et les commentaires](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) dans le Centre d’aide de Salesforce.

Lorsque vous utilisez les fonctionnalités de l’IA générative et que vous êtes connecté à Tableau Cloud, celles-ci peuvent consommer des crédits Data 360 si vous utilisez la fonctionnalité de collecte et de stockage des données Einstein (également appelée piste d’audit) dans le cadre de votre configuration de l’IA dans Tableau. Pour plus d’informations, consultez [Utilisation de l’IA dans Tableau](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_usage.htm).

Si vous utilisez des fonctionnalités de l’IA générative lorsque vous êtes connecté à Tableau Server, vous vous connecterez au fournisseur de GML de votre organisation.Les demandes ne transitent pas par la couche de confiance Einstein et n’entraînent aucun frais supplémentaire.Votre utilisation sera facturée directement, conformément à votre entente spécifique avec le fournisseur de GML.Pour plus d’informations, consultez [Activer l’IA sur votre site Tableau Server.](https://help.tableau.com/current/server/fr-ca/sites_gai_server.htm)

## Prise en main de Tableau Agent

Vous pouvez lancer Tableau Agent en sélectionnant l’icône Agent ![Icône Tableau Agent](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/tab_gai_desktop_agent_icon.png) dans la barre d’outils à côté de Montrez-moi ou depuis la barre supérieure de l’éditeur de calcul.

L’icône ne s’affichera ou ne sera active que si les conditions suivantes sont remplies :

- **Tableau Cloud** : Vous disposez d’une connexion Internet active et êtes [connecté](https://help.tableau.com/current/pro/desktop/fr-ca/sign_in_server.htm#tableau-cloud) à un site Tableau Cloud sur lequel Tableau Cloud+ ou Tableau+ et l’IA dans Tableau sont activés pour la création Web.Vous devez également être autorisé à accéder à Tableau Agent.Pour plus d’informations, consultez [Activer l’IA dans Tableau pour votre site](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm).
    
    - Si vous n’avez pas de site Tableau Cloud avec Tableau Cloud+ ou Tableau+, mais que vous souhaitez essayer les fonctionnalités de Tableau Agent, vous pouvez vous inscrire à un essai gratuit de Tableau Cloud qui inclut les fonctionnalités de Tableau Agent.Pour démarrer votre essai, remplissez ce [formulaire](https://www.tableau.com/fr-ca/products/trial), ou contactez votre responsable de compte.
- **Tableau Server** (2025.3 et versions ultérieures) Vous êtes connecté à un site Tableau Server pour lequel l’IA dans Tableau est configurée et activée pour la création Web.Pour plus d’informations, consultez [Activer l’IA sur votre site Tableau Server](https://help.tableau.com/current/server/fr-ca/sites_gai_server.htm).
- Vous êtes sur un onglet de feuille de calcul et connecté à une source de données.
- Tableau Agent n’est pas disponible pour les histoires.À partir de la version 2026.3, si vous vous connectez à Tableau Cloud, vous pouvez configurer Tableau Agent dans les paramètres de tableaux de bord, mais aucune autre fonctionnalité n’est disponible.Tableau Agent dans les tableaux de bord n’est pas disponible si vous êtes connecté à un site Tableau Server.Pour plus d’informations, consultez [Tableau Agent dans les tableaux de bord](https://help.tableau.com/current/pro/desktop/fr-ca/dashboard_narratives_overview.htm).

L’utilisation de Tableau Agent est indiquée pour les extraits de données ou les données basées sur des fichiers afin d’améliorer les performances.Tableau Agent pour la création de visualisations fonctionne également avec des connexions en direct ou des fichiers téléversés avec les types de fichiers .hyper, .csv, .txt et .xlsx.Les cubes ne sont pas prises en charge actuellement.

Pour découvrir ce dont Tableau Agent est capable et savoir comment optimiser les résultats, consultez [Explorer vos données avec Tableau Agent](https://help.tableau.com/current/online/fr-ca/web_author_einstein.htm) et [FAQ sur Tableau Agent](https://help.tableau.com/current/online/fr-ca/web_author_einstein_faq.htm).