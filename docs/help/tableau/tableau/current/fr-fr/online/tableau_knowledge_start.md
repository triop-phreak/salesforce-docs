---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2db7876fa92e84358206820c39db756388e01baa24b21300506bf6f7b8461820
title: Prise en main de Tableau Knowledge
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/tableau_knowledge_start.md
canonical_url: https://help.tableau.com/current/online/fr-fr/tableau_knowledge_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c5aeded5604598ef960b520592f37f1e1c0d19b75968f68e0f6f970b146fbff
description: Introduces AI in Tableau features in Tableau Cloud for admins, analysts, and business users with trust layer security.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Prise en main de Tableau Knowledge

Utilisez ce guide pour prendre en main Tableau Knowledge. Les procédures décrites dans ce guide vous accompagnent tout au long des étapes de configuration initiale et expliquent comment créer votre premier graphe de connaissances.

**Remarque :** Tableau Knowledge est actuellement disponible en anglais uniquement.

## Licences et rôles

Tableau Knowledge est disponible sur Tableau Cloud+ et Tableau+.

Votre rôle sur le site Tableau Cloud détermine les actions que vous pouvez effectuer :

| Tâche | Rôle sur le site Tableau Cloud requis |
| --- | --- |
| Créer, modifier ou supprimer un graphe de connaissances | Administrateur de site Tableau Cloud - Creator, Administrateur de site Tableau Cloud - Explorer et Tableau Cloud Creator |
| Interroger un graphe de connaissances en tant qu’utilisateur ou via un agent | Tableau Cloud Explorer ou Tableau Cloud Viewer |

**Remarque :** si un utilisateur ne dispose pas d’autorisations d’affichage pour une ressource spécifiée, celle-ci n’apparaît pas dans son graphe de connaissances.

## Activer Tableau Knowledge

Tableau Cloud inclut la fonctionnalité Tableau Knowledge, mais la masque tant que vous ne l’avez pas activée.

Pour activer Tableau Knowledge :

1. Si vous n’avez pas d’organisation Salesforce, créez-en une maintenant. Pour plus d’informations sur la configuration d’une organisation Salesforce, consultez [Activer l’IA dans votre site Tableau Cloud](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm).
2. Dans Tableau Cloud, cliquez sur Paramètres.
3. Localisez la section Paramètres d’IA par fonctionnalité.
4. Trouvez la ligne indiquant Tableau Knowledge.
5. Dans la colonne Actions (…), cliquez sur les points de suspension et définissez Tableau Knowledge sur Activé.
6. En haut de la page Paramètres, enregistrez vos paramètres.
7. L’onglet Tableau Knowledge apparaît dans le volet de navigation de gauche.

## Ouvrir la page d’accueil Tableau Knowledge

