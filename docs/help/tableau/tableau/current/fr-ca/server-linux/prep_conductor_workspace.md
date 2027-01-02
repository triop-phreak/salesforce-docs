---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 434b6143301c082e1ea06f3359ff39f1dbf275a12d64d82532b7815c3cc07d67
title: À propos de l’espace de travail Flux
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/prep_conductor_workspace.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_workspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dcb79f2eb41cef0b9841e73b7ad7bb7562d2a2c730942f9709e1655c59c601e4
description: Understand the flow workspace pages for managing flows on the web.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# À propos de l’espace de travail Flux

Après avoir publié votre flux, vous pouvez planifier des tâches ou des tâches liées (version 2021.3 et versions ultérieures) dans Tableau Server pour exécuter automatiquement vos flux sur une base régulière et ainsi garder à jour vos données de sortie. Vous pouvez également exécuter vos flux manuellement à tout moment (Gestion des données non requis).

Tableau Prep Conductor exploite une grande partie des mêmes fonctionnalités de gestion des flux que vous pourriez voir lors de la gestion des classeurs ou de sources de données depuis Tableau Desktop dans Tableau Server. Par exemple, tout comme les actualisations d’extraits, les tâches de flux planifiées et les exécutions de flux sur demande sont mises en file d’attente en tant que tâches d’arrière-plan. Mais lorsqu’il s’agit de travailler avec des flux, il existe quelques différences.

## Page Présentation du flux

La page Aperçu du flux est la page d’accueil principale où vous pouvez afficher des données sur votre flux et planifier, surveiller et gérer le flux. Si vous n’avez pas le Gestion des données, différentes options s’offrent à vous.

Ouvrez la page Présentation du flux en cliquant sur un flux dans votre liste. Vous pouvez y accéder depuis Contenu > Explorer > Tous les flux ou en ouvrant le projet qui contient vos flux.

![La page Présentation du flux Tableau Prep.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_parameters_flow_overview.png)

1. L’en-tête répertorie le nom du flux, le propriétaire du flux et la date à laquelle le flux a été modifié pour la dernière fois. À partir de la version 2020.4, cliquez sur Modifier pour modifier les flux existants.
    
    Ajoutez un flux à vos favoris ou à partir du menu Plus d’actions![L’option de menu Plus d’options représentée par 3 points.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_server_rmoremenu.png), vous pouvez également modifier, exécuter, télécharger le flux, définir des autorisations, modifier le propriétaire du flux, restaurer les versions précédentes du flux, etc.
