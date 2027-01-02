---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78c10ab8de7d9d6efa9a19ce20a360e9fa423bc2e4b23f6ac62928c080ce723c
title: "Étape 8 : Partager vos résultats avec d’autres"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/guides/get-started-tutorial/get-started-tutorial-share.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c20df50e92ae3f3dcdb20d0bbcde93aa01a442f219615144448463a7a368e32
description: "Tutorial step 8: share your findings using Tableau Public, Cloud, or Server."
---
[Passer au contenu principal](#main-content)

# Étape 8 : Partager vos conclusions

Vous avez travaillé dur (excellent travail!) pour vous rendre compte que Burlington, Caroline du Nord, a besoin d’attention. Partageons cette information avec vos coéquipiers.

**Avant de continuer**, sélectionnez une option ci-dessous :

- Si vous-même ou votre société n’utilisez pas Tableau Cloud ni Tableau Server, ou si vous souhaitez découvrir une option de partage gratuite, passez à la section [Utiliser Tableau Public](#Use_Tableau_Public).
    
    **Remarque :** Si vous utilisez Tableau Desktop Free Edition et que votre entreprise n’autorise pas la publication de contenu sur Tableau Public, vous devez activer Tableau Desktop avec une licence payante pour pouvoir partager ou publier votre travail.
- Si vous-même ou votre société utilisez Tableau Cloud ou Tableau Server, et que vous connaissez bien les autorisations qui vous sont attribuées, passez à la section [Utiliser Tableau Cloud ou Tableau Server](#Use_Tableau_Server).

## Utiliser Tableau Public

Votre reportage a été un succès. Vous allez la publier sur Tableau Public afin que votre équipe puisse la visualiser en ligne.

**Remarque :** lorsque vous publiez sur Tableau Public, comme son nom le suggère, ces vues sont accessibles publiquement. Cela signifie que vous partagez vos vues ainsi que vos données sous-jacentes avec toute personne ayant accès à Internet. Lorsque vous souhaitez partager des informations confidentielles, envisagez [Tableau Server](http://www.tableau.com/fr-ca/products/server) ou [Tableau Cloud](http://www.tableau.com/fr-ca/products/cloud-bi).

1. Sélectionnez **Serveur** > **Tableau Public** > **Enregistrer dans Tableau Public**.
2. Entrez vos identifiants Tableau Public dans la boîte de dialogue.
    
    ![Écran de connexion de Tableau Public](/tableau/current/fr-ca/guides/get-started-tutorial/fr-ca/Img/gs_Share7.png)
    
    Si vous n’avez pas de profil Tableau Public, cliquez sur **Créer un compte gratuitement** et suivez les invites.
3. Si vous voyez cette boîte de dialogue, ouvrez la page Source de données. Dans le coin supérieur droit, modifiez le type de **Connection** de **En direct** en **Extrait**.
    
    ![Boîte de dialogue Extraction de données requise qui affiche « Une erreur s’est produite lors de la tentative d’enregistrement du classeur »](/tableau/current/fr-ca/guides/get-started-tutorial/fr-ca/Img/gs_Share10.png)
    
    En savoir plus : Pourquoi avez-vous dû créer un extrait? Et d’ailleurs, qu’est-ce qu’un extrait?
    
    Tableau Public ne prend pas en charge les connexions aux données en direct, d’où la nécessité de créer un extrait de données avant la publication.
    
    Les extraits de données sont des sous-ensembles enregistrés d’une source de données. Vous pouvez les utiliser pour partager un instantané des données d’un classeur, améliorer les performances ou tirer parti des fonctionnalités de Tableau qui ne sont pas disponibles dans les données sous-jacentes.
    
    **En savoir plus sur l’utilisation des extraits** dans la bibliothèque d’apprentissage (menu supérieur).
4. Pour la seconde (et dernière) fois, sélectionnez **Serveur** > **Tableau Public** > **Enregistrer dans Tableau Public**.
5. Lorsque votre navigateur s’ouvre, vérifiez votre histoire intégrée. Elle se présentera ainsi :
    
    ![Visualisation des éléments sous-performants dans le Sud qui est téléversée sur Tableau Public](/tableau/current/fr-ca/guides/get-started-tutorial/fr-ca/Img/gs_Share8.png)
6. Cliquez sur **Modifier les détails** pour mettre à jour le titre de votre visualisation, ajouter une description, et autre.
7. Cliquez sur **Enregistrer**.
    
    Votre histoire est maintenant disponible sur le Web.
8. Pour la partager avec vos collègues, cliquez sur **Partager** au bas de la visualisation.  
    ![Boîte de dialogue Partager dans Tableau Public](/tableau/current/fr-ca/guides/get-started-tutorial/fr-ca/Img/gs_Share9.png)
9. Comment souhaitez-vous partager votre reportage?
    1. Intégré sur votre site Web : Copiez le code HTML dans le champ **Code intégré** et collez-le dans votre blogue ou page Web.
    2. Envoyer un lien : Copiez le **Lien** et envoyez-le à vos collègues.
    3. Envoyez un courriel à l’aide de votre client de messagerie par défaut en cliquant sur l’icône de courriel.
    4. Partagez-la sur Twitter ou Facebook : cliquez sur l’icône appropriée.

Une fois ces étapes terminées, [cliquez ici](#Congrats,_you_did_it!) pour passer à la section finale du tutoriel.

## Utiliser Tableau Cloud ou Tableau Server

Votre reportage a été un succès. Vous allez la publier sur Tableau Server afin que votre équipe puisse la visualiser en ligne.

### Publier sur Tableau Cloud ou Tableau Server

1. Sélectionnez **Serveur** > **Publier le classeur** ou cliquez sur Partager ![Icône Partager](/tableau/current/fr-ca/guides/get-started-tutorial/fr-ca/Img/Share_Icon.png) dans la barre d’outils.
2. Cliquez sur **Tableau Cloud** sous **Connexion rapide** pour vous connecter à Tableau Cloud, ou entrez le nom (ou l’adresse IP) de l’instance Tableau Server à laquelle vous souhaitez vous connecter dans la boîte de dialogue, et cliquez sur Se connecter.
    
    ![Boîte de dialogue Partager via Tableau Server ou Tableau Cloud](/tableau/current/fr-ca/guides/get-started-tutorial/fr-ca/Img/gs_share1.png)
3. Dans le champ Nom, saisissez **Augmenter les profits dans le Sud**.
4. Si vous le souhaitez, entrez une description qui servira de référence, par exemple « Suggestions pour augmenter les profits dans le Sud ».
5. Sous **Feuilles**, cliquez sur **Modifier**, puis désélectionnez toutes les feuilles sauf **Augmenter les profits dans le Sud**.
    
    En savoir plus : Partager plus que votre histoire.
    
    Si vous le souhaitez, vous pouvez partager chaque feuille de votre classeur avec des collègues sur Tableau Server. Il est peut-être toutefois conseillé de déterminer quelles feuilles vous souhaitez mettre à disposition de quels collègues.
    
    **Remarque :** selon votre administrateur, vos autorisations peuvent varier.
    
    **En savoir plus sur les autorisations Tableau Server** dans la bibliothèque d’apprentissage (menu supérieur).
6. Cliquez sur **Publier**.
    
    Tableau Server s’ouvre dans votre navigateur Internet. À l’invite, saisissez vos identifiants pour le serveur.
    
    La boîte de dialogue Publication terminée vous informe lorsque votre histoire est prête à être visualisée.
    
    ![Boîte de dialogue Publication terminée](/tableau/current/fr-ca/guides/get-started-tutorial/fr-ca/Img/gs_share3.png)

Bon travail! Vous avez réussi à publier votre histoire à l’aide de Tableau Server.

### Envoyer un lien vers votre travail

Partageons votre travail avec vos coéquipiers afin qu’ils puissent interagir avec votre histoire en ligne.

1. Dans Tableau Server, accédez à l’histoire « Augmenter les profits dans le Sud » que vous avez publiée. Un écran du type suivant s’affiche :
    
    ![Histoire « Augmenter les profits dans le Sud » qui est téléversée sur Tableau Server](/tableau/current/fr-ca/guides/get-started-tutorial/fr-ca/Img/gs_Share5.png)
    
    _Si vous avez publié des feuilles supplémentaires à partir de votre classeur, elles devraient figurer avec votre document « Augmenter les profits dans le Sud »._
2. Cliquez sur **Augmenter les profits dans le Sud**.
3. Dans le menu, sélectionnez **Partager**.
    
    ![Boîte de dialogue Partager](/tableau/current/fr-ca/guides/get-started-tutorial/fr-ca/Img/gs_Share4.png)
4. Comment souhaitez-vous partager votre reportage?
    1. Intégrez-le sur votre site Web en copiant le champ **Code intégré** et en le collant dans le code HTML de votre page Web.
    2. Envoyez un lien e,n copiant le **Lien** et en l’envoyant à vos collègues.
    3. Envoyez un courriel à l’aide de votre client de messagerie par défaut : cliquez sur l’icône de courriel.

## Félicitations, vous avez réussi

Vous avez utilisé Tableau Desktop pour créer une vue de vos données de produits, cartographier les ventes de produits et la rentabilité par région, créer un tableau de bord illustrant vos conclusions, raconter une histoire à présenter et partager vos conclusions sur le Web pour que les membres de votre équipe puissent en profiter.

**Vous êtes devenu un as de données.**

Bien joué! Vous avez mis en œuvre la méthode de « Découverte des données » de Tableau :

- Poser une question

- Collecter les données

- Structurer les données

- Explorer les données

- Partager les informations

Voici le flux de travail de base que vous allez suivre en travaillant dans Tableau. Il est toutefois possible qu’un travail de révision plus approfondi que celui accompli ici vous attende à chaque étape. Par exemple, il faudra peut-être quelques révisions pour affiner votre question initiale, depuis une question assez générale (que se passe-t-il avec les ventes?) à une question plus spécifique (quelle ville de la région Sud est responsable des pertes?).

Et vos révisions vous entraîneront peut-être dans des directions inattendues. C’est intéressant et c’est ce que nous espérons : que vous découvriez des opportunités que vous ne soupçonniez même pas lors de l’examen initial de vos données.

Si vous êtes prêt à vous lancer et à commencer à exploiter vos données, lancez-vous dans l’exploration de vos données dans Tableau. Mais si, avant cela, vous souhaitez plus d’informations, consultez la bibliothèque d’apprentissage.

Poursuivez avec la [Bibliothèque d’apprentissage](https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-next.htm).