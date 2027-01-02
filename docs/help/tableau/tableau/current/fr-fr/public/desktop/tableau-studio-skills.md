---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 385f6784069701b62794fa36e98a02ac69f229593e11f6d0c80b8565ae1becd2
title: Ajout de compétences Tableau Studio
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/tableau-studio-skills.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/tableau-studio-skills.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dadf271c3b4724e796559cce06f147d9816e3cc8450a56b59984c20121eba0ea
description: Les compétences Tableau Studio sont des fonctionnalités sélectionnées et des workflows analytiques réutilisables qui permettent à Tableau Agent d’effectuer des tâches spécialisées dans Tableau Studio
---
[Passer au contenu principal](#main-content)

# Ajout de compétences Tableau Studio

Les compétences Tableau Studio sont des fonctionnalités sélectionnées et des workflows analytiques réutilisables qui permettent à Tableau Agent d’effectuer des tâches spécialisées dans Tableau Studio.

Chaque compétence fournit à Tableau Agent les moyens de réaliser plus efficacement une tâche spécifique, qu’il s’agisse d’examiner un classeur, de résoudre un calcul défectueux, d’auditer la qualité des données ou de nettoyer des feuilles de calcul en double. Il vous suffit de décrire vos objectifs en langage ordinaire, et Tableau Agent détecte et exécute automatiquement la compétence appropriée directement dans votre workflow de création.

Tableau Studio inclut par défaut quelques compétences intégrées. Vous pouvez trouver et installer d’autres compétences sur Tableau Exchange ou créer vos propres compétences personnalisées.

## Fonctionnement des compétences

Chaque compétence est associée à une courte liste de phrases de déclenchement. Lorsque vous demandez à Tableau Agent quelque chose qui correspond à l’une de ces phrases, l’agent sélectionne automatiquement la compétence correspondante. Vous n’avez pas besoin d’ouvrir ou d’exécuter la compétence vous-même. De plus, chaque compétence dispose de sa propre commande slash pour un accès direct.

En l’absence de compétence, l’agent répond à votre demande en s‘appuyant sur ses connaissances générales. Une fois la compétence appropriée installée, l’agent suit un workflow testé étape par étape pour cette tâche, vérifie son fonctionnement et vous indique clairement ce qu’il a pu et n’a pas pu faire.

## Quels sont les types de compétences disponibles ?

Les compétences sont regroupées en sept catégories afin que vous puissiez trouver celle qui convient à la tâche :

| Catégorie | Ce qu’elles peuvent faire |
| --- | --- |
| Assistance à l’analyse | Tâches d’analyse plus larges : s’orienter dans un classeur hérité, créer des analyses par simulation, rédiger des procédures pas à pas pour les intervenants et expliquer des tableaux de bord à des parties prenantes non techniques. |
| Création et conception | Planification ou évaluation d’un tableau de bord : disposition, couleur, infobulles, annotations, critique de visualisation et dispositions pour téléphone. |
| Calculs | Lecture, écriture, refactorisation, traduction (par exemple, à partir de SQL ou DAX), documentation, explication, débogage et optimisation des champs calculés. |
| Qualité du contenu | Contrôles d’intégrité : orthographe, préparation à la localisation, adéquation du type de graphique, cohérence de la mise en forme, légendes et réécriture des infobulles. |
| Données et modèle | Sources de données, jointures, relations, schéma, extraits et rôles géographiques. |
| Publication et déploiement | Préparation d’un classeur avant sa transmission : vérifications préalables, préparation à la publication, performances, nettoyage et détection des feuilles en double. |
| Méta (réservé aux administrateurs Tableau) | Compétences relatives à Trados Studio même : prise en main, apprentissage des bases de Tableau, conseils sur les invites et création ou évaluation de vos propres compétences. |

## Où trouver les compétences

Les compétences se divisent en deux types principaux : les compétences intégrées et les compétences personnalisées.

### Compétences intégrées

Tableau Studio est livré avec de nombreuses compétences créées par Tableau pour vous aider à démarrer. Nous ajoutons régulièrement de nouvelles compétences intégrées.

1. Pour afficher la liste des compétences intégrées, accédez à Tableau Agent.
2. Dans la zone de conversation, sélectionnez la commande slash pour afficher les compétences déjà intégrées, ainsi qu’une brève description de leur fonction.
3. Faites défiler la liste des compétences ou saisissez une requête dans la zone de recherche pour trouver des compétences spécifiques.

### Compétences personnalisées

Pour étendre Tableau Agent au-delà de ses fonctionnalités par défaut, vous pouvez créer votre propre compétence ou trouver, sur Tableau Exchange, des compétences prédéfinies qui correspondent à vos tâches spécifiques.

Sur Tableau Exchange, vous pouvez :

- Rechercher par mot-clé
- Parcourir par catégorie
- Filtrer par balise

Pourquoi ne pas tout installer ? Chaque compétence installée entre en concurrence pour attirer l’attention de l’agent au moment où il détermine sa manière de répondre. Installer uniquement les compétences dont vous avez besoin permet à l’agent de rester concentré et augmente la probabilité que la bonne compétence se déclenche.

### Accès et utilisation des compétences

#### Utiliser une compétence intégrée

Saisissez une demande dans l’agent Studio en expliquant votre objectif en langage naturel. Par exemple :

« C’est nouveau pour moi » ou « Par où commencer ? » lance Onboarding Concierge. « Apprends-moi à utiliser Tableau » ou « Qu’est-ce que la fiche Repères ? » lance Studio Primer. « Pourquoi l’agent n’a-t-il pas fait cela ? » ou « Quelle compétence dois-je utiliser pour… ? » lance Prompt Coach.

#### Installer une compétence depuis Tableau Exchange

1. Dans la boîte de dialogue de Tableau Agent, accédez à Plus d’actions dans la barre d’outils en haut à droite et sélectionnez Compétences.
2. Sélectionnez \+ Ajouter une compétence
    
    La boîte de dialogue Échange de compétences s’ouvre dans une nouvelle fenêtre.
    
    \[insérer une capture d’écran\]
3. Recherchez ce dont vous avez besoin ou parcourez par catégorie.
4. Sélectionnez la compétence pour en savoir plus sur son fonctionnement et ses exemples de phrases de déclenchement.
5. Sélectionnez Télécharger.

La compétence se télécharge sur votre instance de Tableau Agent et apparaît au bas de la liste des compétences, prête à être utilisée.

#### Créer une compétence personnalisée

1. Envoyez une invite à Tableau Agent en lui demandant de « créer une compétence » ou sélectionnez /skill-creator.
2. Suivez les instructions pas à pas fournies par Skill Creator.
3. Une fois terminé, demandez à Tableau Agent de l’examiner avec la compétence Skill Grader (/skill-grader-studio).

### Exécuter une compétence

Il existe deux manières de démarrer une compétence une fois qu’elle est installée :

- **Décrivez ce que vous voulez**. Par exemple, « Vérifier la qualité des données dans cette source de données ». Tableau Agent associe votre demande à la compétence appropriée.
- **Utilisez une commande slash** Certaines compétences répondent également à une commande slash, telle que /datareview. \[À déterminer : confirmer quelles compétences prennent en charge les commandes slash et où les utilisateurs peuvent voir la liste\]

## Conseils pour obtenir la bonne compétence

- Soyez précis quant à la tâche : « vérifier ce classeur avant publication » fonctionne mieux que « vérifier ce document ».
- Ouvrez le classeur sur lequel vous souhaitez travailler avant de poser votre question afin que Tableau Agent puisse le lire.
- Si une compétence erronée s’exécute ou si aucune ne s’exécute, demandez à Prompt Coach : « Aidez-moi à formuler cette demande ». Vous obtenez une ligne à coller qui utilise le déclencheur exact de la compétence.
- Les compétences vous indiquent quand elles ne peuvent pas effectuer une partie d’une tâche, et ce qu’elles ont fait à la place. Lisez le résumé à la fin de chaque réponse.

### Voir également

Guide du développeur Tableau Studio \[À déterminer : lien\]

Compétences sur Tableau Exchange \[À déterminer : lien\]