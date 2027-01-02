---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a9696c6e02b96284d2b7379639e5757e8f81bd0c49fcc2e5ad2a37dff8758e5
title: "Étape 1 : Se connecter à un exemple de source de données"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/guides/get-started-tutorial/get-started-tutorial-connect.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2f98a2430c45eead7b031c4b385f03028c0221bfc5a5080a40436b81a721861
description: "Tutorial step 1: connect to a sample data source in Tableau Desktop."
---
[Passer au contenu principal](#main-content)

# Étape 1 : Vous connecter à vos données

Votre responsable vous a chargé d’analyser les ventes générales et la rentabilité de l’entreprise et d’identifier les principaux domaines à améliorer. Vous vous retrouvez avec une masse de données sans trop savoir par où commencer . Vous décidez de télécharger Tableau Desktop Free Edition.

Pour des ressources et vidéos connexes, consultez [Connexion aux données avec Tableau Desktop](https://www.tableau.com/fr-ca/learn/tutorials/on-demand/connecting-data-tableau-desktop?playlist=509089).

## Ouvrir Tableau Desktop et commencer

La première chose que vous voyez après avoir ouvert Tableau Desktop est la [Page d’accueil](https://help.tableau.com/current/pro/desktop/fr-ca/environment_startpage.htm). C’est ici que vous pouvez sélectionner le connecteur dont Tableau a besoin pour accéder à vos données.

![Page de démarrage de Tableau](/tableau/current/fr-ca/guides/get-started-tutorial/fr-ca/Img/gs_Connect1.png)

La page d’accueil vous propose plusieurs options :

**1.** **Icône de Tableau**. Cliquez sur ![Icône du logo Tableau](/tableau/current/fr-ca/guides/get-started-tutorial/fr-ca/Img/gs_Connect2.png) en haut à gauche de la page pour basculer entre la page de démarrage et l’espace de travail de création.

**2.** **Volet Connexion**.

- Connectez-vous aux données d’un fichier, par exemple, des fichiers Microsoft Excel, PDF, des fichiers de données spatiales, et autres.
- Connectez-vous aux données d’une plateforme hébergée sur un serveur comme Google Drive, Amazon Redshift, Oracle, ou à une source de données publiée dans Tableau Cloud ou Tableau Server.
- Connectez-vous à une source de données à laquelle vous vous êtes précédemment connecté.

Tableau prend en charge la connexion à des données très diverses, qui sont hébergées dans différents emplacements. Le volet Connexion répertorie les emplacements les plus courants auxquels vous pouvez souhaiter vous connecter, sinon cliquez sur le lien Plus pour afficher plus d’options. Pour en savoir plus sur la connexion aux sources de données, consultez la [bibliothèque d’apprentissage](https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-next.htm) de ce tutoriel.

**3.** Démarrage rapide **Accélérateurs** : modèles prédéfinis que vous pouvez connecter à vos propres données.

**4.** Démarrage rapide **Exemples de classeurs** : exemples de classeurs fournis avec Tableau Desktop.

**5.** **Ouverts** : classeurs récemment ouverts.

**6.** **Découvrir** : ressources supplémentaires.

Dans le volet Connexion, sous Sources de données enregistrées, cliquez sur **Exemple - Hypermarché** pour vous connecter à l’ensemble de données exemple. « Hypermarché » contient des informations sur les produits, les clients et les ventes, que vous pouvez utiliser pour identifier les principaux domaines à améliorer au sein de cette entreprise imaginaire.

Si vous avez besoin de télécharger l’ensemble de données Hypermarché, vous le trouverez sur la page [Exemples de données Tableau Public](https://public.tableau.com/app/learn/sample-data). Vous devrez ensuite uitliser le connecteur Microsoft Excel.

![Exemple - Hypermarché répertorié sous « Sources de données enregistrées »](/tableau/current/fr-ca/guides/get-started-tutorial/fr-ca/Img/gs_Connect_Superstore.png)

Lorsque vous sélectionnez **Exemple - Hypermarché**, votre écran se présente comme ceci :

![Une feuille de calcul vierge](/tableau/current/fr-ca/guides/get-started-tutorial/fr-ca/Img/gs_Connect4.png)

En savoir plus : Que fait Tableau avec vos données?

Une fois que vous vous êtes connecté à vos données, Tableau procède ainsi :

- Il ouvre une nouvelle feuille de calcul. C’est une page blanche où vous créez votre première vue.
- Il affiche la source de données à laquelle vous êtes connecté. Si vous utilisez plusieurs sources de données, vous pouvez en voir la liste complète ici.
- Il ajoute des colonnes à partir de votre source de données dans le volet **Données** sur le côté gauche. Les colonnes sont ajoutées en tant que champs.
- Il affecte automatiquement des types de données (tels que date, nombre, chaîne, etc.) et des rôles (dimension ou mesure) à vos données. (Nous reviendrons sur ces termes plus tard.)

Si vous voulez voir plus de détails sur vos données, vous pouvez sélectionner le volet **Source de données** dans l’angle inférieur gauche. C’est là que vous pouvez afficher les 1000 premières lignes de vos données, et certains analystes s’en donnent à cœur joie : ils peuvent trier ou masquer des champs, diviser des champs en plusieurs colonnes et renommer des en-têtes de colonnes, le tout sans modifier les données d’origine. Ce qui se passe dans Tableau reste dans Tableau. Vos données sont à l’abri.

Si vous avez accédé au volet **Source de données** pour consulter les détails, cliquez simplement sur **Feuille 1** pour revenir à votre point de départ.

Pour plus d’informations sur la page Source de données, consultez la [Bibliothèque d’apprentissage](https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-next.htm) .

En savoir plus : Préparer vos propres données

Lorsque vous vous connectez à vos propres données, vous devrez peut-être préparer vos données avant de vous y connecter dans Tableau. En effet, Tableau émet des hypothèses à propos de vos données et les affiche correctement afin que vous puissiez les exploiter.

Pour plus d’informations sur la préparation de vos données, consultez la [Bibliothèque d’apprentissage](https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-next.htm).

Passez à l’étape [Étape 2 : Glisser-déplacer des données pour un premier aperçu](https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-drag.htm)