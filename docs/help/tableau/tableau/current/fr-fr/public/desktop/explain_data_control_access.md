---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2be21d06946c56bec2ecd2f3cecca7ad4e92607c47e5429a1a15bf22778beeda
title: Contrôler l’accès à Explique-moi les données
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/explain_data_control_access.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/explain_data_control_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 64787d202623c205eafbaa711fff37d2e424a117ebded7a18cc26b482e11e9ec
description: Control who can access Explain Data and which explanation types and fields appear.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Contrôler l’accès à Explique-moi les données

Votre accès à Explique-moi les données variera en fonction de votre rôle sur le site et des autorisations de contenu. Explique-moi les données est toujours disponible pour les auteurs dans Tableau Desktop. Les utilisateurs dotés des autorisations appropriées peuvent exécuter Explique-moi les données en mode de modification dans Tableau Cloud et Tableau Server.

Les auteurs peuvent également contrôler si Explique-moi les données est disponible en mode d’affichage dans les classeurs publiés et quels types d’explications sont affichés.

Gardez à l’esprit qu’Explique-moi les données peut révéler des dimensions et des mesures de la source de données qui ne sont pas représentées dans la vue. En tant qu’auteur, vous devriez exécuter Explique-moi les données et tester les explications obtenues pour vous assurer que des données sensibles ne sont pas exposées dans vos classeurs publiés.

## Qui peut accéder à Explique-moi les données

