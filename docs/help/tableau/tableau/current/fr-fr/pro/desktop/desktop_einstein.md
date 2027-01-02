---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28322e7cf6f42c039c35980b11f8ee71e2c0ea9355deec970b9bb8134c1c0624
title: Créer des vues et explorer les données avec Tableau Agent
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/desktop_einstein.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/desktop_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 59c365fa3b686b5541acfb6e4c415e3f71250616d3ac8bb7632c5193b03a8171
description: Build views and explore data using the generative AI Tableau Agent in Tableau Desktop.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer des vues et explorer les données avec Tableau Agent

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

_Pris en charge dans Tableau Desktop à partir de la version 2025.1._

Tableau Agent est une fonctionnalité d’IA générative disponible dans Tableau Desktop, Tableau Cloud et Tableau Server (à partir de la version 2025.3). Sa mission est de vous aider à découvrir des insights à l’aide d’un assistant conversationnel.

Avec Tableau Agent, vous pouvez :

- Explorer vos données
- Créer des visualisations
- Créer et expliquer des calculs
- Configurer les paramètres de Tableau Agent dans les tableaux de bord.

Connectez-vous à un classeur ou à une source de données et utilisez le langage naturel pour effectuer une analyse visuelle.Utilisez Tableau Agent et l’interface utilisateur de Tableau conjointement pour accéder à des insights plus rapidement.Avec Tableau Agent, vous ne resterez plus les yeux fixés sur une page blanche.

![Feuille de calcul Tableau Desktop affichant l’écran de bienvenue de Tableau Agent.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/tab_gai_desktop_welcome.png "tab")

Tableau Agent vous assiste dans des tâches telles que :

- **Démarrage de votre analyse** : Tableau Agent peut suggérer des questions analytiques basées sur vos données
- **Création d’une visualisation** : « Combien de films d’action chaque réalisateur a-t-il réalisés ? »
- **Choix du type de graphique le plus adapté pour une analyse** : « Me montrer la répartition des notes des élèves »
- **Analyse de séries chronologiques** : « Quel mois a connu la plus forte croissance du nombre de donateurs par rapport au mois précédent ? »
- **Création de champs calculés** : « Créer un champ qui calcule la différence entre les dates d’ouverture et de clôture du dossier et arrondir aux semaines »
- **Explication de calculs** : « Expliquer le calcul Nombre de jours réels avant expédition »
- **Filtrage et tri de données** : « Considérer uniquement l’eau salée et me montrer les poissons adaptés aux petits aquariums »

## Tableau Agent dans les tableaux de bord

Tableau Agent dans les tableaux de bord permet aux utilisateurs de tableaux de bord d’obtenir un résumé du tableau de bord ou de trouver rapidement des insights.Ils peuvent également poser des questions approfondies sur leurs données en langage naturel.

