---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 888a812419ecb3b51cf1ed349b30e495d35093e91344bab93d5a358f3452942d
title: Utilisation de Tableau Agent pour Tableau Studio
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/tableau-studio-agent.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/tableau-studio-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d4f06fb883967193edf5a8c650b5ca6759e2d6b000ea1a6820c4fe8cbaabfc5
description: Tableau Agent est un assistant de création piloté par l’IA et intégré à Tableau Studio qui vous permet de créer et d’affiner des visualisations grâce à une conversation naturelle
---
[Passer au contenu principal](#main-content)

# Utilisation de Tableau Agent pour Tableau Studio

Tableau Agent est un assistant de création piloté par l’IA et intégré à Tableau Studio qui vous permet de créer et d’affiner des visualisations grâce à une conversation naturelle.Au lieu de configurer manuellement des graphiques, des champs calculés et des feuilles de calcul en partant de zéro, vous décrivez ce que vous souhaitez et Tableau Agent se charge du reste, en s’appuyant sur votre source de données connectée pour suggérer, créer et appliquer des modifications directement dans Tableau Studio.

## Configuration générale requise

Assurez-vous de satisfaire aux exigences suivantes :

1. Téléchargez et installez Tableau Desktop version 2026.3.1 et assurez-vous que votre clé produit est provisionnée pour Tableau Studio.
2. Vérifiez que vous disposez des autorisations de site Creator ou supérieures.
3. Activez Tableau Agent pour votre site.
4. Connectez-vous à un site Tableau disposant d’une licence éligible :
    
    **Tableau Cloud** : requiert Tableau Cloud+, Tableau+ ou un site d’évaluation Tableau Cloud.Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Cloud](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm).
    
    **Tableau Server** (version 2026.3 et ultérieure) : requiert Tableau Server+.Si vous utilisez une passerelle personnalisée avec l’authentification OAuth, Tableau Agent dans les tableaux de bord n’est pas disponible.Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-fr/sites_gai_server.htm).

