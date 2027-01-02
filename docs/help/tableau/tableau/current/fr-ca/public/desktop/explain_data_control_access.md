---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d32a292a1866c9a7855d686b7fbe7aad0641455a0a598b6b46ac316c4108d296
title: Contrôler l’accès à Expliquer les données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/explain_data_control_access.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/explain_data_control_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e127e5fe6553a4c236ce427d44601b986332a33d962735906baa5aebc11e1c3e
description: Control who can access Explain Data and which explanation types and fields appear.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Contrôler l’accès à Expliquer les données

Votre accès à Expliquer les données variera en fonction de votre rôle sur le site et des autorisations de contenu. Expliquer les données est toujours disponible pour les auteurs dans Tableau Desktop. Les utilisateurs dotés des autorisations appropriées peuvent exécuter Expliquer les données en mode de modification dans Tableau Cloud et Tableau Server.

Les auteurs peuvent également contrôler si Expliquer les données est disponible en mode d’affichage dans les classeurs publiés et quels types d’explications sont affichés.

Gardez à l’esprit qu’Expliquer les données peut révéler des dimensions et des mesures de la source de données qui ne sont pas représentées dans la vue. En tant qu’auteur, vous devriez exécuter Expliquer les données et tester les explications obtenues pour vous assurer que des données sensibles ne sont pas exposées dans vos classeurs publiés.

## Qui peut accéder à Expliquer les données

