---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9becb69c934224cb9db4aa52bff9cf64bdec5985cfd94fc4fbae7cc9a423678b
title: Gérer Admin Insights
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/adminview_insights_manage.md
canonical_url: https://help.tableau.com/current/online/fr-ca/adminview_insights_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31f36adf3fe01abd086e89b9e12a0a0de8fa0015c0c382bbf2ecf3dd270dd518
description: Manage the Admin Insights project, including access, data freshness, and updates to the Starter workbook.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Gérer Admin Insights

Admin Insights est un projet spécifique à Tableau Cloud est pré-rempli avec des sources de données soigneusement sélectionnées et un classeur prédéfini des données de votre site. En utilisant les ressources mises à votre disposition par le projet Admin Insights, vous pouvez créer des vues personnalisées qui vous aideront à répondre à des questions courantes sur votre site.

## Admin Insights contre Vues administratives

Le projet Admin Insights et les vues administratives pré-intégrées (accessibles à partir de la page État de Tableau Cloud) sont deux outils précieux pour surveiller l’intégrité et l’activité de votre site Tableau Cloud. Un outil ne remplace pas l’autre.

Pour déterminer l’outil à utiliser, prenez en considération les points suivants  :

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Admin Insights</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Vues administratives</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Trafic, adoption et portée du site</li><li>Rôles utilisateur et activité de connexion</li><li>Activité liée à la publication</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><ul><li>Activité générale du site, performances du site et utilisation de l’espace disque</li><li>Performances des extraits</li><li>Trafic Tableau Bridge et activité liée aux extraits</li><li>Résolution des problèmes</li></ul></td></tr></tbody></table>

## Ce qui est inclus avec le projet Admin Insights

Le projet Admin Insights comporte les éléments suivants  :