Pour ouvrir la page d’accueil de Tableau Knowledge, cliquez sur Tableau Knowledge dans le volet de navigation de gauche. S’il ne s’y trouve pas, consultez [Activer Tableau Knowledge](#turn-on). Tableau Knowledge s’ouvre dans une nouvelle fenêtre. Pour revenir à Tableau Cloud, cliquez sur le bouton Revenir à Tableau Cloud en bas de la page.

## Explorer la page d’accueil de Tableau Knowledge

Lorsque vous ouvrez la page d’accueil de Tableau Knowledge, vous disposez d’une vue d’ensemble de l’intégrité de vos graphiques. Les métriques sont pertinentes _uniquement_ pour le graphe de connaissances sélectionné. Le tableau de bord n’affiche aucune donnée si vous n’avez pas encore créé ou activé de graphique.

Ce tableau de bord comporte plusieurs sections :

1. **Sélecteur de graphe de connaissances** : le sélecteur affiche jusqu’à cinq graphes de connaissances. Le graphe de connaissances par défaut apparaît en premier. La sélection d’un graphique modifie le reste de la page pour l’adapter au graphique sélectionné. Un seul graphe de connaissances peut être le graphe de connaissances par défaut. Pour plus d’informations, consultez [Graphe de connaissances par défaut](https://help.tableau.com/current/online/fr-fr/tableau_knowledge_about.htm#default-graph).
    
    **Remarque :** seuls les nœuds que vous avez l’autorisation d’afficher apparaissent dans le graphe de connaissances.
2. **Métriques** : dans la section Métriques, vous trouverez les points de données suivants :
    
    - **Couverture du contexte** : pourcentage d’entités fournissant d’un contexte métier minimum pour qu’un agent d’IA puisse les interpréter et répondre à des questions à leur sujet.
    - **Nœuds totaux** : nombre total de nœuds inclus dans le graphique.
    - **Relations** : nombre total d’arêtes incluses dans le graphique pour l’ensemble des nœuds du graphique.
    - **Problèmes** : nombre de problèmes signalés pour le graphe de connaissances. Utilisez Tableau Agent for Knowledge pour obtenir des suggestions ou le menu Conversation pour résoudre ces problèmes et maintenir ce nombre aussi bas que possible. Pour plus d’informations, consultez [Tableau Agent pour Knowledge](https://help.tableau.com/current/online/fr-fr/tableau_knowledge_about.htm#assistant).
3. **Score d’intégrité** : pourcentage indiquant le niveau d’intégrité de votre graphe de connaissances. Plus ce nombre est élevé, mieux c’est. Le système calcule ce pourcentage en faisant la moyenne du taux d’achèvement de chaque élément dans la section Fiche d’évaluation de la qualité.
4. **Fiche d’évaluation de la qualité** : fournit une répartition du score d’intégrité. Le score d’intégrité est établi à partir des métriques suivantes :
    
    - **Certification** : les sources de données publiées nécessitent une vérification et une certification pour être fiables. Ce graphique indique le pourcentage de sources certifiées.
    - **Propriété** : chaque type d’entité doit avoir un propriétaire. Le graphique représente le pourcentage de ressources appartenant à un propriétaire.
    - **Description** : lorsque les entités ont une description, les agents comprennent quelle est leur finalité. Ce graphique représente le pourcentage de nœuds comportant des descriptions.
    - **Nœuds connectés** : les nœuds orphelins sont source de confusion pour les agents, tandis que les nœuds connectés aident les agents à comprendre les relations entre les nœuds. Le graphique représente le pourcentage de nœuds connectés.
5. **Actions recommandées** : liste de suggestions générées par l’IA et proposées par Tableau Agent for Knowledge pour améliorer les performances de votre graphe de connaissances. Cliquez sur l’un des boutons pour afficher le problème qui requiert votre attention.

## Créer votre premier graphe de connaissances

1. Dans la page d’accueil de Tableau Knowledge, cliquez sur Gérer les graphiques.
2. En haut de la page du graphe de connaissances, cliquez sur \+ Créer un graphe.
3. La première étape consiste à sélectionner les classeurs à inclure dans le graphique. Pour inclure un classeur, cliquez sur l’onglet Classeurs. Les classeurs disponibles s’affichent dans le widget. Vous pouvez également rechercher ou filtrer les résultats dans le widget. Pour sélectionner un classeur, cliquez sur la case à cocher.
4. L’étape suivante consiste à sélectionner les sources de données publiées à inclure dans le graphique. Pour inclure une source, cliquez sur l’onglet Sources de données publiées. Les sources de données publiées disponibles s’affichent dans le widget. Vous pouvez également rechercher ou filtrer les résultats dans le widget. Pour sélectionner une source, cliquez sur la case à cocher.
5. Une fois votre sélection terminée, cliquez sur Continuer.
6. Dans le champ Nom du graphique, donnez au graphique un nom unique.
7. Ajoutez une description facultative.
8. Cliquez sur Créer un graphique au bas de la page.
9. Actualisez la page Graphes de connaissances. Votre nouveau graphe de connaissances s’affiche. Attendez qu’il soit prêt. Une fois prêt, passez à l’étape suivante : [Définir le graphe de connaissances par défaut](#set-as-default).

## Définir le graphe de connaissances par défaut

Comme vous n’avez créé qu’un seul graphe, faites-en votre graphe de connaissances par défaut. Pour plus d’informations, consultez [Graphe de connaissances par défaut](https://help.tableau.com/current/online/fr-fr/tableau_knowledge_about.htm#default-graph).

Si vous ne définissez pas de graphe de connaissances par défaut, un message d’erreur s’affiche. Pour le supprimer, définissez le graphe de connaissances par défaut.

Pour définir le graphe de connaissances par défaut :

1. Dans la page d’accueil de Tableau Knowledge, cliquez sur Gérer les graphiques.
2. La page affiche une section avec le graphe de connaissances que vous avez créé.
3. Sur cette section, cliquez sur le menu Plus (3 points verticaux).
4. Sélectionnez Définir par défaut.
5. Vérifiez que sur la page Gérer les graphes, la section du graphe de connaissances affiche une icône Par défaut.

## Naviguer dans votre graphe de connaissances

Les vues Graphique et Explorateur vous permettent de naviguer dans le graphe de connaissances et également de rechercher un nœud spécifique ou de descendre dans la hiérarchie du graphique pour explorer des nœuds individuels.

**Dans la vue Graphique**

Pour rechercher un nœud :

Dans la barre de recherche, saisissez le nom d’un nœud. À mesure de votre saisie, les résultats de recherche apparaissent. Cliquez sur l’un d’eux pour accéder directement au nœud.

Pour effectuer un zoom avant :

Dans la barre de navigation, cliquez sur l’icône +.

Pour faire un zoom arrière :

Dans la barre de navigation, cliquez sur l’icône -.

Pour descendre dans la hiérarchie :

Double-cliquez sur un nœud.

**Dans la vue Explorateur**

Pour explorer le graphique :

Le graphique est représenté sous la forme d’une arborescence verticale dont chaque nœud est réduit. Pour descendre dans la hiérarchie, développez le nœud concerné.

Pour rechercher un nœud :

Dans la barre de recherche, saisissez le nom d’un nœud. À mesure de votre saisie, les résultats de recherche apparaissent. Cliquez sur l’un d’eux pour accéder directement au nœud.

## Ajout de préférences d’entreprise globales

Les préférences d’entreprise globales s’appliquent à l’ensemble du graphe de connaissances. L’ajout de préférences d’entreprise globales permet aux agents de :

- Comprendre comment les données sont utilisées dans toute l’organisation
- Clarifier la terminologie spécifique
- Aligner et expliquer les principes appliqués par l’entreprise

Vous pouvez soit créer une préférence d’entreprise en créant une seule instruction en langage naturel, soit charger un fichier contenant vos préférences d’entreprise. Pour chaque préférence du fichier, Tableau Knowledge génère une préférence d’entreprise.

Si vous utilisez un fichier, suivez les recommandations suivantes :

- Séparez chaque préférence d’entreprise par une ligne vide — une préférence par paragraphe.
- Enregistrez le fichier dans l’un des formats pris en charge : PDF, DOCX, TXT, MD ou CSV.

Pour ajouter une préférence d’entreprise globale :

1. Depuis Tableau Knowledge, cliquez sur Gérer les graphiques dans le menu de navigation de gauche.
2. Cliquez sur le bouton Ajouter +.
3. Sélectionnez Ajouter des préférences d’entreprise.
4. Choisissez la manière dont vous souhaitez procéder. Vous pouvez soit sélectionner Ajouter une préférence pour ajouter une seule instruction, soit sélectionner Charger un fichier pour charger un fichier de préférences.
5. Si vous avez choisi Ajouter une préférence, renseignez les champs comme suit :
    
    1. Titre : vous pouvez donner un titre à la préférence d’entreprise pour en faciliter l’identification.
    2. Portée : ce champ ne peut pas être modifié. Il doit indiquer « Toutes les entités (global) »
    3. Préférence : ajoutez des instructions pour l’agent. Par exemple : « En cas de question sur les revenus, toujours faire la somme de TOTAL\_AMOUNT ».
    
    Enregistrez vos préférences.
6. Si vous avez choisi « Charger un document » :
    
    1. Faites glisser et déposez un fichier dans la fenêtre de chargement ou utilisez le bouton Parcourir pour localiser votre fichier.
    2. Remplissez les champs comme suit :
        
        1. Titre : vous pouvez donner un titre à la préférence d’entreprise pour en faciliter l’identification.
        2. Portée : ne le modifiez pas, il doit indiquer « Toutes les entités (global) »
    
    Enregistrez vos préférences.

## Connecter votre graphe de connaissances au protocole Tableau Model Context Protocol (MCP)

La connexion de votre graphe de connaissances au serveur Tableau MCP permet à Tableau Agent et à d’autres agents d’interroger votre graphe de connaissances. Pour démarrer avec un serveur Tableau MCP, consultez le guide [Prise en main](https://tableau.github.io/tableau-mcp/docs/getting-started).

## En savoir plus

Lorsque vous êtes sur la page d’accueil, cliquez sur le bouton Démarrer la visite, qui ouvre une visite guidée de tous les éléments du menu et fournit une aide contextuelle pour les pages Tableau Knowledge.

## Voir également

- [À propos de Tableau Knowledge](https://help.tableau.com/current/online/fr-fr/tableau_knowledge_about.htm)
- [Aide de Tableau Cloud](https://help.tableau.com/current/online/fr-fr/tableau-online-home.htm)
- [Tableau Cloud : Tableau MCP Server](https://tableau.github.io/tableau-mcp/docs/intro)
- [Aide Salesforce : Tableau](https://help.salesforce.com/s/articleView?id=analytics.tableau.htm&type=5&language=fr)