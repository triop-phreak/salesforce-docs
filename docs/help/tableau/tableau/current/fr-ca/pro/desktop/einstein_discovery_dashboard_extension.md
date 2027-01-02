---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4410de3525b228e1ebd18251374a5f66fabd90491dba1732cab4ee2f32b4426
title: Explorer les prédictions dans Tableau avec l’extension de tableau de bord Einstein Discovery
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/einstein_discovery_dashboard_extension.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/einstein_discovery_dashboard_extension.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ba203c7386db3aea02bb29448d5760af5148c29c5c50163caeab959a111516d
description: Surface real-time Einstein Discovery predictions in dashboards with the dashboard extension.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Explorer les prédictions dans Tableau avec l’extension de tableau de bord Einstein Discovery

Utilisez l’extension de tableau de bord Einstein Discovery pour révéler des prédictions en temps réel dans Tableau. L’extension de tableau de bord génère des prédictions interactives, à la demande, à l’aide d’un modèle prédictif Einstein Discovery appliqué aux données source de votre classeur Tableau.

![Exemple de tableau de bord avec des prédictions d’Einstein Discovery](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/EDpredictions_dashext_intro.gif)

Cliquez sur les repères dans le tableau de bord pour voir les prédictions dynamiques, les principaux facteurs et les moyens possibles d’améliorer les prédictions en fonction du modèle prédictif Einstein Discovery.  
  

Les auteurs de tableau de bord peuvent configurer l’extension du tableau de bord de manière à exécuter des prédictions sur des données agrégées dans une feuille de calcul, comme démontré dans l’image ci-dessus, ou utiliser des paramètres pour autoriser les utilisateurs du tableau de bord à explorer des scénarios de simulation basés sur un seul ensemble de valeurs d’entrée.