Explique-moi les données est activé par défaut au niveau du site. Les administrateurs de serveur (Tableau Server) et les administrateurs de site (Tableau Cloud) peuvent contrôler si Explique-moi les données est disponible pour un site. Pour plus d’informations, consultez [Désactiver ou activer Explique-moi les données pour un site](https://help.tableau.com/current/public/desktop/fr-fr/explain_data_enable.htm).

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">Mode</th><th class="table--plain" style="text-align: left;">Qui peut accéder</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Mode d’affichage</b></p></td><td class="table--plain"><p>Les utilisateurs Tableau de type <b>Viewer</b>, <b>Explorer </b>et <b>Creator </b>dotés de la capacité d’autorisation Exécuter Explique-moi les données peuvent exécuter et explorer les explications Explique-moi les données en mode d’affichage.</p></td></tr><tr><td class="table--plain"><p><b>Mode de modification</b></p><p style="font-weight: bold;">&nbsp;</p></td><td class="table--plain"><p>Les utilisateurs Tableau de type <b>Creator </b>peuvent exécuter Explique-moi les données lors de la modification d’une vue dans <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Cloud ou Tableau Server. Les utilisateurs de type <b>Explorer </b>dotés de la capacité d’autorisation Exécuter Explique-moi les données et d’autorisations de modification peuvent exécuter Explique-moi les données lors de la modification d’un classeur dans Tableau Cloud ou Tableau Server.</p><p>Les utilisateurs de type Creator et Explorer qui disposent d’autorisations d’édition peuvent ouvrir de nouvelles feuilles de calcul pour une analyse plus approfondie.</p><p>Ils peuvent également utiliser les paramètres d’Explique-moi les données pour contrôler qui peut utiliser les données d’explication et ce qu’il peut voir.</p></td></tr></tbody></table>

## Contrôler qui peut utiliser Explique-moi les données et ce qu’il peut voir

Une combinaison de paramètres doit être activée pour que la fonction Explique-moi les données soit disponible en mode d’édition et en mode d’affichage dans Tableau Cloud et Tableau Server.

### Mode de modification

Conditions requises pour que les auteurs exécutent Explique-moi les données ou modifient les paramètres Explique-moi les données en mode de modification :

- Paramètre du site : la Disponibilité d’Explique-moi les données est définie sur Activer. Activé par défaut.
- Rôle sur le site : Creator ou Explorer (peut publier)
- Autorisations : Capacité Exécuter Explique-moi les données définie sur Autorisé. Non spécifié par défaut. Si vous ouvrez un classeur (Tableau version 2022.1 ou antérieure) qui utilisait cette autorisation dans Tableau version 2022.2 ou ultérieure, vous devrez réinitialiser la fonctionnalité Exécuter Explique-moi les données sur Autorisé.

**Remarque :** la fonctionnalité Télécharger les données complètes pour un utilisateur de type Creator ou Explorer (peut publier) contrôle si l’utilisateur voit l’option Afficher les données complètes dans les explications des valeurs extrêmes. Les Viewers se voient toujours refuser la capacité de téléchargement des données complètes. Cependant, tous les utilisateurs peuvent voir les détails au niveau de l’enregistrement lorsque le type d’explication Valeurs extrêmes est activé dans les paramètres d’Explique-moi les données.

Les utilisateurs Creator et Explorer disposant d’autorisations de modification et de la capacité d’autorisation Exécuter Explique-moi les données peuvent accéder aux **Paramètres d’Explique-moi les données**, qui fournissent des options pour contrôler :

- [Types d’explication qui sont affichés](#ControlExpTypes) dans le volet Guide des données.
- Les [champs qui sont inclus dans ou exclus de](#ControlFields) l’analyse statistique.

Ces options sont définies pour l’ensemble du classeur et ne peuvent être définies que dans la boîte de dialogue Paramètres d’Explique-moi les données.

### Mode d’affichage

Conditions requises pour que tous les utilisateurs exécutent Explique-moi les données en mode d’affichage :

- Paramètre du site : la Disponibilité d’Explique-moi les données est définie sur Activer. Activé par défaut.
- Rôle sur le site : Creator, Explorer ou Viewer
- Autorisations : Capacité Exécuter Explique-moi les données définie sur Autorisé. Non spécifié par défaut. Si vous ouvrez un classeur (Tableau version 2022.1 ou antérieure) qui utilisait cette autorisation dans Tableau version 2022.2 ou ultérieure, vous devrez réinitialiser la fonctionnalité Exécuter Explique-moi les données sur Autorisé.

**Remarque** : pour voir les explications des valeurs atypiques détectées dans le Guide des données, les utilisateurs d’une visualisation doivent disposer de l’autorisation Explique-moi les données pour le classeur ou la vue. Le propriétaire du classeur devra ouvrir les paramètres d’autorisations pour ce classeur dans Tableau Server ou Tableau Cloud et accorder l’autorisation Explique-moi les données à cet utilisateur.

### Ouvrir la boîte de dialogue Paramètres d’Explique-moi les données

1. Dans le menu Analyse, choisissez Paramètres de la fonction Explique-moi les données. Sinon, dans le volet Guide des données, cliquez sur l’icône Paramètres (en bas à droite).  
      
    ![Icône de paramètres d’Explique-moi les données, représentée par un engrenage.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/explaindata_settingsbutton.png)

### Inclure ou exclure les types d’explication affichés par Explique-moi les données

Les utilisateurs de type Creator et Explorer qui disposent d’autorisations de modification peuvent choisir d’exclure (ou d’inclure) les types d’explication affichés pour tous les utilisateurs de classeur.

1. Dans la boîte de dialogue **[Paramètres d’Explique-moi les données](#OpenEXDsettings)**, cliquez sur l’onglet Types d’explication.  
      
    ![Une liste de types d’explication Explique-moi les données avec des cases à cocher pour sélectionner ou désélectionner chaque type.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/explaindata_explanationtypes.png)
2. Dans la liste des types d’explication, sélectionnez ou effacez un type d’explication.
3. Cliquez sur OK.

Testez le paramètre en enregistrant et en fermant le classeur publié, puis en ouvrant une vue à partir du classeur en mode d’affichage. Sélectionnez un repère qui contient généralement des explications de valeur extrême, puis exécutez Explique-moi les données pour vérifier les résultats de l’explication.

### Inclure ou exclure des champs utilisés pour l’analyse statistique

Les utilisateurs de type Creator et Explorer qui disposent d’autorisations de modification peuvent choisir d’exclure (ou d’inclure) les champs éligibles pour l’analyse.

1. Dans le volet Guide des données (en bas à droite), cliquez sur l’icône Paramètres. Sinon, cliquez sur le bouton Modifier dans la [vue Champs analysés](https://help.tableau.com/current/public/desktop/fr-fr/explain_data_lm_status.htm#ViewAnalyzed).  
      
    ![Bouton Modifier dans le volet Champs analysés.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/explaindata_editfields.png)
2. Dans la boîte de dialogue **[Paramètres d’Explique-moi les données](#OpenEXDsettings)**, cliquez sur l’onglet Champs.
3. Dans la liste des champs sous Inclure, cliquez sur la flèche déroulante et sélectionnez Automatique pour inclure un champ éligible à chaque exécution d’Explique-moi les données pour ce classeur.  
      
    Notez que les champs doivent comporter moins de 500 valeurs uniques pour être inclus dans l’analyse.  
      
    ![Fenêtre de paramètres d’Explique-moi les données avec une mesure sélectionnée et le menu déroulant développé pour afficher les options d’inclusion ou d’exclusion de champ.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/explaindata_excludefield.png)  
      
    Sélectionnez Ne jamais inclure pour exclure explicitement le champ.  
    Sélectionnez Inclure aucun pour exécuter une analyse statistique sur les données sans tenir compte des champs.  
    Sélectionnez Réinitialiser pour revenir aux paramètres par défaut.
4. Cliquez sur OK.

Testez le paramètre en enregistrant le classeur publié. Sélectionnez un repère, puis exécutez Explique-moi les données pour vérifier les résultats de l’explication.

## Configurer Tableau pour permettre aux utilisateurs de partager des explications par e-mail et Slack

Les administrateurs Tableau peuvent contrôler si les explications peuvent être partagées en mode d’affichage via e-mail ou Slack avec d’autres utilisateurs Tableau.

Suivez ces étapes pour autoriser les notifications et le partage via e-mail et Slack dans Tableau Cloud ou Tableau Server :

1. Cliquez sur Paramètres.
2. Dans l’onglet Général, faites défiler jusqu’à Gérer les notifications.
3. Pour Collaboration, sélectionnez Partager pour Sur Tableau , E-mail et Slack.

Pour partager des explications via Slack, l’application Tableau doit être configurée pour votre espace de travail Slack. Le partage d’explications est activé par défaut dans Tableau Cloud.

Dans Tableau Server, un administrateur devra configurer l’application Tableau pour Slack. Pour plus d’informations, consultez [Intégrer Tableau à un espace de travail Slack](https://help.tableau.com/current/server/fr-fr/slack_admin.htm).