- **Sources de données Admin Insights** : Événements TS, Utilisateurs TS, Groupes, Contenu du site, Temps de chargement des visualisations, Performances des travaux, Permissions, Abonnements et Jetons. Vous pouvez utiliser ces sources de données à partir desquelles créer de nouvelles sources de données si vous avez besoin d’enrichir les sources de données avec des calculs personnalisés ou d’autres données de votre entreprise. Pour plus d’informations sur les sources de données, consultez [Utiliser Admin Insights pour créer des vues personnalisées](https://help.tableau.com/current/online/fr-ca/adminview_insights.htm#datasources).
- **Starter Admin Insights :** classeur prédéfini contenant des tableaux de bord basés sur les sources de données Admin Insights. Ces tableaux de bord sont destinés à servir de modèles à partir desquels créer d’autres tableaux de bord et vues plus approfondis et capables de répondre à des questions spécifiques au déploiement de votre site ou à votre entreprise. pour plus d’informations sur les tableaux de bord, consultez [Explorer le classeur prédéfini](https://help.tableau.com/current/online/fr-ca/adminview_insights.htm#dashboards).
- **Compte système Tableau :** les sources de données du projet Admin Insights sont mises à jour par le compte système Tableau. Bien que les événements menés par ce compte ne soient pas visibles dans les sources de données, le compte système Tableau est répertorié comme propriétaire du contenu Admin Insights par défaut. Ce compte sert à fournir des données Admin Insights à votre projet Admin Insights.

**Remarque :** Le projet Admin Insights ne doit pas être déplacé de son emplacement par défaut dans la page Explorer. Le déplacement du projet arrêtera les mises à jour des sources de données depuis Tableau. Si vous avez déplacé le projet, sauvegardez les modifications ou le contenu que vous avez publié, puis supprimez le projet Admin Insights pour rétablir les fonctionnalités. Un nouveau projet Admin Insights sera créé le lendemain.

### À propos de l’actualisation des données

Les sources de données Admin Insights contiennent jusqu’à 90 jours de données sur votre site par défaut ou 365 jours avec Advanced Management. Pour plus d’informations, consultez [À propos de Tableau Advanced Management sur Tableau Cloud](https://help.tableau.com/current/online/fr-ca/itm_intro.htm). Les sources de données peuvent être mises à jour tous les jours ou toutes les semaines. Pour spécifier la fréquence de mise à jour des sources de données Admin Insights, accédez à Paramètres et, dans l’onglet Général , faites défiler jusqu’à Fréquence de mise à jour d’Admin Insights.

Étant donné que le Starter Admin Insights est basé sur ces sources de données, les tableaux de bord du classeur affichent toujours des informations à jour. Tableau met régulièrement à jour le classeur lui-même. Pour plus d’informations, reportez-vous à la section [Obtenir des mises à jour du Starter Admin Insights](#updates) plus loin dans cette rubrique.

## Partager l’accès à Admin Insights

Au départ, seuls les administrateurs de site peuvent voir le contenu d’Admin Insights. Envisagez d’étendre l’accès à d’autres utilisateurs du site au sein de votre entreprise pour leur permettre de créer, de choisir et d’obtenir des renseignements spécifiques à leurs besoins et à leurs flux de travail et, au bout du compte, les aider à gérer leur contenu plus efficacement. Pour plus d’informations sur l’extension des autorisations de projets à des administrateurs qui ne sont pas des administrateurs de site, consultez [Autorisations](https://help.tableau.com/current/online/fr-ca/permissions.htm#projectpermissions).

## Déplacer ou renommer le Starter Admin Insights

Tableau vous recommande vivement de déplacer le classeur prédéfini, le Starter Admin Insights, vers un autre projet ou simplement de le renommer. Vos modifications seront ainsi préservées et ne seront pas écrasées par les mises à jour périodiques que Tableau apporte au classeur prédéfini.

Pour plus d’informations, consultez [Obtenir des mises à jour du Starter Admin Insights](#updates) ci-dessous.

### Obtenir des mises à jour du Starter Admin Insights

Tableau effectue périodiquement des mises à jour du Starter Admin Insights. Les mises à jour sont automatiquement appliquées au classeur du Starter Admin Insights dans le projet Admin Insights. Les mises à jour sont résumées dans le classeur Notes de version qui est également disponible dans le projet Admin Insights. Les mises à jour peuvent inclure de nouveaux champs ou des descriptions de champs, de nouvelles vues, des mises à jour de vues existantes, et plus encore.

Pour être sûr d’obtenir les dernières mises à jour du Starter Admin Insights et vous assurer qu’aucune des modifications que vous apportez au classeur n’est écrasée, suivez les étapes décrites ci-dessous.

**Étape 1 : Préparer les mises à jour**

Afin de préserver les modifications que vous apportez à votre classeur et d’éviter qu’elles ne soient écrasées par Tableau, Tableau vous recommande d’effectuer l’une des tâches suivantes :

- Déplacer le classeur dans un autre projet
- Renommer le classeur

Pour conserver vos modifications et les dernières améliorations du classeur Tableau, vous devrez répéter l’une des tâches ci-dessus après chaque mise à jour effectuée par Tableau.

**Étape 2 : Vérifier les mises à jour**

Dans le cadre de son processus de mise à jour, Tableau recrée et ajoute ensuite le Starter Admin Insights à votre projet Admin Insights.

Si vous avez déplacé ou renommé le classeur, un _nouveau_ « Starter Admin Insights » est ajouté à votre projet Admin Insights. Vous pouvez vérifier le nouveau classeur par sa date de modification ou par sa date de publication dans l’historique des révisions.

**Étape 3 : Utiliser l’historique des révisions pour annuler les modifications (facultatif)**

Si vous n’avez pas pu déplacer ou renommer le classeur avant que Tableau ne remplace le Starter Admin Insights ou si vous n’êtes pas intéressé par la mise à jour, vous pouvez utiliser l’historique des révisions pour annuler les modifications. Pour plus d’informations sur l’historique des révisions, consultez [Travailler avec les révisions de contenu](https://help.tableau.com/current/pro/desktop/fr-ca/qs_revision_history.htm) dans l’Aide utilisateur Tableau.

**Étape 4 : Effectuer manuellement vos modifications ou les déplacer vers le Starter Admin Insights le plus récent**

Afin que vos modifications soient reflétées dans le même classeur que les modifications apportées par Tableau, vous devrez suivre la procédure ci-dessous.

1. Dans la dernière version du Starter Admin Insights, vous pouvez effectuer l’une des opérations suivantes ou les deux :
    
    - Apportez manuellement les modifications que vous avez effectuées dans votre version du classeur à la dernière version du classeur.
    - Exportez la feuille de votre version du classeur et sauvegardez-la dans la dernière version du classeur. pour plus d’informations sur l’exportation de feuilles, reportez-vous à la section [Exportation et importation de feuilles entre les classeurs](https://help.tableau.com/current/pro/desktop/fr-ca/copy_b_wkbks.htm#export-and-import-sheets-between-workbooks) dans l’Aide utilisateur Tableau.
2. Déplacez ou renommez à nouveau le dernier classeur pour que les nouvelles mises à jour apportées par Tableau au Starter Admin Insights n’écrasent pas vos modifications.

## Conseils pour la gestion d’Admin Insights

Le projet Admin Insights fonctionne comme tout projet de votre site, mais Tableau vous recommande de tenir compte des points suivants lorsque vous gérez le projet  :

- **Déplacez le Starter Admin Insights vers un autre emplacement.** Si vous avez l’intention d’effectuer des mises à jour du Starter Admin Insights, Tableau vous recommande soit 1) de déplacer le classeur vers un autre projet, soit 2) de renommer le classeur. En effectuant l’une de ces tâches, vous vous assurez que vos modifications sont préservées et ne sont pas écrasées par les mises à jour périodiques que Tableau effectue automatiquement dans le classeur. Pour plus d’informations, consultez [Obtenir des mises à jour du Starter Admin Insights](#updates).
- **Procédez avec précaution lorsque vous déplacez des sources de données.** Si vous déplacez les sources de données Admin Insights hors du projet Admin Insights, Tableau ne sera pas en mesure de les actualiser. Les sources de données sont également mises à jour périodiquement par Tableau. Pour vous assurer que les sources de données sont actualisées et que vos modifications sont conservées, conservez les sources de données Événements TS, Utilisateurs TS, Groupes, Contenu du site, Temps de chargement des visualisations, Performances des travaux, Permissions, Abonnements et Jetons dans le projet Admin Insights.
- **Désignez d’autres utilisateurs, y compris des utilisateurs qui ne sont pas administrateurs de site, pour l’accès au contenu du projet et sa création.** Par exemple, autorisez un utilisateur à créer de nouvelles vues basées sur les sources de données Événements TS, Utilisateurs TS, Groupes, Contenu du site, Temps de chargement des visualisations, Performances des travaux, Permissions, Abonnements et Jetons. pour plus d’informations sur la modification des autorisations de projet, consultez [Définir les autorisations](https://help.tableau.com/current/online/fr-ca/permissions.htm#setpermissions).