Expliquer les données est activé par défaut au niveau du site. Les administrateurs de serveur (Tableau Server) et les administrateurs de site (Tableau Cloud) peuvent contrôler si Expliquer les données est disponible pour un site. Pour plus d’informations, consultez [Désactiver ou activer Expliquer les données pour un site](https://help.tableau.com/current/public/desktop/fr-ca/explain_data_enable.htm).

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">Mode</th><th class="table--plain" style="text-align: left;">Qui peut accéder</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Mode d’affichage</b></p></td><td class="table--plain"><p>Les utilisateurs Tableau de type <b>Viewer</b>, <b>Explorer </b>et <b>Creator </b>dotés de la capacité d’autorisation Exécuter Expliquer les données peuvent exécuter et explorer les explications Expliquer les données en mode d’affichage.</p></td></tr><tr><td class="table--plain"><p><b>Mode de modification</b></p><p style="font-weight: bold;">&nbsp;</p></td><td class="table--plain"><p>Les utilisateurs Tableau de type <b>Creator </b>peuvent exécuter Expliquer les données lors de la modification d’une vue dans <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Cloud ou Tableau Server. Les utilisateurs de type <b>Explorer </b>dotés de la capacité d’autorisation Exécuter Expliquer les données et d’autorisations de modification peuvent exécuter Expliquer les données lors de la modification d’un classeur dans Tableau Cloud ou Tableau Server.</p><p>Les utilisateurs de type Creator et Explorer qui disposent d’autorisations d’édition peuvent ouvrir de nouvelles feuilles de calcul pour une analyse plus approfondie.</p><p>Ils peuvent également utiliser les paramètres d’Expliquer les données pour contrôler qui peut utiliser les données d’explication et ce qu’il peut voir.</p></td></tr></tbody></table>

## Contrôler qui peut utiliser Expliquer les données et ce qu’il peut voir

Une combinaison de paramètres doit être activée pour que la fonction Expliquer les données soit disponible en mode d’édition et en mode d’affichage dans Tableau Cloud et Tableau Server.

### Mode de modification

Conditions requises pour que les auteurs exécutent Expliquer les données ou modifient les paramètres Expliquer les données en mode de modification :

- Paramètre du site : la Disponibilité d’Expliquer les données est définie sur Activer. Activé par défaut.
- Rôle sur le site : Creator ou Explorer (peut publier)
- Autorisations : Capacité Exécuter Expliquer les données définie sur Autorisé. Non spécifié par défaut. Si vous ouvrez un classeur (Tableau version 2022.1 ou antérieure) qui utilisait cette autorisation dans Tableau version 2022.2 ou ultérieure, vous devrez réinitialiser la fonctionnalité Exécuter Expliquer les données sur Autorisé.

**Remarque :** la fonctionnalité Télécharger les données complètes pour un utilisateur de type Creator ou Explorer (peut publier) contrôle si l’utilisateur voit l’option Afficher les données complètes dans les explications des valeurs extrêmes. Les Viewers se voient toujours refuser la capacité de téléchargement des données complètes. Cependant, tous les utilisateurs peuvent voir les détails au niveau de l’enregistrement lorsque le type d’explication Valeurs extrêmes est activé dans les paramètres d’Expliquer les données.

Les utilisateurs Creator et Explorer disposant d’autorisations de modification et de la capacité d’autorisation Exécuter Expliquer les données peuvent accéder aux **Paramètres d’Expliquer les données**, qui fournissent des options pour contrôler :

- Les [types d’explication qui sont affichés](#ControlExpTypes) dans le volet Guide des données.
- Les [champs qui sont inclus dans ou exclus de](#ControlFields) l’analyse statistique.

Ces options sont définies pour l’ensemble du classeur et ne peuvent être définies que dans la boîte de dialogue Paramètres d’Expliquer les données.

### Mode d’affichage

Conditions requises pour que tous les utilisateurs exécutent Expliquer les données en mode d’affichage :

- Paramètre du site : la Disponibilité d’Expliquer les données est définie sur Activer. Activé par défaut.
- Rôle sur le site : Creator, Explorer ou Viewer
- Autorisations : Capacité Exécuter Expliquer les données définie sur Autorisé. Non spécifié par défaut. Si vous ouvrez un classeur (Tableau version 2022.1 ou antérieure) qui utilisait cette autorisation dans Tableau version 2022.2 ou ultérieure, vous devrez réinitialiser la fonctionnalité Exécuter Expliquer les données sur Autorisé.

**Remarque** : pour visualiser les explications des valeurs atypiques détectées dans le Guide des données, les utilisateurs d’une visualisation doivent disposer de l’autorisation « Expliquer les données » pour accéder au classeur ou à la vue. Le propriétaire du classeur devra ouvrir les paramètres d’autorisation pour ce classeur dans Tableau Server ou Tableau Cloud et accorder l’autorisation « Expliquer les données » à cet utilisateur.

### Ouvrir la boîte de dialogue Paramètres d’Expliquer les données

1. À partir du menu Analyse, choisissez Expliquer les paramètres de données. Ou, dans le volet Guide des données, cliquez sur l’icône des paramètres (en bas à droite).  
      
    ![Icône Expliquer les paramètres de données, représentée par un engrenage.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/explaindata_settingsbutton.png)

### Inclure ou exclure les types d’explication affichés par Expliquer les données

Les utilisateurs de type Creator et Explorer qui disposent d’autorisations de modification peuvent choisir d’exclure (ou d’inclure) les types d’explication affichés pour tous les utilisateurs de classeur.

1. Dans la boîte de dialogue **[Paramètres d’Expliquer les données](#OpenEXDsettings)**, cliquez sur l’onglet Types d’explication.  
      
    ![Une liste de types d’explication d’Expliquer les données avec des cases à cocher pour sélectionner ou désélectionner chaque type.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/explaindata_explanationtypes.png)
2. Dans la liste des types d’explication, sélectionnez ou effacez un type d’explication.
3. Cliquez sur OK.

Testez le paramètre en enregistrant et en fermant le classeur publié, puis en ouvrant une vue à partir du classeur en mode d’affichage. Sélectionnez un repère qui contient généralement des explications de valeur extrême, puis exécutez Expliquer les données pour vérifier les résultats de l’explication.

### Inclure ou exclure des champs utilisés pour l’analyse statistique

Les utilisateurs de type Creator et Explorer qui disposent d’autorisations de modification peuvent choisir d’exclure (ou d’inclure) les champs éligibles pour l’analyse.

1. Dans le volet Guide des données (en bas à droite), cliquez sur l’icône des paramètres. Ou cliquez sur le bouton Modifier dans la [vue Champs analysés](https://help.tableau.com/current/public/desktop/fr-ca/explain_data_lm_status.htm#ViewAnalyzed).  
      
    ![Bouton Modifier dans le volet Champs analysés.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/explaindata_editfields.png)
2. Dans la boîte de dialogue **[Paramètres d’Expliquer les données](#OpenEXDsettings)**, cliquez sur l’onglet Champs.
3. Dans la liste des champs sous Inclure, cliquez sur la flèche déroulante et sélectionnez Automatique pour inclure un champ éligible à chaque exécution d’Expliquer les données pour ce classeur.  
      
    Notez que les champs doivent comporter moins de 500 valeurs uniques pour être inclus dans l’analyse.  
      
    ![Fenêtre des paramètres Expliquer les données avec une mesure sélectionnée et le menu déroulant développé pour afficher les options permettant d’inclure ou d’exclure le champ.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/explaindata_excludefield.png)  
      
    Sélectionnez Ne jamais inclure pour exclure explicitement le champ.  
    Sélectionnez Inclure aucun pour exécuter une analyse statistique sur les données sans tenir compte des champs.  
    Sélectionnez Réinitialiser pour revenir aux paramètres par défaut.
4. Cliquez sur OK.

Testez le paramètre en enregistrant le classeur publié. Sélectionnez un repère, puis exécutez Expliquer les données pour vérifier les résultats de l’explication.

## Configurer Tableau de manière à permettre aux utilisateurs de partager des explications par courriel et dans Slack

Les administrateurs Tableau peuvent contrôler si les explications peuvent être partagées en mode visualisation par courriel ou dans Slack avec d’autres utilisateurs Tableau.

Procédez comme suit pour autoriser les notifications et le partage par courriel et dans Slack dans Tableau Cloud ou Tableau Server :

1. Cliquez sur Paramètres.
2. Dans l’onglet Général, faites défiler jusqu’à la section Gérer les notifications.
3. Pour Collaboration, sélectionnez Partager pour Sur Tableau, par courriel et dans Slack.

Pour partager des explications dans Slack, l’application Tableau doit être configurée pour votre espace de travail Slack. Le partage d’explications dans Slack est activé par défaut dans Tableau Cloud.

Dans Tableau Server, un administrateur devra configurer l’application Tableau pour Slack. Pour plus d’informations, consultez [Intégrer Tableau à un espace de travail Slack](https://help.tableau.com/current/server/fr-ca/slack_admin.htm).