---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3700039455da26928231dcd654094d9b22aea0ee11b892b632a88b7f5332887e
title: Prise en main de Tableau Knowledge
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/tableau_knowledge_start.md
canonical_url: https://help.tableau.com/current/online/fr-ca/tableau_knowledge_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c89c5db4203b3f503f279e4b557b1b5408bbe8b3e7a7479b452a7498891a109c
description: Introduces AI in Tableau features in Tableau Cloud for admins, analysts, and business users with trust layer security.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Prise en main de Tableau Knowledge

Consultez ce guide pour configurer et commencer à utiliser Tableau Knowledge.Les procédures qui y sont décrites vous guident à chaque étape de la configuration initiale et expliquent comment créer votre premier graphique de connaissances.

**Remarque :** Tableau Knowledge est actuellement disponible en anglais uniquement.

## Licences et rôles

Tableau Knowledge est disponible sur Tableau Cloud+ et Tableau+.

Votre rôle sur le site Tableau Cloud détermine les actions que vous pouvez effectuer :

| Tâche | Rôle sur le site Tableau Cloud requis |
| --- | --- |
| Créer, modifier ou supprimer un graphique de connaissances | Administrateur de site Tableau Cloud - Creator, Administrateur de site Tableau Cloud - Explorer et Tableau Cloud - Creator |
| Interroger un graphique de connaissances en tant qu’utilisateur ou par l’intermédiaire d’un agent | Tableau Cloud - Explorer ou Tableau Cloud - Viewer |

**Remarque :** Si un utilisateur n’a pas l’autorisation de consulter une ressource spécifiée, celle-ci n’apparaît pas dans son graphique de connaissances.

## Activer Tableau Knowledge

Tableau Cloud inclut la fonctionnalité Tableau Knowledge, qui demeure masquée tant qu’elle n’est pas activée.

Pour activer Tableau Knowledge :

1. Si vous n’avez pas d’organisation Salesforce, créez-en une maintenant.Pour plus d’informations sur la configuration d’une organisation Salesforce, consultez [Activer l’IA dans votre site Tableau Cloud](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm).
2. Dans Tableau Cloud, cliquez sur Paramètres.
3. Repérez la section « Paramètres d’IA par fonctionnalité ».
4. Repérez la ligne où il est indiqué Tableau Knowledge.
5. Dans la colonne Actions (…), cliquez sur les points de suspension et activez Tableau Knowledge.
6. En haut de la page Paramètres, Enregistrez vos paramètres.
7. L’onglet Tableau Knowledge apparaît dans le volet de navigation de gauche.

## Ouvrir la page d’accueil de Tableau Knowledge

