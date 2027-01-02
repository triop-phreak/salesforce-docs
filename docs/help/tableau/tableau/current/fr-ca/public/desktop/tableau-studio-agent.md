---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b579518451e20e8845e85d9ab0559d2b1a332d50cc9949c86f020249acc66abc
title: Utiliser Tableau Agent pour Tableau Studio
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/tableau-studio-agent.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/tableau-studio-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c32332ab5040442cbb137a84498f1abea41792d97a52cd5d97e5ed982f2d2ae
description: Tableau Agent est un assistant de création optimisé par l’IA et intégré à Tableau Studio qui vous permet de créer et d’affiner des visualisations grâce à une conversation naturelle
---
[Passer au contenu principal](#main-content)

# Utiliser Tableau Agent pour Tableau Studio

Tableau Agent est un assistant de création optimisé par l’IA et intégré à Tableau Studio qui vous permet de créer et d’affiner des visualisations grâce à une conversation naturelle.Au lieu de configurer manuellement des graphiques, des champs calculés et des feuilles de calcul à partir de zéro, vous décrivez ce que vous voulez — et Tableau Agent se charge du reste, en s’appuyant sur votre source de données connectée pour suggérer, créer et appliquer des modifications directement dans Tableau Studio.

## Configuration générale requise

Assurez-vous de respecter les exigences suivantes :

1. Téléchargez et installez Tableau Desktop version 2026.3.1, et assurez-vous que votre clé produit est mise en service pour Tableau Studio.
2. Vérifiez que vous disposez des autorisations de site de niveau Creator ou supérieur.
3. Activez Tableau Agent pour votre site.
4. Connectez-vous à un site Tableau disposant d’une licence admissible :
    
    **Tableau Cloud** : nécessite Tableau Cloud+, Tableau+ ou un site d’essai Tableau Cloud.Pour plus d’informations, consultez [Activer l’IA dans Tableau dans votre site Cloud](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm).
    
    **Tableau Server** (2026.3 et versions ultérieures) : nécessite Tableau Server+.Si vous utilisez une passerelle personnalisée avec l’authentification OAuth, Tableau Agent dans les tableaux de bord n’est pas disponible.Pour plus d’informations, consultez [Activer l’IA sur votre site Tableau Server.](https://help.tableau.com/current/server/fr-ca/sites_gai_server.htm)

**Remarque** : Si vous n’avez pas Tableau+, Tableau Cloud+ ou Tableau Server+, vous pouvez utiliser une version d’évaluation du nouveau site Tableau Cloud pour explorer Tableau Studio.La version d’évaluation crée un nouveau site Tableau Cloud, distinct de tout site existant.Pour commencer, [inscrivez-vous à une version d’évaluation](https://www.tableau.com/fr-ca/products/trial).Ensuite, connectez-vous au site de la version d’évaluation en tant qu’administrateur de site et activez Tableau Agent.Pour plus d’informations, consultez [Activer l’IA dans Tableau avec une version d’évaluation du nouveau site Tableau Cloud.](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site-trial)  
  
Si vous êtes un utilisateur de Tableau+, de Tableau Cloud+ ou de Tableau Server+, vous n’avez pas besoin d’une version d’évaluation.Téléchargez la dernière version de Tableau Desktop et connectez-vous avec vos identifiants.Les administrateurs de site doivent activer le paramètre de site Tableau Agent pour tous les utilisateurs.

## Configurer Tableau Agent

La première fois que vous lancez Tableau Agent, vous devez accepter le CLUF d’Anthropic et choisir un répertoire de projet pour y conserver vos fichiers.

### Invoquer Tableau Agent

Vous pouvez ouvrir l’agent de deux façons :

- Menu Extensions : développez le menu Extensions et sélectionnez Tableau Agent.
- Icône Tableau Agent : sélectionnez l’icône Agent à droite de la barre d’outils de Tableau Studio.

### Accepter le CLUF d’Anthropic

Acceptez le CLUF d’Anthropic lorsque vous y êtes invité pour pouvoir utiliser Tableau Agent dans Tableau Studio.

1. Lancez Tableau Studio.
2. Invoquez Tableau Agent.
3. Pour continuer, prenez connaissance du CLUF d’Anthropic et acceptez-le.
4. Si votre organisation centralise la gestion de ses stratégies, vérifiez si l’approbation d’un administrateur est également requise.

### Comment Tableau Agent protège vos données

Tableau Agent protège vos données et vos interactions selon que le site Tableau auquel vous êtes connecté se trouve sur Tableau Cloud ou sur Tableau Server :

- **Tableau Cloud :** Tableau Agent est optimisé par la couche de confiance Einstein.Lors de vos interactions avec l’agent, ni vos données ni vos conversations ne sont stockées par le GML. De plus, les données des clients ne servent jamais à entraîner les modèles globaux.
- **Tableau Server** : Tableau Agent se connecte directement au fournisseur de GML désigné par votre organisation.Comme ces requêtes contournent la couche de confiance Einstein, la protection des DPI, la conservation des données et la sécurité relèvent exclusivement de l’entente d’entreprise conclue entre votre organisation et le fournisseur de GML.

Si vous utilisez la configuration par défaut de Tableau Agent sans connecter d’organisation Salesforce personnalisée, vous serez automatiquement connecté à une organisation Salesforce partagée et sécurisée.Dans cette configuration par défaut, la couche de confiance Einstein et l’IA générative sont déjà activées, ce qui garantit une protection des données immédiatement opérationnelle.

Si vous êtes connecté à une organisation Salesforce configurée, la couche de confiance Einstein utilise le masquage de données basé sur des modèles pour protéger les données personnelles identifiables (DPI) avant l’envoi des requêtes au GML.

La couche de confiance Einstein est une architecture d’IA sécurisée, intégrée à la plateforme Salesforce.Il s’agit d’un ensemble d’ententes, de technologies de sécurité et de contrôles des données et de la confidentialité utilisés pour assurer la sécurité de votre entreprise pendant que vous explorez des solutions d’IA générative.

Pour renforcer la sécurité, la couche de confiance Einstein s’assure que le GML oublie la requête et la réponse immédiatement après le traitement.

Pour en savoir plus, consultez [IA dans Tableau et la confiance.](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_einstein_trust.htm)

## Utiliser Tableau Agent pour vous aider à visualiser vos données

Grâce à ses modèles de graphiques intégrés, ses compétences Tableau et son intégration étroite avec la surface de création de Tableau, Tableau Agent accélère le passage des données brutes à des connaissances pertinentes.

Une fois le volet Tableau Agent ouvert, utilisez le langage naturel pour créer des visualisations, résoudre un problème de calcul ou chercher la meilleure façon de présenter votre message.

Demandez le graphique que vous voulez, comme un graphique linéaire, à barres, en cascade ou une boîte à moustaches.L’agent choisit un modèle correspondant (vous verrez « Modèle correspondant » dans le clavardage), puis l’associe à votre source de données et à vos champs.Aucune galerie de modèles n’est offerte, car seul l’agent peut utiliser les modèles.Studio peut également utiliser comme modèles les favoris (fichiers .tbm) de votre dossier Favoris.

Les compétences Tableau sont des instructions rédigées pour accomplir un type de tâche précis.Elles sont disponibles dans la bibliothèque des compétences.L’agent utilise une compétence au besoin, mais vous pouvez aussi l’invoquer vous-même en entrant /skill-name.

### Accéder à votre historique de clavardage

Reprenez votre travail grâce à l’historique du clavardage, au lieu de tout recommencer à chaque nouvelle session.

1. Ouvrez Historique de clavardage dans le coin supérieur droit du volet Agent.
2. Retrouvez vos anciens clavardages en les recherchant par rubrique.
3. Démarrez un nouveau clavardage pour repartir sur une base propre.
4. Pour ne pas refaire le même travail, réutilisez au besoin vos résultats et vos ressources précédents.

Tableau Agent peut mémoriser vos préférences et le contexte de votre travail d’un clavardage à l’autre et les utiliser pour mieux adapter ses réponses.Le volet Tableau Agent ne permet ni de consulter ni de gérer ce que l’agent a gardé en mémoire.L’agent les écrit dans un dossier de votre répertoire Mon référentiel Tableau : My Tableau Repository/Tableau Agent/.memories.

### Utiliser les modes de l’agent

Tableau Studio propose plusieurs modes de travail, selon la complexité de la tâche et la rapidité voulue.

#### Mode Planification

Le mode Planification convient aux tâches longues, complexes sur le plan du raisonnement ou gourmandes en jetons.

- Idéal pour les analyses en plusieurs étapes et les demandes floues.
- Encourage l’agent à raisonner de façon réfléchie avant d’agir.
- Pratique pour des travaux qui demandent une planification et des ajustements successifs.

#### Mode Exécution automatique

Utilisez le mode Exécution automatique

- L’agent travaille avec moins d’interruptions sur les tâches courantes.
- Parfait pour exécuter plus rapidement un processus de bout en bout.
- Fonctionne mieux avec un projet bien configuré et des requêtes précises.

### Utiliser les compétences

Les compétences Tableau Studio sont des flux de travail réutilisables et des fonctionnalités sélectionnées avec soin, qui aident Tableau Agent à accomplir des tâches spécialisées dans Tableau Studio.Inutile d’accomplir à la main des tâches répétitives ou complexes, comme la vérification de la qualité des données, la résolution des problèmes de calcul, l’examen des classeurs ou le nettoyage de feuilles de calcul en double : il vous suffit de décrire vos objectifs en langage simple.Tableau Agent identifie alors automatiquement la bonne compétence et l’applique directement dans votre flux de travail de création.

Il existe deux catégories principales de compétences : les compétences intégrées et les compétences personnalisées.

#### Compétences intégrées

Pour la mise en route, Tableau Studio inclut d’emblée de nombreuses compétences créées par Tableau.Nous ajoutons fréquemment de nouvelles compétences intégrées.

#### Compétences personnalisées

Pour étendre Tableau Agent au-delà de ses fonctionnalités par défaut, vous pouvez créer votre propre compétence ou trouver des compétences prédéfinies sur Tableau Exchange qui sont adaptées à votre travail.

### Modifier un message précédent

Modifiez un message précédent pour revenir à un point antérieur du clavardage et changer d’orientation.Cela est utile quand l’échange part dans la mauvaise direction ou quand vous voulez comparer d’autres pistes.

La modification d’un message ne change que la conversation.Les modifications que l’agent a déjà apportées à votre classeur ne sont pas annulées : les feuilles, les calculs et la mise en forme qu’il a créés restent inchangés.Pour annuler les modifications apportées au classeur, utilisez Annuler dans Tableau.

1. Dans le volet Tableau Agent, survolez le message à modifier.
2. Sélectionnez l’icône de modification (crayon).
3. Mettez à jour le message, puis sélectionnez Envoyer.Pour ignorer vos modifications, sélectionnez Annuler.

**Remarque** : Vous ne pouvez pas modifier le premier message d’un clavardage.Pour remonter aussi loin dans l’échange, démarrez plutôt un nouveau clavardage.