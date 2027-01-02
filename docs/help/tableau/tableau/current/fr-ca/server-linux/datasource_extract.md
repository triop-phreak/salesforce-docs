---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0183a39f780d75d33ebdd3c5f383930661171020857228dc54cee6c71ccde6af
title: Créer des extraits sur le Web
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/datasource_extract.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/datasource_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b83ac0ce65b498997e2221c550a0fbf03759b8a65db3db37337128018d14367d
description: Create data source extracts on the web to improve performance and enable more analytical functions.
---
[Passer au contenu principal](#main-content)

# Créer des extraits sur le Web

Vous pouvez extraire vos sources de données sur le Web (sans utiliser Tableau Desktop) pour améliorer les performances de la source de données et prendre en charge des fonctions analytiques supplémentaires. Lorsque vous extrayez votre source de données, Tableau copie les données de votre magasin de données distant sur Tableau Server ou Tableau Cloud. Pour en savoir plus sur les avantages de l’extraction de vos données, consultez [Extraire vos données](https://help.tableau.com/current/pro/desktop/fr-ca/extracting_data.htm). Sur le Web, vous pouvez créer des extraits pendant que vous êtes dans la création Web ou dans le serveur de contenu.

## Créer des extraits dans la création Web

Vous pouvez créer des extraits directement dans la création Web, avec des paramètres d’extraction par défaut.

### Extraire une source de données intégrée dans la création Web

![Page Source de données montrant le type de connexion d’extrait](/tableau/current/fr-ca/server-linux/fr-ca/Img/datasource_extract1w_border.png)

Suivez les étapes ci-dessous pour créer un extrait dans la création Web.

> [!TIP]
> 
> **Conseil** : Il est recommandé de finaliser votre modèle de données avant de créer l’extrait. La création d’extrait peut prendre beaucoup de temps et toute modification de votre modèle de données, par exemple l’ajout de nouvelles tables logiques, invalidera l’extrait.

1. Sélectionnez l’onglet Source de données dans le coin inférieur gauche du volet de création Web. Pour les nouveaux classeurs, vous commencerez dans l’onglet Source de données.
2. Dans le coin supérieur droit, modifiez le type de connexion de En direct en Extrait.
3. Sélectionnez Créer un extrait. La boîte de dialogue Création d’un extrait s’affiche.

La création d’extrait peut prendre beaucoup de temps et vous pouvez fermer votre session de création pendant ce processus. Pour faire en sorte que votre création d’extrait ne soit pas perdue, dans la boîte de dialogue, sélectionnez M’avertir une fois l’opération terminée afin de spécifier un emplacement d’enregistrement pour le classeur extrait. Si votre extrait réussit, votre classeur sera enregistré à l’emplacement spécifié et vous serez informé que vous pouvez continuer votre session de création Web.

Si votre création d’extrait échoue, vous serez informé que l’extrait n’a pas pu être créé et vous pourrez restaurer vos modifications non enregistrées en rouvrant le classeur original dans la création Web.

### Définir vos paramètres d’extrait

Configurez une ou plusieurs des options suivantes pour indiquer à Tableau comment stocker, définir les filtres et limiter la quantité de données dans votre extrait.

![Volet Données d’extrait montrant la sélection pour les tables logiques ou physiques](/tableau/current/fr-ca/server-linux/fr-ca/Img/incremental_refresh_extract_data.png)

**Déterminer le mode de stockage des données d’extrait**

Vous pouvez demander à Tableau de stocker les données dans votre extrait en utilisant l’une de ces deux structures (schémas)  : tables logiques (schéma dénormalisé) ou tables physiques (schéma normalisé). Pour plus d’informations sur les tables logiques et tables physiques, consultez [Modèle de données Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_datamodel.htm). L’option choisie dépend de vos besoins.

Tables logiques

Les tables logiques stockent les données dans une table d’extrait pour chaque table logique de la source de données. Les tables physiques qui définissent une table logique sont fusionnées et stockées avec cette table logique. Par exemple, si une source de données était constituée d’une seule table logique, les données seraient stockées dans une seule table.

Si une source de données était composée de trois tables logiques (chacune contenant plusieurs tables physiques), les données d’extrait seraient stockées dans trois tables, une pour chaque table logique.

Sélectionnez Tables logiques pour limiter la quantité de données dans votre extrait avec des propriétés d’extrait supplémentaires comme les filtres d’extrait, l’agrégation, la fonctionnalité N supérieurs ou d’autres fonctionnalités qui nécessitent des données dénormalisées. À utiliser également lorsque vos données utilisent des fonctions directes (RAWSQL). Il s’agit de la structure par défaut que Tableau utilise pour stocker les données d’extrait.

Si vous utilisez cette option lorsque votre extrait contient des jointures, les jointures sont appliquées lors de la création de l’extrait.  

Tables physiques

Les tables physiques stockent les données dans une table d’extrait pour chaque table physique de la source de données.

Sélectionnez Tables physiques si votre extrait comporte des tables combinées avec une ou plusieurs jointures d’égalité et remplit les conditions d’utilisation de l’option Tables physiques répertoriées ci-dessous . Si vous utilisez cette option, les jointures sont effectuées au moment de la requête.

Cette option peut potentiellement améliorer les performances et réduire la taille du fichier d’extrait. Pour plus d’informations sur la manière dont Tableau vous recommande d’utiliser l’option Tables physiques, consultez [Conseils d’utilisation de l’option Tables physiques](https://help.tableau.com/current/pro/desktop/fr-ca/extracting_data.htm#noramlized_tips) dans l’aide de Tableau Desktop.

Dans certains cas, vous pouvez également utiliser cette option comme solution pour la sécurité au niveau des lignes. Pour plus d’informations sur la sécurité au niveau des lignes à l’aide de Tableau, consultez [Restreindre l’accès au niveau des lignes de données](https://help.tableau.com/current/pro/desktop/fr-ca/publish_userfilters.htm) dans l’aide de Tableau Desktop.  

### Conditions d’utilisation de l’option Tables physiques

Pour stocker votre extrait à l’aide de l’option Tables physiques, les données de votre extrait doivent remplir toutes les conditions énumérées ci-dessous.

- Toutes les jointures entre les tables physiques sont des jointures d’égalité (=).
- Les types de données des colonnes utilisées pour les relations ou les jointures sont identiques.
- Aucune fonction directe (RAWSQL) n’est utilisée.
- Aucune actualisation incrémentielle n’est configurée.
- Aucun filtre d’extrait n’est configuré.
- Aucune option N premiers ou Échantillonnage n’est configurée.
- Lorsque l’extrait est stocké en tant que tables physiques, vous ne pouvez pas lui ajouter des données.
- Pour les tables logiques, vous ne pouvez pas ajouter des données à des extraits qui contiennent plus d’une table logique.

**Remarque :** les options Tables logiques et Tables physiques affectent uniquement la manière dont les données de votre extrait sont stockées. Les options n’affectent pas la manière dont les tables de votre extrait s’affichent dans la page Source de données.

**Déterminer la quantité de données à extraire** 

Sélectionnez Ajouter pour définir un ou plusieurs filtres afin de limiter la quantité de données extraites en fonction des champs et de leurs valeurs.

**Agréger les données dans l’extrait** 

Sélectionnez Agréger les données pour les dimensions visibles pour agréger les mesures à l’aide de leur agrégation par défaut. L’agrégation des données permet de consolider les lignes, de minimiser la taille du fichier d’extrait et d’augmenter les performances.

Lorsque vous choisissez d’agréger les données, vous pouvez également choisir de Regrouper les dates à un niveau de date spécifique, tel que Année, Mois, etc. Les exemples ci-dessous expliquent comment les données seront extraites pour chaque option d’agrégation choisie.

<table class="TableStyle-Basic-Border" style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-family: Merriweather;"><span class="uicontrol">Données d’origine</span></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-family: Merriweather;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/aggregate1.png" style="text-align: center;" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-family: Merriweather;">Chaque enregistrement apparaît sur une ligne distincte. Vos données contiennent sept lignes.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-family: Merriweather;"><span class="uicontrol">Agréger les données pour les dimensions visibles</span><p><i>(pas de regroupement)</i></p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-family: Merriweather;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/aggregate2.png" style="text-align: center;" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-family: Merriweather;">Les enregistrements avec la même date et la même région ont été agrégés dans une seule ligne. Votre extrait contient cinq lignes.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-family: Merriweather;"><span class="uicontrol">Agréger les données pour les dimensions visibles<br></span><i>(regrouper les dates dans Mois)</i></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-family: Merriweather;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/aggregate3.png" style="text-align: center;" alt=""></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="font-family: Merriweather;">Les dates ont été regroupées au niveau Mois et les enregistrements au sein de la même région ont été agrégés dans une seule ligne. Votre extrait contient trois lignes.</td></tr></tbody></table>

Choisir les lignes à extraire

Sélectionnez le nombre de lignes que vous souhaitez extraire.

Vous pouvez extraire Toutes les lignes ou les N premières lignes. Tableau applique d’abord les filtres et les agrégations, puis extrait le nombre de lignes des résultats filtrés et agrégés. Les options du nombre de lignes dépendent du type de source de données à partir duquel vous obtenez l’extrait.

**Remarques :**

- Toutes les sources de données ne prennent pas en charge l’échantillonnage. Il se peut donc que l’option Échantillonnage ne s’affiche pas dans la boîte de dialogue Extraire les données.
- Tous les champs que vous masquez en premier dans la page Source de données ou dans l’onglet de feuille seront exclus de l’extrait.

Configurer les paramètres d’actualisation incrémentielle

La plupart des sources de données prennent en charge l’actualisation incrémentielle. Plutôt que d’actualiser la totalité de l’extrait, vous pouvez configurer l’actualisation de manière à ajouter uniquement les lignes nouvelles depuis la dernière extraction des données.

Par exemple, votre source de données peut être mise à jour tous les jours avec les nouvelles transactions de ventes. Plutôt que de recréer tous les jours la totalité de l’extrait, vous pouvez simplement ajouter les nouvelles transactions de chaque jour. Pour que l’option d’actualisation incrémentielle soit disponible lorsque vous programmez une actualisation, vous devez d’abord en définir les paramètres.

Vous pouvez envisager d’effectuer périodiquement une actualisation complète pour être sûr de posséder les données les plus récentes.

**Remarque :** Si la structure des données source change (par exemple, suite à l’ajout d’une nouvelle colonne), vous devrez procéder à une actualisation complète de l’extrait avant de pouvoir recommencer à faire des actualisations incrémentielles.

### Configurer l’actualisation incrémentielle

Suivez la procédure ci-dessous pour configurer l’actualisation incrémentielle d’un extrait. Assurez-vous d’avoir sélectionné Toutes les lignes dans la section Nombre de lignes.

Les actualisations incrémentielles peuvent uniquement être définies lorsque vous effectuez l’extraction de toutes les lignes de la base de données. Vous ne pouvez pas effectuer une actualisation incrémentielle d’un échantillon d’extrait.

1. Développez la section Actualisation incrémentielle.
2. Cochez la case **Actualisation incrémentielle**.
3. Choisissez une table à actualiser.
4. Sélectionnez une colonne à utiliser pour identifier les nouvelles lignes.
5. (Facultatif) Entrez une durée et une unité de temps dans le champ Plage de dates minimum à actualiser pour extraire les nouvelles données ajoutées depuis la dernière actualisation, et remplacer également une sous-plage de données existantes dans l’extrait pour déterminer les modifications qui ont pu être apportées à la source de données. Vous avez la possibilité de définir la durée de plusieurs manières, de quelques secondes à quelques années, dans ce champ. Par exemple, vous pouvez saisir « 2 » et « mois » pour que l’actualisation de l’extrait récupère toutes les nouvelles lignes, et actualise les données des deux mois précédents.

**Remarque** : La configuration des actualisations d’extraits ainsi qu’une date minimum à actualiser peut sembler difficile à comprendre. Avant de l’utiliser, consultez [Configurer une actualisation d’extrait incrémentielle](https://help.tableau.com/current/pro/desktop/fr-ca/extracting_refresh.htm#configure-an-incremental-extract-refresh).

![](/tableau/current/fr-ca/server-linux/fr-ca/Img/subrange_incremental_refresh.png)

### Utiliser les paramètres avancés

Développez **Paramètres avancés** pour définir de quelle manière les nouvelles lignes sont récupérées.

**Remarque :** Si vous avez défini une plage de dates minimale pour l’actualisation, la fonctionnalité Paramètres avancés ne sera pas disponible.

Les paramètres avancés vous permettent soit de remplacer les dernières lignes ajoutées par des valeurs actualisées égales ou supérieures à la dernière valeur enregistrée, soit de conserver les dernières lignes ajoutées en actualisant uniquement l’extrait avec des valeurs supérieures à la dernière valeur enregistrée.

Dans la première approche, Tableau permet aux utilisateurs d’actualiser progressivement les extraits avec une colonne clé non unique telle que la date, la date et l’heure ou l’ID.

Cette méthode ajoute une nouvelle étape lors de l’exécution d’une actualisation incrémentielle. Tableau supprime d’abord les lignes de l’extrait qui sont égales à la valeur la plus élevée précédemment observée. Tableau interroge ensuite toutes les lignes dont la valeur est supérieure ou égale à la valeur la plus élevée précédente, ce qui récupère toutes les lignes supprimées et toutes les nouvelles.

À l’inverse, vous pouvez toujours choisir de ne pas remplacer les dernières lignes ajoutées et d’ajouter uniquement les lignes dont les valeurs sont supérieures à la dernière valeur enregistrée.

Pour terminer, sélectionnez **Créer un extrait**.

#### Considérations à prendre en compte lors de l’actualisation d’extraits

**Modifier un extrait :**

Si vous modifiez un extrait existant, la dernière actualisation s’affiche, de sorte que vous êtes sûr de mettre à jour l’extrait avec les données adéquates.

**Actualisation complète :**

Une actualisation complète remplace toutes les lignes par les données de la source de données d’origine chaque fois que vous actualisez l’extrait. Une actualisation complète peut prendre plus de temps et demander beaucoup à la base de données.

**Précision de la date/heure et extraits :**

Le moteur de données, qui est le mécanisme sous-jacent utilisé par Tableau pour créer des extraits, enregistre les valeurs temporelles avec une précision allant jusqu’à 3 décimales.

Si vous spécifiez une colonne date et heure ou horodatage pour Identifier les nouvelles lignes à l’aide de la colonne, et que votre base de données utilise une précision supérieure à Tableau, vous pouvez vous retrouver avec des lignes en double après une actualisation incrémentielle.

Par exemple, si la base de données comporte deux lignes, l’une avec une valeur date et heure de 2015-03-13 17:30:56.502352 et l’autre avec une valeur date et heure de 2015-03-13 17:30:56.502852, Tableau enregistre les deux colonnes en utilisant une valeur date et heure de 2015-03-13 17:30:56.502, créant de ce fait des lignes en double.

### Limites

- Vous ne pouvez pas créer d’extraits pour des sources de données intégrées faisant référence à des sources de données publiées. Pour contourner ce problème, créez l’extrait directement sur la source de données publiée. Pour plus d’informations, consultez Extraire une source de données publiée sur le serveur de contenu.
- Vous ne pouvez pas créer d’extraits pour des sources de données basées sur des fichiers. Les sources de données basées sur des fichiers présentent déjà des caractéristiques de performances spéciales et l’ajout de l’extraction n’aura aucun avantage en termes de performances.
- Cette fonctionnalité ne s’applique pas aux sources de données basées sur les ponts dans Tableau Cloud.
- Limitation SQL personnalisé : les requêtes SQL personnalisées ne sont pas prises en charge avec les paramètres avancés. Les utilisateurs qui s’appuient sur du SQL personnalisé devront ajuster leur approche s’ils souhaitent utiliser les paramètres avancés pour une actualisation incrémentielle.

## Créer des extraits dans le serveur de contenu

### Extraire une source de données publiée sur le serveur de contenu

![Volets Sources de données montrant l’option d’extrait dans le menu](/tableau/current/fr-ca/server-linux/fr-ca/Img/datasource_extract2_wborder.png)

Effectuez les étapes suivantes pour extraire une source de données publiée.

1. Connectez-vous en tant qu’administrateur ou en tant que propriétaire de la source de données.
2. Dans l’onglet Contenu, sélectionnez Explorer, puis cliquez sur Sources de données.
3. Sélectionnez une source de données en cliquant sur le nom de la source de données.
4. En haut de l’écran, sous le nom Source de données, sélectionnez le menu déroulant affichant **En direct**.
5. Modifiez le type de connexion de **En direct** en **Extrait**. Si la fonction de chiffrement d’extrait au repos est activée sur le site, sélectionnez **Chiffré** ou **Non chiffré**.
6. Si vous voyez un message d’erreur concernant les informations d’identification intégrées, intégrez vos informations d’identification dans la source de données. Pour ce faire, choisissez **Modifier la connexion**. Sélectionnez « Mot de passe intégré dans la connexion », puis cliquez sur **Enregistrer**.

### Extraire une source de données intégrée sur le serveur de contenu

![Option Extrait dans le menu Actions du volet Sources de données](/tableau/current/fr-ca/server-linux/fr-ca/Img/datasource_extract3w_border.png)

Suivez les étapes suivantes pour extraire une ou plusieurs sources de données intégrées dans un classeur publié.

1. Connectez-vous en tant qu’administrateur ou en tant que propriétaire de la source de données.
2. Accédez au classeur publié.
3. Accédez à l’onglet Sources de données.
4. Sélectionnez une ou plusieurs sources de données.
5. Sélectionnez le bouton **Action**.
6. Cliquez sur **Extrait**. Si la fonction de chiffrement d’extrait au repos est activée sur le site, sélectionnez **Chiffré** ou **Non chiffré**.

### Limites

- Vos informations d’identification de connexion doivent être intégrées dans la source de données.
- Vous ne pouvez pas créer d’extraits pour des sources de données intégrées faisant référence à des sources de données publiées. Pour contourner ce problème, [créez l’extrait directement sur la source de données publiée](#extract-published-data-source).
- Vous ne pouvez pas créer d’extraits pour des sources de données basées sur des fichiers. Les sources de données basées sur des fichiers présentent déjà des caractéristiques de performances spéciales et l’ajout de l’extraction n’aura aucun avantage en termes de performances.
- Depuis la version 2023.1, la modification d’une connexion en direct vers un extrait sur le serveur de contenu supprimera tous les filtres d’extrait précédemment créés sur Tableau Desktop ou dans la création Web.
- Cette fonctionnalité ne s’applique pas aux sources de données basées sur les ponts dans Tableau Cloud.

## Actualiser les données d’extraits

Une fois les données extraites, vous avez la possibilité de configurer une programmation d’actualisation des extraits afin de garder à jour les données. Pour plus d’informations, consultez [Actualiser des données de manière programmée](https://help.tableau.com/current/server-linux/fr-ca/schedule_add.htm).

## Surveiller et gérer les extraits

Les administrateurs de serveurs peuvent surveiller la création d’extraits dans la vue administrative **Tâches en arrière-plan pour les extraits**. Pour plus d’informations, consultez [Tâches en arrière-plan pour les extraits](https://help.tableau.com/current/server-linux/fr-ca/adminview_backgrnd.htm).

Les administrateurs de serveur peuvent gérer des extraits dans la page Travaux. Pour plus d’informations, consultez [Gérer les tâches du gestionnaire de processus en arrière-plan dans Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/server_backgrounder_job_management.htm).

Les travaux de création d’extraits, par exemple les travaux d’actualisation d’extraits, ont une limite de requêtes maximum avant d’expirer. Il s’agit d’empêcher les travaux de fonctionner sans cesse et d’utiliser une quantité illimitée de ressources serveur. Le délai d’expiration limite pour les requêtes d’extraits peut être configuré par les administrateurs du serveur à l’aide du paramètre de configuration de l’interface de ligne de . commande TSM `backgrounder.querylimit`Pour plus d’informations, consultez [Options tsm configuration set](https://help.tableau.com/current/server-linux/fr-ca/cli_configuration-set_tsm.htm).

Les administrateurs de serveur peuvent gérer la création Web. Pour plus d’informations, consultez [Définir l’accès à la création Web et aux fonctions d’un site](https://help.tableau.com/current/server-linux/fr-ca/web_author_enable.htm).