2. Affichez et modifiez la description du flux et définissez des balises pour aider les autres à trouver les flux qu’ils recherchent.
3. Affichez les étapes de sortie d’un flux ainsi que tous les paramètres appliqués au flux (version 2021.4 et versions ultérieures), l’état de la dernière mise à jour, toute programmation à laquelle la sortie est affectée et toute erreur de la dernière exécution du flux. Vous pouvez également cliquer sur le bouton Exécuter![Le bouton Exécuter le flux est représenté par une flèche vers la droite dans un cercle.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_server_run_button.png) pour exécuter toutes les étapes de sortie ou des étapes de sortie individuelles sur demande.
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><span class="uicontrol">Paramètres</span></td><td><p>Si le flux comprend des paramètres utilisateur, la dernière valeur du paramètre exécutée dans le flux est affichée et vous pouvez voir toutes les sorties générées dans la colonne <span class="uicontrol">Sortie</span>. Lorsque le flux est exécuté, vous êtes invité à saisir les valeurs des paramètres.</p><p>Les paramètres système (version&nbsp;2023.2 et ultérieure) sont générés automatiquement au moment de l’exécution du flux et le type de paramètre système est affiché dans la colonnes <span class="uicontrol">Paramètres</span>. Pour voir la dernière valeur de paramètre système appliquée au flux, modifiez le flux.</p><p>Pour plus d’information sur l’utilisation des paramètres dans des flux, consultez <a href="https://help.tableau.com/current/prep/fr-ca/prep_parameters.htm" target="_blank">Créer et utiliser des paramètres dans les flux</a> dans l’aide de Tableau Prep.</p></td></tr><tr><td><span class="uicontrol">État</span></td><td>Une fois qu’un flux s’est exécuté avec succès, les sorties qui sont des sources de données deviennent des liens sur lesquels vous pouvez cliquer pour ouvrir la page <span class="uicontrol">Source de données</span> afin d’afficher plus d’information sur la source de données ou de modifier la connexion d’entrée du flux.</td></tr><tr><td><span class="uicontrol">Programmation</span></td><td><p>Dans le champ <span class="uicontrol">Programmation</span>, affichez les tâches planifiées auxquelles l’étape de sortie est affectée. Une sortie de flux peut être affectée à une ou plusieurs tâches.</p><p>Si aucune programmation n’a encore été affectée, cliquez sur <span class="uicontrol">Créer une nouvelle tâche</span> pour ajouter l’étape de sortie à une programmation. Pour exécuter immédiatement le flux afin de mettre à jour une étape de sortie spécifique, cliquez sur le bouton <span class="uicontrol">Exécuter</span><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/prep_server_run_button.png" alt="Le bouton Exécuter le flux est représenté par une flèche vers la droite dans un cercle."> sur le côté gauche de la ligne.</p></td></tr><tr><td><span class="uicontrol">Erreurs</span></td><td><p>Si le flux contient des erreurs, l’exécution du flux va échouer. Les erreurs de connectivité peuvent être résolues directement en accédant à l’onglet <span class="uicontrol">Connexions</span> du flux et en modifiant les connexions d’entrée.</p><p>Pour résoudre toute autre erreur de flux, modifiez le flux, puis republiez-le et essayez à nouveau de l’exécuter. Si vous utilisez une version antérieure de Tableau Prep Builder, dans le menu <span class="uicontrol">Plus d’actions</span><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/prep_server_rmoremenu.png" alt="L’option de menu Plus d’options représentée par 3&nbsp;points.">, vous pouvez également télécharger et ouvrir le flux dans Tableau Prep Builder, puis le republier et réessayer d’exécuter le flux.</p></td></tr></tbody></table>
4. Affichez une image du flux.

### Page de vue d’ensemble du flux sans le Gestion des données

Si vous n’avez pas installé le Gestion des données installé sur votre serveur, vous pouvez toujours publier des flux vers Tableau Server, mais vous verrez moins d’options pour gérer votre flux.

![Connexions de Tableau Prep.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_webauth_no_dm_addon.png)

## Page Connexions du flux

