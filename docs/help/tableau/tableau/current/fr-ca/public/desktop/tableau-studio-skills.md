---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e33c67c29a469604da88b646eb7117f644a2a8ce49b3311ab9d38340f57a1e1a
title: Ajouter des compétences Tableau Studio
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/tableau-studio-skills.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/tableau-studio-skills.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c604022a895b1353a297002a5c374d5a40569a04a05e90e5097bd84421d7335
description: Les compétences Tableau Studio sont des fonctionnalités sélectionnées avec soin et des flux de travail analytiques réutilisables qui permettent à Tableau Agent d’accomplir des tâches spécialisées dans Tableau Studio
---
[Passer au contenu principal](#main-content)

# Ajouter des compétences Tableau Studio

Les compétences Tableau Studio sont des fonctionnalités sélectionnées avec soin et des flux de travail analytiques réutilisables qui permettent à Tableau Agent d’accomplir des tâches spécialisées dans Tableau Studio.

Chaque compétence permet à Tableau Agent d’exécuter plus efficacement une tâche précise : examen de classeur, résolution des problèmes de calcul, vérification de la qualité des données ou nettoyage des feuilles de calcul en double.Il vous suffit de décrire vos objectifs en langage courant, et Tableau Agent détecte automatiquement la bonne compétence et l’invoque directement dans votre flux de travail de création.

Tableau Studio inclut d’emblée quelques compétences intégrées.Vous pouvez trouver et installer d’autres compétences sur Tableau Exchange ou créer vos propres compétences personnalisées.

## Fonctionnement des compétences

Chaque compétence possède une brève liste de phrases déclencheuses.Dès que votre demande à Tableau Agent correspond à l’une de ces phrases, l’agent active automatiquement la compétence associée.Vous n’avez pas besoin d’ouvrir ou d’exécuter la compétence vous-même.De plus, chaque compétence possède sa propre commande à barre oblique pour un accès direct.

Lorsqu’aucune compétence ne s’applique, l’agent répond à votre demande en s’appuyant sur ses connaissances générales.Lorsque la bonne compétence est installée, l’agent applique un flux de travail éprouvé, étape par étape, pour cette tâche, vérifie son travail et précise clairement ce qu’il a pu faire ou non.

## Quels types de compétences sont disponibles?

Les compétences sont regroupées en sept catégories pour vous aider à trouver celle qui convient à la tâche :

| Catégorie | À quoi elles servent |
| --- | --- |
| Aide à l’analyse | Tâches d’analyse plus générales : prendre en main un classeur hérité, créer des analyses par simulation, rédiger des procédures pas à pas pour les intervenants et présenter des tableaux de bord à des interlocuteurs non techniques. |
| Création et conception | Planification ou évaluation de tableau de bord : mise en page, couleurs, infobulles, annotations, analyse critique des visualisations et mises en forme pour téléphones. |
| Calculs | Lecture, écriture, remaniement, conversion (p. ex. depuis SQL ou DAX), documentation, explication, débogage et optimisation de champs calculés. |
| Qualité du contenu | Contrôles de qualité : correction orthographique, préparation à la localisation, pertinence du type de graphique, cohérence de la mise en forme, sous-titres et réécriture des infobulles. |
| Données et modèle | Sources de données, jointures, relations, schéma, extraits et rôles géographiques. |
| Publication et déploiement | Préparation d’un classeur en vue de sa transmission : contrôles préalables, préparation à la publication, performances, nettoyage et détection des feuilles en double. |
| Meta (réservé aux administrateurs Tableau) | Compétences portant sur Tableau Studio lui-même : prise en main, apprentissage des bases de Tableau, conseils de formulation des requêtes et création ou évaluation de vos propres compétences. |

## Emplacement des compétences

Il existe deux grands types de compétences : les compétences intégrées et les compétences personnalisées.

### Compétences intégrées

Pour la mise en route, Tableau Studio inclut d’emblée de nombreuses compétences créées par Tableau.Nous ajoutons fréquemment de nouvelles compétences intégrées.

1. Pour afficher la liste des compétences intégrées, accédez à Tableau Agent.
2. Dans la zone de clavardage, sélectionnez la commande à barre oblique pour afficher les compétences déjà intégrées, accompagnées d’une brève description de leur fonction.
3. Faites défiler la liste des compétences ou entrez une requête dans la zone de recherche pour trouver des compétences spécifiques.

### Compétences personnalisées

Pour étendre Tableau Agent au-delà de ses fonctionnalités par défaut, vous pouvez créer votre propre compétence ou trouver des compétences prédéfinies sur Tableau Exchange qui sont adaptées à votre travail.

Sur Tableau Exchange, vous pouvez :

- Rechercher par mot-clé
- Parcourir par catégorie
- Filtrer par balise

Pourquoi ne pas tout installer?Chaque compétence installée rivalise pour retenir l’attention de l’agent au moment de répondre.En n’installant que les compétences utiles, vous aidez l’agent à rester concentré et augmentez la probabilité que la bonne compétence se déclenche.

### Comment accéder aux compétences et les utiliser

#### Utiliser une compétence intégrée

Entrez une demande en langage naturel dans l’agent Studio pour expliquer ce que vous voulez faire. Par exemple :

« Je suis nouveau ici » ou « Par où commencer? » démarre Onboarding Concierge.« Apprenez-moi Tableau » ou « Qu’est-ce que la fiche Repères? » démarre Studio Primer.« Pourquoi l’agent n’a-t-il pas fait cela? » ou « Quelle compétence utiliser pour…? » démarre Prompt Coach.

#### Installer une compétence depuis Tableau Exchange

1. Dans la boîte de clavardage de Tableau Agent, accédez à Plus d’actions dans la barre d’outils en haut à droite, puis sélectionnez Compétences.
2. sélectionnez \+ Ajouter une compétence
    
    La boîte de dialogue Compétences de Tableau Exchange s’ouvre dans une nouvelle fenêtre.
    
    \[insérer capture d’écran\]
3. Recherchez ce dont vous avez besoin ou parcourez par catégorie.
4. Sélectionnez la compétence pour découvrir sa fonction et ses exemples de phrases déclencheuses.
5. Sélectionnez Télécharger.

Une fois téléchargée dans votre instance de Tableau Agent, la compétence apparaît au bas de la liste des compétences et peut être utilisée immédiatement.

#### Créer une compétence personnalisée

1. Dites à Tableau Agent de « créer une compétence » ou sélectionnez /skill-creator.
2. Suivez les instructions pas à pas fournies par le Skill Creator.
3. Une fois la compétence créée, demandez à Tableau Agent de l’évaluer à l’aide du Skill Grader (/skill-grader-studio).

### Exécuter une compétence

Une fois installée, une compétence peut être lancée de deux façons :

- **Décrivez votre besoin**.Par exemple, « Vérifie la qualité des données de cette source de données. »Tableau Agent associe votre demande à la bonne compétence.
- **Utilisez une commande à barre oblique**.Certaines compétences peuvent également être lancées avec une commande à barre oblique, par exemple /datareview.\[À déterminer : validez les compétences qui acceptent les commandes à barre oblique et où les utilisateurs peuvent consulter la liste\]

## Conseils pour obtenir la bonne compétence

- Précisez la tâche : « examine ce classeur avant de le publier » est plus efficace que « vérifie ça ».
- Ouvrez le classeur concerné avant de poser votre question, pour que Tableau Agent puisse le lire.
- Si la bonne compétence ne s’exécute pas ou si aucune ne s’exécute, adressez-vous à Prompt Coach : « Aide-moi à formuler ma demande. »Il vous donnera une phrase à coller avec le déclencheur exact de la compétence.
- Lorsqu’une compétence ne peut pas exécuter une partie de la tâche, elle le signale et précise ce qu’elle a fait à la place.Lisez le résumé à la fin de chaque réponse.

### Voir également

Guide du développeur Tableau Studio \[À déterminer : lien\]

Compétences sur Tableau Exchange \[À déterminer : lien\]