Pour plus d’informations sur l’ajout de l’extension de tableau de bord Einstein Discovery, consultez [Ajouter et configurer l’extension de tableau de bord Einstein Discovery](#Add) dans cette rubrique. Voir aussi [Conditions d’accès](https://help.tableau.com/current/pro/desktop/fr-ca/einstein_discovery_predictions.htm#Requirem).  
  

![Ajoutez et configurez l’extension de tableau de bord Einstein Discovery.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/EDpredictions_dashext_intro_parameters.gif)

Sélectionnez les entrées dans les paramètres pour voir comment ces valeurs peuvent affecter les prédictions

Pour plus d’informations sur Einstein Discovery, consultez [Introduction à Einstein Discovery](https://help.salesforce.com/s/articleView?id=sf.bi_edd_about.htm&type=5) et [Analytique avancée avec Einstein Discovery](https://help.salesforce.com/s/articleView?id=sf.bi_edd_about_analytics.htm&type=5) dans l’aide de Salesforce. Vous pouvez également élargir vos connaissances avec le parcours [Recueil de connaissances avec Einstein Discovery](https://trailhead.salesforce.com/fr/content/learn/trails/wave_analytics_einstein_discovery) dans [Trailhead](https://trailhead.salesforce.com/fr/home).

**Remarque :** Einstein Discovery dans Tableau est optimisé par [salesforce.com](https://www.salesforce.com/). Consultez les conditions applicables dans votre contrat avec [salesforce.com](https://www.salesforce.com/).

## Utiliser l’extension de tableau de bord Einstein Discovery

Pour explorer les prédictions dans un tableau de bord qui utilise l’extension de tableau de bord Einstein Discovery, sélectionnez divers repères ou valeurs de paramètres dans la vue. Les prédictions sont mises à jour en fonction des données de votre sélection.

Vous devrez peut-être vous connecter au compte Salesforce org qui a accès à la définition de prédiction utilisée par l’extension de tableau de bord.

Dans Tableau Desktop, vous devrez vous connecter à votre compte Salesforce chaque fois que vous utilisez l’extension de tableau de bord Einstein Discovery. Si Salesforce vous déconnecte automatiquement de votre session, vous devrez peut-être recharger l’extension de tableau de bord (cliquez sur la flèche déroulante de l’objet Extension, puis sélectionnez **Recharger**).

Dans Tableau Cloud et Tableau Server, vous ne devez vous connecter qu’une seule fois si vos informations d’identification sont enregistrées avec les paramètres de votre compte Tableau.

Pour obtenir des informations connexes, consultez [Utiliser des extensions de tableau de bord](https://help.tableau.com/current/online/fr-ca/dashboard_extensions.htm) dans l’aide de Tableau.

### Comment lire les prédictions d’Einstein Discovery

L’extension de tableau de bord comporte trois sections :

- **Prédiction :** le résultat prédit
- **Principaux prédicteurs :** les conditions qui affectent le résultat prédit
- **Suggestions d’amélioration :** les actions suggérées pour améliorer les résultats prédits

  
![Un graphique à barres qui affiche le nombre de commandes par niveau de service de transporteur, ainsi que les prédictions d’Einstein Discovery pour les données en surbrillance.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/EDpredictions_explained_lg.png)

  

<table class="table--plain"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><thead><tr><th>Section</th><th>Description</th><th>Exemple</th></tr></thead><tbody><tr><td><p><b>Prédiction</b></p><p>La prédiction reflète l’objectif du cas d’utilisation.</p></td><td><p>L’objectif est soit de maximiser, soit de minimiser le résultat. Par exemple, votre objectif peut être de réduire au minimum le temps d’expédition ou de maximiser le revenu de vente moyen par expédition.</p></td><td><p><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/EDpredictions_outcome.png" alt="Prédiction d’Einstein Discovery montrant une probabilité de livraison dans les délais de 74&nbsp;% pour 165&nbsp;lignes sélectionnées dans une visualisation."></p></td></tr><tr><td><p><b>Principaux prédicteurs</b></p><p>Conditions qui affectent le résultat prédit de la manière la plus significative, par ordre de grandeur décroissant.</p></td><td><p>Une <b>condition </b>est une valeur de données associée à un champ.</p><p>Un<b> prédicteur</b> se compose d’une ou deux conditions. Si deux conditions sont indiquées, elles sont liées par <i>et </i>pour représenter l’intersection de ces conditions.</p><p>Vert (flèche vers le haut) indique que le prédicteur améliore le résultat prédit.</p><p>Rouge (flèche vers le bas) indique que le prédicteur détériore le résultat prédit.</p></td><td><p><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/EDpredictions_tp.png" alt="Liste des meilleurs prédicteurs fournie par Einstein Discovery."></p></td></tr><tr><td><p><b>Suggestions d’amélioration</b></p><p>Mesures suggérées que l’utilisateur peut prendre pour améliorer le résultat prédit.</p></td><td><p>Les améliorations sont associées à des facteurs que les utilisateurs peuvent éventuellement contrôler, tels que la méthode d’expédition ou le niveau d’adhésion d’un abonné.</p></td><td><p><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/EDpredictions_actions.png" alt="Liste des actions suggérées sous la rubrique «&nbsp;Suggestions d’amélioration&nbsp;»."></p></td></tr></tbody></table>

  

## Ajouter et configurer l’extension de tableau de bord Einstein Discovery

Pour configurer et utiliser l’extension de tableau de bord Einstein Discovery dans Tableau, vous aurez besoin des éléments suivants :

- Un accès à Salesforce org et à Tableau Desktop, Tableau Server ou Tableau Cloud.
- Une définition de prédiction Einstein Discovery qui est déployée dans Salesforce.
- Des données source dans Tableau avec des champs qui correspondent aux champs de modèles requis par la définition de prédiction Einstein Discovery.
- Une feuille de calcul dans Tableau contenant les données source de la prédiction.
- Des feuilles de calcul supplémentaires pouvant être utilisées comme filtres dans le tableau de bord.
- L’extension de tableau de bord Einstein Discovery dans un tableau de bord.

Pour configurer et utiliser les prédictions d’Einstein Discovery dans Tableau, vous-même et toute personne appelée à afficher des prédictions dans un classeur Tableau aurez besoin de licences, accès et autorisations spécifiques dans Salesforce et Tableau. Pour plus d’informations, consultez [Conditions d’accès](https://help.tableau.com/current/pro/desktop/fr-ca/einstein_discovery_predictions.htm#Requirem).

### Préparer le modèle et le classeur

1. Élaborez et déployez la définition de prédiction Einstein Discovery que vous souhaitez utiliser. Vous pouvez également utiliser une définition de prédiction élaborée et déployée par une autre personne. Pour plus d’informations, consultez [Élaboration, déploiement et gestion de modèles](https://help.salesforce.com/articleView?id=sf.bi_edd_model.htm&type=5) dans l’aide de Salesforce.
2. Créez un classeur Tableau qui utilise une source de données avec des champs pouvant être mappés à tous les champs de modèles requis par la définition de prédiction Einstein Discovery.
3. Créez une feuille de calcul contenant les données source de l’extension de tableau de bord.  
      
    Ces données source doivent inclure tous les champs requis par la définition de prédiction Einstein Discovery pour prédire un résultat. En outre, les données source doivent correspondre à la granularité attendue par la définition de prédiction Einstein Discovery. Par exemple, si la définition de prédiction s’attend à des ventes par commande individuelle, vos données Tableau doivent inclure des champs au niveau de détail des commandes individuelles.  
      
    - **Les feuilles de calcul** prennent en charge les prédictions pour plusieurs lignes de données (prédictions en bloc). La feuille de calcul peut contenir les champs nécessaires dans les étagères Lignes ou Colonnes, ou dans les propriétés de la fiche Repères. La feuille de calcul ne sera pas visible dans le tableau de bord. Une vue simple suffira. Par exemple, vous pouvez créer un tableau de texte  
          
        ![Table présentant les données sources concernant la livraison du produit.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/EDpredictions_sourcedata_texttable.png)  
          
        ou un graphique à barres rudimentaire.  
          
        ![Un graphique vierge avec un axe horizontal intitulé « Quantité contractuelle annuelle »](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/EDpredictions_sourcedata_barchart.png)  
          
        La feuille de calcul utilisée comme données source pour le modèle ne peut pas dépasser 50 000 lignes de données. Les champs dans la vue ne peuvent pas être des noms de mesures ou des valeurs de mesures.
    - **Les paramètres** prennent en charge les prédictions à une seule ligne. Pour configurer la feuille de calcul, affichez les paramètres de la vue. Vous n’avez pas besoin d’ajouter des champs à la vue pour cette feuille de calcul. Par exemple :  
          
        ![Exemple montrant des paramètres configurés pour les données source dans une feuille de calcul.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/EDpredictions_paramters.png)
4. Créez une ou plusieurs feuilles de calcul avec des visualisations que vous pouvez configurer sur **Utiliser comme filtre** dans le tableau de bord.  
      
    La visualisation peut faire appel à un sous-ensemble des champs utilisés par le modèle. En cliquant sur les repères de ces vues dans le tableau de bord, vous actualiserez les prédictions de l’extension de tableau de bord.
5. Créez le tableau de bord. Dans la section **Objets**, cliquez sur **Flottant**. Depuis la section **Feuilles**, faites glisser la feuille de calcul des données source vers l’espace de travail. Redimensionnez et masquez cette feuille afin que les utilisateurs ne la voient pas dans le tableau de bord. Faites également glisser une ou plusieurs feuilles de calcul vers l’espace de travail pour servir de filtres dans le tableau de bord.  
      
    ![Exemple de tableau de bord créé avec plusieurs feuilles.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/EDpredictions_dashbrd_sheets.png)  
      
    Dans le menu d’objet Feuille, configurez au moins une feuille de calcul avec une visualisation sur **Utiliser comme filtre**.
    
    ![Un graphique à barres montre les performances ponctuelles des différents fournisseurs, avec l’option Utiliser comme filtre mise en surbrillance.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/EDpredictions_useasfilter.png)

### Configurer l’extension

1. Depuis la section **Objets**, sélectionnez **Flottant**, puis faites glisser l’objet **Extension** vers l’espace de travail du tableau de bord. Dans Tableau Exchange, sélectionnez **Einstein Discovery**.  
      
    Connectez-vous à votre compte Salesforce. Une fois que vous vous êtes connecté, une page Web s’ouvre et vous demande si vous souhaitez autoriser votre compte Salesforce à accéder à Tableau. Cliquez sur **Autoriser** pour continuer, puis fermez l’onglet résultant dans votre navigateur.  
      
    Dans Tableau Desktop, vous devrez vous connecter à votre compte Salesforce chaque fois que vous utilisez l’extension de tableau de bord Einstein Discovery. Si Salesforce vous déconnecte automatiquement de votre session, vous devrez peut-être recharger l’extension de tableau de bord (cliquez sur la flèche déroulante de l’objet Extension, puis sélectionnez **Recharger**). Le paramètre de délai d’expiration est configurable. Pour plus d’informations, consultez la rubrique [Modification des paramètres de session dans les profils](https://help.salesforce.com/articleView?id=sf.users_profiles_session.htm&type=5) de l’aide de Salesforce.  
      
    Dans Tableau Cloud et Tableau Server, vous ne devez vous connecter qu’une seule fois si vos informations d’identification sont enregistrées avec les paramètres de votre compte Tableau.
2. Configurez l’extension de tableau de bord.  
      
    Pour **Définition de prédiction**, cliquez sur _Recherche dans les prédictions,_ puis sélectionnez le nom d’un modèle de prédiction déployé dans Salesforce.  
      
    Sélectionnez **Feuille de calcul** ou **Paramètres** comme données source pour les prédictions. La feuille de calcul fournit des prédictions basées sur une repère sélectionné avec des valeurs agrégées. L’option Paramètres prend en charge l’analyse prédictive interactive hypothétique sur un seul ensemble de valeurs d’entrée.  
      
    Pour **Feuille de calcul**, cliquez sur **Sélectionner une option**, puis sélectionnez le nom de la feuille de calcul comportant les données source. Pour **Paramètres**, aucun autre paramètre n’est nécessaire.  
      
    ![Formulaire de sélection des définitions de prédiction et des sources de données.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/EDpredictions_settings1.png)  
      
    Cliquez sur **Poursuivre**.
3. Mappez les champs du modèle aux champs de la feuille de calcul. L’extension mappera automatiquement les champs en fonction des noms lorsque cela est possible.  
      
    Pour ajouter ou modifier des mappages, cliquez dans la case de recherche à côté d’un champ de prédiction et sélectionnez un nom dans la liste des champs ou paramètres de feuille de calcul disponibles.  
      
    ![Ajoutez ou modifiez des mappages en cliquant dans la zone de recherche à côté d’un champ de prédiction, et sélectionnez un nom dans la liste des champs ou des paramètres de feuille de calcul disponibles.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/EDpredictions_dashext_settings2.gif)  
      
    Vous devez mapper tous les champs pour passer à la série suivante de paramètres de configuration. Si l’un des champs correspondants n’est pas répertorié, [essayez ces étapes de dépannage](#Troubleshooting).  
      
    Cliquez sur **Suivant** pour continuer.
4. Sélectionnez les options de mode d’affichage des prédictions.  
      
    ![Un formulaire pour configurer les paramètres de prédiction.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/EDpredictions_settings3.png)  
      
    **Étiquette de prédiction :** cliquez sur le champ et saisissez une étiquette représentant le résultat que vous prévoyez, par exemple, la _Probabilité de livraison dans les délais_. Le nom du modèle déployé est affiché par défaut.  
      
    **Unité de score de prédiction :** entrez un symbole ou un texte qui indique l’unité du score de prédiction, par exemple %. Si l’unité doit être affichée avant le score, sélectionnez **L’unité précède le score**. Par exemple, un symbole de devise (tel que $) précéderait un montant de devise (paramètres régionaux anglais).  
      
    **Agrégation :** spécifiez comment vous souhaitez regrouper les enregistrements sélectionnés (**Moyenne**, **Médiane** ou **Somme**) dans la feuille de calcul des données sources. Tableau regroupe vos données sélectionnées en un seul ensemble de valeurs, qu’il soumet à la définition de prédiction Einstein Discovery en tant qu’entrée. La granularité doit correspondre à la granularité attendue pour le modèle.  
      
    **Principaux prédicteurs :** spécifiez s’il faut afficher ou non les principaux prédicteurs qui ont un impact sur la prédiction. Vous pouvez également spécifier le nombre de prédicteurs principaux affichés et s’il faut afficher les valeurs d’impact à côté de chaque prédicteur.  
      
    **Principales améliorations :** spécifiez s’il faut afficher des informations sur les moyens d’améliorer la probabilité du résultat prédit. Vous pouvez également spécifier le nombre d’améliorations affichées et s’il faut afficher les valeurs d’impact à côté de chaque amélioration. Pour **le pourcentage de seuil d’amélioration**, spécifiez un nombre de pourcentage (0-99) pour afficher des améliorations seulement si elles améliorent la prédiction de ce pourcentage.  
      
    **Afficher les avertissements de prédiction :** spécifiez s’il faut afficher des avertissements sur le modèle prédictif, tels que les valeurs manquantes dans les champs requis ou les valeurs hors limites.  
      
    Envisagez de tout montrer pour commencer, puis affinez le résultat final à partager avec le public de votre tableau de bord.
5. Cliquez sur **Terminé**. Tableau soumet immédiatement les données à la définition de prédiction Einstein Discovery cible, puis affiche le résultat.
6. Dans le tableau de bord, assurez-vous qu’au moins une feuille de calcul est configurée sur **Utiliser comme filtre**. Chaque feuille de calcul du tableau de bord qui est configurée sur **Utiliser comme filtre** permettra à l’extension de mettre à jour les prédictions en fonction de la sélection actuelle.

Testez votre tableau de bord en cliquant et en sélectionnant différents repères et zones dans le tableau de bord (ou en sélectionnant différentes valeurs de paramètres) pour voir quel résultat Einstein Discovery prédit pour ce sous-ensemble de données.

![Le tableau de bord affiche les prédictions dynamiques, les principaux facteurs et les moyens possibles d’améliorer les prédictions en fonction du modèle prédictif Einstein Discovery.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/EDpredictions_dashext_intro.gif)

Enregistrez le classeur dans Tableau Cloud ou Tableau Server. Vous pouvez également publier le tableau de bord depuis Tableau Desktop sur votre site Tableau Cloud ou Tableau Server pour le partager avec davantage de personnes. Les utilisateurs ayant le rôle Explorer ou Viewer accèderont au même Salesforce org, et une licence Einstein Discovery dans Tableau, une licence Tableau CRM Plus ou une licence Einstein Predictions pourront utiliser l’extension.

## Résoudre les problèmes de mappage de champs

Si un champ que vous comptez utiliser n’est pas dans la liste des champs disponibles, vous devrez peut-être vérifier le type de données pour le champ dans Tableau.

Einstein Discovery et Tableau ne reconnaissent pas toujours les dimensions, les mesures et les types de données de la même manière. Vous devrez donc peut-être modifier le type de données et le rôle (dimension ou mesure) dans le volet Données de la feuille de calcul pour qu’ils correspondent à la manière dont Einstein Discovery interprète le champ.

1. Fermez la fenêtre **Extension : Einstein Discovery**.
2. Accédez à la feuille de calcul des données source. Dans le volet Données, modifiez le type de données et le rôle d’un champ problématique dans Tableau pour qu’ils correspondent au type de données de champ et au rôle Einstein Discovery dans les paramètres de mappage. Après avoir modifié le type de données ou le rôle des données, vous devrez remplacer les champs incorrects dans la vue par les champs mis à jour à partir du volet Données.
3. Dans le tableau de bord, cliquez sur le menu déroulant de l’extension, puis sélectionnez **Configurer**. Passez aux paramètres de mappage de champs et sélectionnez les champs de la liste.
4. Si vous ne voyez toujours pas les champs que vous attendez dans la liste, revenez à la feuille de calcul des données source. Supprimez les champs manquants pour le mappage à partir de la fiche Repères ou bien des étagères Lignes ou Colonnes.  
      
    Faites ensuite glisser les champs manquants depuis le volet Données vers Infobulle dans la fiche Repères.
5. Répétez l’étape 3 pour sélectionner les champs à mapper.