Affichez les emplacements d’entrée et de sortie d’un flux, les types de connexion, les paramètres d’authentification, les étapes d’entrée et de sortie et toute erreur de connectivité. Vous pouvez définir des paramètres d’authentification lors de la publication d’un flux. Pour plus d’information, consultez [Publier un flux sur Tableau Server ou Tableau Online](https://help.tableau.com/current/prep/fr-ca/prep_conductor_publish_flow.htm).

Pour les types d’entrée de base de données, cliquez sur le menu Plus d’actions![L’option de menu Plus d’options représentée par 3 points.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_server_rmoremenu.png) d’une connexion d’entrée pour modifier la connexion, ainsi que le nom du serveur, le port, le nom d’utilisateur et le mot de passe.

![Une table des types de connexion et de leurs sources dans Tableau Prep.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_serverconnections.png)

## Page Tâches planifiées de flux (Gestion des données obligatoire)

Affichez toutes les programmations auxquelles le flux est affecté, les sorties incluses dans ces programmations et tous les paramètres appliqués au flux (version 2021.4 et versions ultérieures). En tant qu’administrateur, vous pouvez cliquer sur le lien de la programmation pour ouvrir la page Programmations et afficher une liste des flux affectés à cette programmation. Pour plus d’information sur l’attribution de flux à une programmation, consultez Programmer des tâches de flux dans l’aide de [Tableau Server](https://help.tableau.com/current/online/fr-ca/prep_conductor_online_schedule_flow_task.htm) ou [Tableau Cloud](https://help.tableau.com/current/server/fr-ca/prep_conductor_schedule_flow_task.htm).

Pour afficher les sorties d’une programmation ou les tâches affectées à une tâche liée (version 2021.3 et versions ultérieures), cliquez sur les liens dans la colonne Type de programmation.

Vous pouvez également ajouter de nouvelles tâches ou gérer celles qui existent déjà depuis cette page. Pour agir sur une tâche existante, cochez la case sur une fiche de tâche, puis cliquez sur le menu déroulant Actions pour exécuter, modifier ou supprimer la tâche.

Si le flux ne s’exécute pas après un nombre configuré de tentatives consécutives, le flux est automatiquement suspendu.

Vous pouvez voir cet état dans l’onglet Présentation ainsi que dans cet onglet. Vous pouvez reprendre les tâches suspendues à partir de ce menu.

Pour plus d’information sur la définition du seuil des tâches de flux suspendues, consultez [Étape 5 : Configurations facultatives du serveur](https://help.tableau.com/current/server/fr-ca/prep_conductor_config_server_optional.htm). Pour plus d’information sur les tâches de flux suspendues, consultez [Afficher et résoudre les erreurs](https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_monitor_flow.htm#View_Errors).

**Remarque :** La page Tâches planifiées pour les flux a été repensée dans la version 2021.3. Votre vue peut être différente selon la version de votre serveur.

![La page Flux avec l’onglet Tâches planifiées sélectionné](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_parameters_scheduled_tasks.png)

## Page Programmations

Sur la page Programmations, vous pouvez afficher les flux affectés à une programmation et les détails sur les exécutions de flux. Si la programmation comprend des tâches liées (version 2021.3 et versions ultérieures), le nombre de flux inclus dans les tâches liées est affiché.

Vous pouvez exécuter le programme sur demande et exécuter tous les flux qui lui sont affectés. Vous pouvez également sélectionner un ou plusieurs flux, puis utiliser le menu Actions pour modifier la programmation ou la priorité du flux, supprimer les flux sélectionnés de la programmation ou reprendre les flux suspendus.

Pour plus d’information sur la configuration d’une programmation, consultez [Étape 3 : Créer des programmations pour les tâches de flux](https://help.tableau.com/current/server/fr-ca/prep_conductor_create_schedule_definitions.htm).

![Une table qui affiche les détails du flux, notamment la priorité, l’état, la dernière exécution, la prochaine exécution programmée et les erreurs.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_server_schedules_page.png)

## Historique d’exécution de flux (Gestion des données obligatoire)

Consultez, recherchez et triez une liste d’exécutions historiques pour un flux. Cette page inclut également des détails sur l’exécution du flux, tels que le type d’exécution, les valeurs de paramètre appliquées aux flux inclus dans chaque exécution de flux (version 2021.4 et versions ultérieures), la durée et le nombre de lignes générées.

Si la sortie du flux comporte une erreur, survolez l’erreur pour afficher les messages. Le cas échéant, cliquez sur le lien Accéder aux connexions dans le message d’erreur pour accéder à la page Connexions afin de corriger les erreurs de connectivité. Vous pouvez également modifier le flux directement pour corriger les erreurs, ou cliquer sur Télécharger le flux pour télécharger et corriger les erreurs de flux dans Tableau Prep Builder, puis republier le flux pour continuer à le gérer à l’aide de Tableau Prep Conductor.

**Remarque :** l’historique d’exécution d’un flux est conservé jusqu’à ce que le flux soit supprimé.

![L’onglet Historique d’exécution est sélectionné et la colonne Erreurs affiche un message concernant les erreurs.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_parameters_run_history.png)

## Historique des révisions de flux

Si vous devez rétablir une version précédente d’un flux, à partir du menu Plus d’actions![L’option de menu Plus d’options représentée par 3 points.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_server_rmoremenu.png) pour le flux, sélectionnez Historique des révisions. Dans la boîte de dialogue Historique des révisions, sélectionnez la version du flux dans la liste à laquelle vous souhaitez revenir.

![Une table de l’historique des révisions avec l’option permettant de restaurer une révision.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_server_revisionhistory.png)

## Qui peut le faire?

Seuls les administrateurs de serveur peuvent activer les clés produit Gestion des données.

Les administrateurs de serveur peuvent activer Tableau Prep Conductor.

Les créateurs peuvent créer, modifier et exécuter des flux manuellement. Si le Gestion des données est installé, les créateurs peuvent exécuter des flux selon une programmation.