**Remarque** : si vous n’avez pas Tableau+, Tableau Cloud+ ou Tableau Server+, vous pouvez utiliser une version d’évaluation d’un nouveau site Tableau Cloud pour explorer Tableau Studio.La version d’évaluation crée un nouveau site Tableau Cloud distinct de tout site existant.Pour commencer, [inscrivez-vous à une version d’évaluation](https://www.tableau.com/fr-fr/products/trial).Connectez-vous ensuite au site d’évaluation en tant qu’administrateur de site et activez Tableau Agent.Pour plus d’informations, consultez [Activer IA dans Tableau avec une version d’évaluation sur un nouveau site Tableau Cloud.](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site-trial)  
  
Si vous êtes un utilisateur de Tableau+, Tableau Cloud+ ou Tableau Server+, vous n’avez pas besoin d’une version d’évaluation.Téléchargez la dernière version de Tableau Desktop et connectez-vous à l’aide de vos identifiants.Les administrateurs de site doivent activer le paramètre de site Tableau Agent pour tous les utilisateurs.

## Configurer Tableau Agent

Lorsque vous lancez Tableau Agent pour la première fois, vous devez accepter le CLUF d’Anthropic et choisir un répertoire de projet pour stocker vos fichiers de projet.

### Exécuter Tableau Agent

Vous pouvez ouvrir l’agent de deux manières :

- Menu Extensions : développez le menu Extensions et sélectionnez Tableau Agent.
- Icône Tableau Agent : sélectionnez l’icône Agent à droite de la barre d’outils dans Tableau Studio.

### Accepter le CLUF d’Anthropic

Acceptez le CLUF d’Anthropic lorsque vous y êtes invité avant d’utiliser Tableau Agent dans Tableau Studio.

1. Lancez Tableau Studio.
2. Exécutez Tableau Agent.
3. Consultez et acceptez le CLUF d’Anthropic pour continuer.
4. Vérifiez si des approbations d’administrateur supplémentaires sont requises dans le cas où votre organisation gère la stratégie de manière centralisée.

### Comment Tableau Agent sécurise vos données

Tableau Agent sécurise vos données et vos interactions selon que le site Tableau auquel vous êtes connecté se trouve sur Tableau Cloud ou Tableau Server :

- **Tableau Cloud :** Tableau Agent est optimisé par la couche de confiance Einstein.Lorsque vous interagissez avec l’agent, ni vos données ni vos conversations ne sont stockées par le LLM et les données client ne sont jamais utilisées pour entraîner des modèles globaux.
- **Tableau Server** : Tableau Agent se connecte directement au fournisseur LLM désigné par votre organisation.Étant donné que ces demandes contournent la couche de confiance Einstein, la protection des données à caractère personnel, la rétention des données et la sécurité sont strictement régies par le contrat d’entreprise que votre organisation a conclu avec le fournisseur LLM.

Si vous utilisez la configuration par défaut de Tableau Agent sans connecter une organisation Salesforce personnalisée, vous serez automatiquement connecté à une organisation Salesforce partagée et sécurisée.Dans cette configuration par défaut, la couche de confiance Einstein et l’IA générative sont préactivées, garantissant une protection des données immédiate et prête à l’emploi.

Si vous êtes connecté à une organisation Salesforce configurée, la couche de confiance Einstein utilise le masquage des données basé sur des modèles pour protéger les données à caractère personnel (PII) avant que les invites ne soient envoyées au LLM.

La couche de confiance Einstein est une architecture d’IA sécurisée, intégrée à la plate-forme Salesforce.Elle englobe un ensemble d’accords, de technologies de sécurité et de contrôles des données et de la confidentialité visant à assurer la sécurité de votre entreprise pendant que vous explorez des solutions d’IA générative.

Pour offrir un niveau de sécurité supplémentaire, la couche de confiance Einstein garantit que le LLM oublie à la fois l’invite et la réponse immédiatement après leur traitement.

Pour en savoir plus, consultez [IA dans Tableau et la confiance](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust.htm).

## Utiliser Tableau Agent pour vous mieux visualiser vos données

Grâce à des modèles de graphiques intégrés, aux compétences Tableau et à une intégration étroite avec l’espace de création de Tableau, Tableau Agent est conçu pour accélérer votre passage des données brutes à des insights pertinents.

Une fois la fenêtre Tableau Agent ouverte, utilisez le langage naturel pour créer des visualisations, résoudre les problèmes de calcul ou réfléchir à la meilleure façon de raconter votre histoire.

Demandez le graphique souhaité, par exemple un graphique à barres, en courbes, en cascade ou une boîte à moustaches.L’agent sélectionne un modèle correspondant (vous verrez « Association de modèle » dans la conversation) et le réassocie à votre source de données et à vos champs.Il n’y a pas de galerie de modèles à parcourir, car seul l’agent peut utiliser les modèles.Trados Studio peut également utiliser les favoris (fichiers .tbm) de votre dossier Favoris comme modèles.

Les compétences Tableau sont des instructions écrites portant sur un type de tâche particulier.Retrouvez-les dans la Bibliothèque de compétences.L’agent utilise une compétence lorsqu’elle est adaptée ou vous pouvez en appeler une vous-même avec /skill-name.

### Accéder à votre historique de conversation

Utilisez l’historique de conversation pour poursuivre un travail antérieur au lieu de repartir de zéro à chaque nouvelle session.

1. Ouvrez Historique de conversation dans le coin supérieur droit de la fenêtre de l’Agent.
2. Recherchez les conversations passées par sujet.
3. Démarrez une nouvelle conversation lorsque vous souhaitez un contexte vierge.
4. Pour éviter de dupliquer les efforts, réutilisez les sorties et les ressources antérieures le cas échéant.

Tableau Agent peut mémoriser des détails d’une conversation à l’autre, tels que vos préférences et le contexte de votre travail, et utilise ces informations pour adapter ses réponses.Il n’est pas possible d’afficher ou de gérer des souvenirs dans la fenêtre Tableau Agent.L’agent les écrit dans un dossier de votre répertoire Mon dossier Tableau : My Tableau Repository/Tableau Agent/.memories.

### Utiliser les modes d’agent

Tableau Studio prend en charge différentes méthodes de travail selon la complexité et la rapidité d’exécution des tâches.

#### Mode Plan

Utilisez le mode Plan pour les tâches plus longues, nécessitant un raisonnement complexe ou consommatrices de jetons.

- Idéal pour les analyses en plusieurs étapes et les requêtes plus ambiguës.
- Encourage un raisonnement délibéré de l’agent avant l’action.
- Utile lorsque vous prévoyez une planification et un affinement itératifs.

#### Mode Exécution automatique

Utilisation du mode Exécution automatique

- L’Agent s’exécute avec moins d’interruptions pour les flux de routine.
- Idéal lorsque vous souhaitez une exécution de bout en bout plus rapide.
- À associer de préférence à une configuration de projet fiable et à des invites claires.

### Utilisation des compétences

Les compétences Tableau Studio sont des workflows réutilisables et des fonctionnalités sélectionnées conçus pour aider Tableau Agent à accomplir des tâches spécialisées dans Tableau Studio.Plutôt que d’exécuter manuellement des processus répétitifs ou complexes (par exemple auditer la qualité des données, résoudre les problèmes liés aux calculs non valides, examiner les classeurs ou supprimer les feuilles de calcul en double), vous pouvez décrire vos objectifs en langage ordinaire.Tableau Agent identifie et applique ensuite automatiquement la compétence appropriée directement dans votre workflow de création.

Il existe deux catégories principales de compétences : les compétences intégrées et les compétences personnalisées.

#### Compétences intégrées

Tableau Studio est livré avec de nombreuses compétences créées par Tableau pour vous aider à démarrer.Nous ajoutons régulièrement de nouvelles compétences intégrées.

#### Compétences personnalisées

Pour étendre Tableau Agent au-delà de ses fonctionnalités par défaut, vous pouvez créer votre propre compétence ou trouver, sur Tableau Exchange, des compétences prédéfinies qui correspondent à vos tâches spécifiques.

### Modifier un message précédent

Modifiez un message précédent pour revenir à un point antérieur de la conversation et prendre une direction différente.Utilisez cette option lorsqu’un chemin d’invite dévie ou que vous souhaitez comparer d’autres directions.

Modifier un message n’affecte que la conversation.L’opération n’annule pas les modifications que l’agent a apportées à votre classeur, de sorte que les feuilles, les calculs ou les mises en forme qu’il a créés restent en l’état.Pour annuler les modifications apportées au classeur, utilisez Annuler dans Tableau.

1. Dans la fenêtre Tableau Agent, survolez le message que vous souhaitez modifier.
2. Sélectionnez l’icône de modification (crayon).
3. Mettez à jour le message, puis sélectionnez Envoyer.Pour ignorer vos modifications, sélectionnez Annuler.

**Remarque** : vous ne pouvez pas modifier le premier message d’une conversation.Si vous devez remonter aussi loin, démarrez plutôt une nouvelle conversation.