**Remarque** : à partir de la version 2026.3, dans Tableau Desktop, vous ne pouvez configurer Tableau Agent que dans les paramètres du tableau de bord.Pour accéder à cette fonctionnalité, vous devez être connecté à un site Tableau Cloud avec Tableau Cloud+ ou Tableau+ (ou à un site d’évaluation Tableau Cloud) sur lequel Tableau Agent dans les tableaux de bord est activé.Tableau Agent dans les tableaux de bord n’est pas disponible en cas de connexion à un site Tableau Server.Pour utiliser toutes les fonctionnalités de Tableau Agent dans les tableaux de bord, ouvrez votre tableau de bord sur le Web.Pour plus d’informations, consultez [Tableau Agent dans les tableaux de bord](https://help.tableau.com/current/pro/desktop/fr-fr/dashboard_narratives_overview.htm).

### Configurer Tableau Agent dans les tableaux de bord

Pour que les utilisateurs de votre tableau de bord puissent accéder aux fonctionnalités Vue d’ensemble du tableau de bord, Insights de tableau de bord et Q&R de tableau de bord, vous pouvez activer ou désactiver chaque fonctionnalité.

**Remarque** : vous devez également leur accorder les autorisations Accès à l’IA et Requête sur les données complètes.Lorsque vous accordez ces autorisations à vos utilisateurs, toutes les fonctionnalités sont activées par défaut et disponibles sur le tableau de bord.À partir de la version 2026.3.1, les utilisateurs peuvent également demander des autorisations directement dans Tableau Agent.Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/online/fr-fr/permissions.htm#DashboardAgent).

Tableau Agent dans les tableaux de bord prend en charge les fonctionnalités suivantes :

- **Q&R de tableau de bord** : permet aux utilisateurs de poser des questions de type « Quoi » et « Pourquoi » en langage naturel.Par exemple : « Quels établissements de Californie classés comme soins d’urgence affichent un temps d’attente moyen > 90 minutes ? ».« Pourquoi « Client A » affiche-t-il un profit négatif important ? »Cette fonctionnalité permet aux utilisateurs d’approfondir la connaissance des données du tableau de bord ainsi que de la source de données sous-jacentes si les autorisations Requête sur les données complètes leur ont été accordées.
- **Vue d’ensemble du tableau de bord** : analyse les visualisations d’un tableau de bord et renvoie un résumé qui décrit au Viewer le sujet du tableau de bord.Ils peuvent ainsi comprendre rapidement le contexte du tableau de bord et déterminer s’il répond à leurs besoins.
- **Insights de tableau de bord** : crée un ensemble de résumé d’insights basés sur les visualisations du tableau de bord.Avec les Insights de tableau de bord, les consommateurs de tableau de bord peuvent rapidement se concentrer sur les insights les plus importants, visualisation par visualisation.
    
    ![Volet Configurer les paramètres de Tableau Agent.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/tab_gai_dashboard_config_desktop_264.png)

En tant qu’auteur de tableau de bord, vous pouvez également modifier les paramètres d’insights et inclure uniquement les visualisations que la fonctionnalité Insights de tableau de bord doit prendre en compte.

![Volet de configuration des paramètres de Tableau Agent affichant les options permettant d’inclure ou d’exclure des visualisations.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/tab_gai_dashboard_config_desktop_included_viz_264.png)

Pour plus d’informations, consultez Exploration de vos tableaux de bord avec Tableau Agent (bêta).

## Tableau Agent et la confiance

Tableau Agent (dans Tableau Cloud) repose sur la [couche de confiance Einstein](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust_layer.htm) et hérite de toutes ses fonctionnalités de sécurité, gouvernance et confiance.Lorsque vous interagissez avec Tableau Agent, les données et les conversations envoyées au modèle de langage de grande taille (LLM) ne sont pas enregistrées dans le LLM.Les données client ne sont jamais utilisées pour entraîner le modèle.Pour plus d’informations sur la fonction IA dans Tableau, basée sur la couche de confiance Einstein, consultez [L’IA dans Tableau](https://help.tableau.com/current/tableau/fr-fr/about_tableau_gai.htm).

Tableau Agent dans Tableau Server (à partir de la version 2025.3) n’utilise pas la couche de confiance Einstein.Au lieu de cela, vous vous connectez directement à votre fournisseur de modèles de langage de grande taille.Pour plus d’informations, consultez [IA dans Tableau et la confiance](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust.htm) et [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-fr/sites_gai_server.htm).

## Considérations sur la facturation de Tableau Agent

**Remarque** : à compter d’octobre 2025, la fonctionnalité IA dans Tableau ne consomme plus de crédits Requêtes Einstein pour l’utilisation de l’IA.D’autres services, tels que les services Data 360, peuvent, quant à eux, continuer à consommer d’autres types de crédits.Les crédits Data 360 incluent les crédits de services de données et les crédits Flex.Le type et le nombre de crédits consommés varient en fonction du modèle de crédit que vous avez choisi pour votre organisation Salesforce.Pour plus d’informations, consultez [FAQ sur les mises à jour de la grille tarifaire des requêtes Einstein et des crédits flexibles](https://help.salesforce.com/s/articleView?id=005197697&type=1) et [Considérations relatives à la facturation pour l’audit et les commentaires](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) dans le Centre d’aide de Salesforce.

Lorsque vous utilisez les fonctionnalités d’IA générative en étant connecté à Tableau Cloud, elles peuvent consommer des crédits Data 360 si vous utilisez la fonctionnalité Collecte et stockage des données Einstein (également appelée Piste d’audit) dans le cadre de votre configuration d’IA dans Tableau.Pour plus d’informations, consultez [Utilisation d’IA dans Tableau](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_usage.htm).

Si vous utilisez des fonctionnalités d’IA générative lorsque vous êtes connecté à Tableau Server, vous vous connecterez au propre fournisseur LLM de votre organisation.Les demandes ne transitent pas par la couche de confiance Einstein et n’entraînent aucune facturation associée.Votre utilisation sera facturée directement, conformément à votre contrat de fournisseur LLM spécifique.Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-fr/sites_gai_server.htm).

## Prise en main de Tableau Agent

Vous pouvez ouvrir Tableau Agent en sélectionnant l’icône Agent ![Icône Tableau Agent](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/tab_gai_desktop_agent_icon.png) dans la barre d’outils à côté de Montre-moi ou depuis la barre supérieure de l’éditeur de calcul.

L’icône ne s’affichera ou ne sera active que si les conditions suivantes sont remplies :

- **Tableau Cloud** : vous disposez d’une connexion Internet active et vous êtes [connecté](https://help.tableau.com/current/pro/desktop/fr-fr/sign_in_server.htm#tableau-cloud) à un site Tableau Cloud sur lequel Tableau Cloud+ ou Tableau+ et IA dans Tableau sont activés pour la création Web.Vous devez également disposer des autorisations d’accès nécessaires à Tableau Agent.Pour plus d’informations, consultez [Activer IA dans Tableau pour votre site](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm).
    
    - Si vous n’avez pas de site Tableau Cloud équipé de Tableau Cloud+ ou Tableau+ , mais que vous souhaitez essayer les fonctionnalités de Tableau Agent, vous pouvez vous inscrire à une version d’évaluation gratuite de Tableau Cloud qui inclut désormais les fonctionnalités de Tableau Agent.Pour démarrer votre version d’évaluation, remplissez ce [formulaire](https://www.tableau.com/fr-fr/products/trial) ou contactez votre responsable de compte.
- **Tableau Server** (à partir de la version 2025.3) : vous êtes connecté à un site Tableau Server sur lequel la fonctionnalité IA dans Tableau est configurée et activée pour la création Web.Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-fr/sites_gai_server.htm).
- Vous êtes sur un onglet de feuille de calcul et connecté à une source de données.
- Tableau Agent n’est pas disponible pour les histoires.À partir de la version 2026.3, si vous vous connectez à Tableau Cloud, vous pouvez configurer les paramètres de Tableau Agent dans les tableaux de bord, mais aucune autre fonctionnalité n’est disponible.Tableau Agent dans les tableaux de bord n’est pas disponible en cas de connexion à un site Tableau Server.Pour plus d’informations, consultez [Tableau Agent dans les tableaux de bord](https://help.tableau.com/current/pro/desktop/fr-fr/dashboard_narratives_overview.htm).

Il est recommandé d’utiliser Tableau Agent pour les extraits de données ou les données basées sur des fichiers afin d’améliorer les performances.Tableau Agent pour la création de visualisations fonctionne également avec des connexions en direct ou des fichiers chargés avec les types de fichier .hyper, .csv, .txt et .xlsx.Les cubes ne sont pas pris en charge à ce stade.

Pour en savoir plus sur les capacités de Tableau Agent et comment obtenir les meilleurs résultats, consultez [Explorer vos données avec Tableau Agent](https://help.tableau.com/current/online/fr-fr/web_author_einstein.htm) et [FAQ Tableau Agent](https://help.tableau.com/current/online/fr-fr/web_author_einstein_faq.htm).