Pour ouvrir la page d’accueil de Tableau Knowledge, cliquez sur Tableau Knowledge dans le volet de navigation de gauche.Si elle n’y figure pas, consultez [Activer Tableau Knowledge](#turn-on).Tableau Knowledge s’ouvre dans une nouvelle fenêtre.Pour revenir à Tableau Cloud, cliquez sur le bouton Revenir à Tableau Cloud en bas de la page.

## Explorer la page d’accueil de Tableau Knowledge

Une fois ouverte, la page d’accueil de Tableau Knowledge présente une vue d’ensemble de l’intégrité de vos graphiques.Les métriques sont pertinentes _uniquement_ pour le graphique de connaissances sélectionné.Le tableau de bord n’affiche aucune donnée si vous n’avez pas encore créé ou activé un graphique.

Ce tableau de bord comporte plusieurs sections :

1. **Sélecteur de graphiques de connaissances** : le sélecteur affiche jusqu’à cinq graphiques de connaissances.Le graphique de connaissances par défaut est le premier de la liste.La sélection d’un graphique modifie le reste de la page pour que son contenu corresponde au graphique sélectionné.Un seul graphique de connaissances peut être le graphique de connaissances par défaut.Pour plus d’informations, consultez [Graphique des connaissances par défaut](https://help.tableau.com/current/online/fr-ca/tableau_knowledge_about.htm#default-graph).
    
    **Remarque :** Seuls les nœuds que vous êtes autorisé à afficher apparaissent dans le graphique de connaissances.
2. **Métriques** : la section des métriques contient les points de données suivants :
    
    - **Couverture de contexte** : pourcentage d’entités avec le contexte métier minimum requis pour qu’un agent d’IA puisse les interpréter et répondre aux questions qui les concernent.
    - **Nombre total de nœuds** : nombre total de nœuds inclus dans le graphique.
    - **Relations** : nombre total d’arêtes incluses dans le graphique, tous nœuds confondus.
    - **Problèmes** : nombre de problèmes soulevés pour le graphique de connaissances.Pour corriger ces problèmes et réduire ce nombre au minimum, utilisez Tableau Agent pour Tableau Knowledge pour obtenir des suggestions ou le menu de clavardage.Pour plus d’informations, consultez [Tableau Agent for Knowledge](https://help.tableau.com/current/online/fr-ca/tableau_knowledge_about.htm#assistant).
3. **Score d’intégrité** : pourcentage qui indique l’état de votre graphique de connaissances.Un score plus élevé est désirable.Le système calcule ce pourcentage en établissant la moyenne du taux de réalisation de chaque élément de la section Tableau de bord de qualité.
4. **Tableau de bord de qualité** : fournit une ventilation du score d’intégrité.Ces métriques composent le score d’intégrité :
    
    - **Certification** : les sources de données publiées doivent être examinées et certifiées, ce qui les rend fiables.Ce graphique indique le pourcentage de sources certifiées.
    - **Propriété** : chaque type d’entité nécessite un propriétaire.Le graphique représente le pourcentage des ressources attribuées à un propriétaire.
    - **Descriptions** : les entités qui ont une description permettent aux agents de comprendre leur utilité.Ce graphique représente le pourcentage de nœuds comportant une description.
    - **Nœuds connectés** : les nœuds orphelins déroutent les agents, tandis que les nœuds connectés les aident à comprendre les relations entre les nœuds.Le graphique représente le pourcentage de nœuds connectés.
5. **Actions recommandées** : une liste de suggestions générée par l’IA et proposée par Tableau Agent pour Tableau Knowledge pour améliorer les performances de votre graphique de connaissances.Cliquez sur l’un des boutons pour consulter le problème qui nécessite votre attention.

## Créer votre premier graphique de connaissances

1. Sur la page d’accueil de Tableau Knowledge, cliquez sur Gérer des graphiques.
2. En haut de la page Graphique de connaissances, cliquez sur \+ Créer un graphique.
3. La première étape consiste à sélectionner les classeurs à inclure dans le graphique.Pour inclure un classeur, cliquez sur l’onglet Classeurs.Les classeurs disponibles s’affichent dans le widget.Vous pouvez également rechercher ou filtrer les résultats dans le widget.Pour sélectionner un classeur, cochez la case.
4. L’étape suivante consiste à sélectionner les sources de données publiées à inclure dans le graphique.Pour inclure une source, cliquez sur l’onglet Sources de données publiées.Les sources de données publiées disponibles s’affichent dans le widget.Vous pouvez également rechercher ou filtrer les résultats dans le widget.Pour sélectionner une source, cochez la case.
5. Une fois que vous avez terminé, cliquez sur Continuer.
6. Dans le champ Nom du graphique, donnez un nom unique au graphique.
7. Ajoutez une description facultative.
8. Cliquez sur Créer un graphique en bas de la page.
9. Actualisez la page Graphiques de connaissances.Votre nouveau graphique de connaissances apparaît.Attendez qu’il soit prêt.Une fois qu’il est prêt, passez à l’étape suivante : [Définir le graphique de connaissances par défaut](#set-as-default).

## Définir le graphique de connaissances par défaut

Comme vous n’avez créé qu’un seul graphique, définissez-le comme votre graphique de connaissances par défaut.Pour plus d’informations, consultez [Graphique des connaissances par défaut](https://help.tableau.com/current/online/fr-ca/tableau_knowledge_about.htm#default-graph).

Si aucun graphique de connaissances par défaut n’est défini, un message d’erreur s’affiche.Pour le supprimer, définissez le graphique de connaissances par défaut.

Pour définir le graphique de connaissances par défaut :

1. Sur la page d’accueil de Tableau Knowledge, cliquez sur Gérer des graphiques.
2. La page affiche une section avec le graphique de connaissances que vous avez créé.
3. Sur cette section, cliquez sur le menu Plus (trois points verticaux).
4. Sélectionnez Définir par défaut.
5. Vérifiez que dans la page Gérer les graphiques, la section Graphique de connaissances affiche une icône Par défaut.

## Parcourir votre graphique de connaissances

Les vues Graphique et Explorer vous permettent de parcourir le graphique de connaissances, mais aussi de rechercher un nœud spécifique et d’explorer le graphique en détail, nœud par nœud.

**Dans la vue Graphique**

Pour rechercher un nœud :

Dans la barre de recherche, entrez le nom d’un nœud.Les résultats de recherche s’affichent à mesure que vous saisissez votre texte.Cliquez sur l’un d’eux pour accéder directement au nœud.

Pour effectuer un zoom avant :

Dans la barre de navigation, cliquez sur l’icône +.

Pour effectuer un zoom arrière :

Dans la barre de navigation, cliquez sur l’icône - .

Pour descendre dans la hiérarchie :

Double-cliquez sur un nœud.

**En mode Explorer**

Pour explorer le graphique :

Le graphique est représenté sous forme d’arborescence verticale dont chaque nœud est réduit.Pour descendre dans la hiérarchie, développez le nœud concerné.

Pour rechercher un nœud :

Dans la barre de recherche, entrez le nom d’un nœud.Les résultats de recherche s’affichent à mesure que vous saisissez votre texte.Cliquez sur l’un d’eux pour accéder directement au nœud.

## Ajouter des préférences métier globales

Les préférences métier globales s’appliquent à l’ensemble du graphique de connaissances.L’ajout de préférences métier globales permet aux agents de :

- Comprendre comment les données sont utilisées à l’échelle de l’organisation
- Préciser la terminologie spécifique
- Harmoniser et expliquer les principes de fonctionnement de l’entreprise

Vous pouvez soit définir une préférence métier en créant une seule instruction en langage naturel, soit téléverser un fichier contenant vos préférences métier.Pour chaque préférence dans un fichier, Tableau Knowledge génère une préférence métier.

Si vous utilisez un fichier, respectez les recommandations suivantes :

- Séparez chaque préférence métier par une ligne vide : une préférence par paragraphe.
- Enregistrez le fichier dans n’importe quel format pris en charge : PDF, DOCX, TXT, MD ou CSV.

Pour ajouter une préférence métier globale :

1. Dans Tableau Knowledge, cliquez sur Gérer les graphiques dans le menu de navigation de gauche.
2. Cliquez sur le bouton Ajouter +.
3. Sélectionnez Ajouter des préférences métier.
4. Choisissez comment vous voulez procéder.Vous pouvez sélectionner Ajouter une préférence pour ajouter une seule instruction, ou sélectionner Téléverser un fichier pour téléverser un fichier de préférences.
5. Si vous avez choisi « Ajouter une préférence », remplissez les champs comme suit :
    
    1. Titre : vous pouvez attribuer un titre à la préférence métier pour faciliter son identification.
    2. Portée : ce champ ne peut pas être modifié.Il doit indiquer « Toutes les entités » (global)
    3. Préférence : ajoutez des instructions pour l’agent.Par exemple, « Pour toute question sur le chiffre d’affaires, additionnez toujours le TOTAL\_AMOUNT ».
    
    Enregistrez vos préférences.
6. Si vous avez choisi « Téléverser un fichier » :
    
    1. Faites glisser-déposer un fichier dans la fenêtre de téléversement ou utilisez le bouton Parcourir pour localiser votre fichier.
    2. Remplissez les champs comme suit :
        
        1. Titre : vous pouvez attribuer un titre à la préférence métier pour faciliter son identification.
        2. Portée : ne modifiez pas ce champ; il doit indiquer « Toutes les entités » (global)
    
    Enregistrez vos préférences.

## Connecter votre graphique de connaissances à Tableau MCP (Model Context Protocol)

La connexion de votre graphique de connaissances au serveur Tableau MCP permet à Tableau Agent et à d’autres agents d’interroger votre graphique de connaissances.Pour la prise en main d’un serveur Tableau MCP, lisez le guide [Prise en main](https://tableau.github.io/tableau-mcp/docs/getting-started).

## En savoir plus

Sur la page d’accueil, cliquez sur le bouton Commencer la visite pour lancer une visite guidée de tous les éléments de menu et obtenir de l’aide contextuelle sur les pages de Tableau Knowledge.

## Voir également

- [À propos de Tableau Knowledge](https://help.tableau.com/current/online/fr-ca/tableau_knowledge_about.htm)
- [Aide de Tableau Cloud](https://help.tableau.com/current/online/fr-ca/tableau-online-home.htm)
- [Tableau Cloud : Serveur Tableau MCP](https://tableau.github.io/tableau-mcp/docs/intro)
- [Aide de Salesforce : Tableau](https://help.salesforce.com/s/articleView?id=analytics.tableau.htm&type=5)