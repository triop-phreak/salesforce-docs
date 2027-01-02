---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a300262dbff52889038c7ba062ab8692b282315797cb61ae3071ebc47974f2d6
title: Créer un filtre utilisateur et le sécuriser pour la publication
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/publish_userfilters_create.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/publish_userfilters_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f5fc952d104672cc7480031575bd691ea68c623012de18801ec43c845e6d351
description: Create a user filter and secure it for publishing to implement row-level security.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer un filtre utilisateur et le sécuriser pour la publication

## Conditions préalables

Pour implémenter la sécurité au niveau des lignes (RLS) avec une source de données en direct, suivez les étapes ci-dessous.

Pour implémenter RLS avec un extrait, quelques étapes et considérations supplémentaires sont à prendre en compte.Pour plus d’informations, consultez [Exigences pour RLS avec des sources de données d’extrait](https://help.tableau.com/current/public/desktop/fr-fr/publish_userfilters.htm#rls-extract-req).

**Remarque :** pour plus d’informations sur les alternatives que vous pouvez utiliser pour implémenter la sécurité au niveau des lignes dans Tableau, consultez [Présentation des options de sécurité au niveau des lignes dans Tableau](https://help.tableau.com/v2021.4/server/fr-fr/rls_options_overview.htm).

## Créer un filtre utilisateur et associer les utilisateurs à des valeurs manuellement

Le filtrage basé sur l’utilisateur est une option pour vous aider à sécuriser votre source de données ou votre classeur à l’aide de RLS.Cette procédure peut être suffisante si vous avez un ensemble petit et assez statique d’utilisateurs ou de groupes, et seulement un petit nombre de classeurs ayant besoin de filtres utilisateur.

1. Dans Tableau Desktop, ouvrez le classeur et connectez-vous aux données que vous souhaitez filtrer.
2. Accédez au classeur auquel vous souhaitez appliquer un filtre.
3. Sélectionnez Serveur > Créer un filtre utilisateur.Ensuite, sélectionnez le champ que vous souhaitez utiliser pour filtrer la vue, par exemple Zone géographique.
4. Si vous y êtes invité, connectez-vous à votre serveur ou site.
5. Dans la boîte de dialogue Filtre utilisateur, nommez le filtre.Appelons-le par exemple Responsables régionaux.
6. Sélectionnez un utilisateur ou un groupe sur la gauche, puis, sur la droite, indiquez les valeurs qu’ils doivent pouvoir voir.Répétez ce processus pour chaque utilisateur ou groupe, et cliquez sur OK quand vous avez terminé d’associer les utilisateurs à des valeurs.
    
    Pour cet exemple, Andrew Allen est configuré pour voir la région Est.
    
    ![Une boîte de dialogue de filtre utilisateur avec une liste d’utilisateurs et une section de sélection de région.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/exuserfilter4.png)
7. Après avoir été créé, le filtre utilisateur apparaît dans la zone Ensembles du volet Données.
8. Faites glisser le filtre utilisateur vers l’étagère **Filtres**.Le filtre devient un filtre contextuel, et la vue s’ajuste pour afficher les données que vous êtes autorisé à voir.
    
    ![Une feuille de calcul Tableau avec le champ Responsables régionaux ajouté à la fiche Filtres.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/exuserfilter6.png)

### Pour tester ou affiner le filtre :

- Si la vue apparaît sous forme de canevas vide, vous devez vous autoriser, vous-même ou un groupe dont vous êtes membre, à voir une région.Dans la zone Ensembles du volet Données, ouvrez le menu rédoulant sur le filtre utilisateur, puis sélectionnez Modifier l’ensemble.
- Pour afficher un aperçu du fonctionnement du filtre dans la vue publiée, dans le coin inférieur droit du classeur, ouvrez le menu **Appliquer un filtre Utilisateur** et sélectionnez l’utilisateur ou le groupe dans la liste.
    
    **Remarque :** l’aperçu n’est pas disponible si le classeur se connecte à une source de données publiée.
- Pour revenir à votre affichage de classeur sous votre propre identité, cliquez sur Réinitialiser dans l’angle supérieur droit du menu Appliquer un filtre Utilisateur.
- Pour copier les sélections d’association que vous avez définies d’un utilisateur ou d’un groupe à un autre (plutôt que d’associer manuellement les mêmes paramètres), consultez [Copier les valeurs de champ sélectionné d’un utilisateur sur l’autre](#copy-selection).

**Limites connues**

Si vous utilisez Tableau Desktop et une source de données publiée, notez que les calculs contenant à la fois une expression LOD et une fonction utilisateur ne peuvent pas être calculés correctement dans Tableau Desktop.Ces calculs apparaissent dans la source de données publiée, mais le calcul est supprimé lorsqu’un classeur est créé à l’aide de cette source de données.

> [!IMPORTANT]
> 
> Important : lorsque vous publiez le classeur, vous devez prendre des mesures supplémentaires pour que les utilisateurs ne puissent pas modifier le classeur et supprimer le filtre.Pour plus d’informations, consultez [Sécuriser les filtres utilisateur sur le contenu publié](#publish-user-filters).

## Créer un filtre dynamique en utilisant un champ de sécurité dans les données

La procédure ci-dessous est basée sur la vue suivante qui affiche les performances de vente annuelles d’une liste de responsables régionaux.

![Un graphique à barres qui affiche les chiffres de vente par responsable et par année.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/filterfunctions1.png)

Comme décrit dans [Restreindre l’accès au niveau des lignes de données](https://help.tableau.com/current/public/desktop/fr-fr/publish_userfilters.htm#how-user-filters-work), si vous souhaitez adopter cette approche, la base de données doit inclure le champ à utiliser pour le filtrage.

Dans cet exemple, les données incluent une _table de référence_ appelée People, qui contient deux colonnes : Region (Zone géographique) et Manager (Responsable).Les noms du champ Manager correspondent aux noms d’utilisateur Tableau Cloud ou Tableau Server, et nous utiliserons ce champ pour le filtrage.

Vous pouvez poursuivre en vous appuyant sur les données Superstore fournies avec Tableau Desktop, même si les champs et les valeurs ne correspondent pas exactement.

### Se connecter aux données et configurer le filtre utilisateur

1. Dans Tableau Desktop, ouvrez le classeur et connectez-vous aux données que vous souhaitez filtrer.Dans cet exemple, nous utilisons une table appelée Orders (Commandes).
2. Faites un double clic sur la table Commandes pour accéder à l’espace de travail des jointures.Ajoutez la table de référence (People) avec une jointure gauche.Pour cet exemple, effectuez une jointure sur le champ Region.
3. Sur la feuille de calcul, sélectionnez Analyse \> Créer un champ calculé, et créez le champ suivant, appelé « User is a manager » (L’utilisateur est un responsable).
    
    `USERNAME() = [Manager]`
    
    ![](/tableau/current/fr-fr/public/desktop/fr-fr/Img/userfilter-calc-field.png)
    
    Ce calcul renvoie TRUE si le nom d’utilisateur de la personne connectée au serveur figure dans la colonne Manager de la table People.
4. Ajoutez le champ User is a manager (L’utilisateur est un responsable) à l’étagère Filtres.
5. Dans la boîte de dialogue Filtre, sélectionnez True, puis cliquez sur OK.
    
    Le filtre est alors configuré de manière à ce que seuls les responsables puissent voir les données dans la vue.Si vous ne figurez pas dans le champ Manager, votre vue peut apparaître sous la forme d’un espace de travail vide.
6. Vérifiez comment la vue se présente pour une personne particulière : en bas à droite, ouvrez le menu Appliquer un filtre utilisateur et sélectionnez si la personne que vous connaissez est un responsable.

> [!IMPORTANT]
> 
>  : comme pour un filtre utilisateur manuel, vous devez prendre les mesures nécessaires pour [Sécuriser les filtres utilisateur sur le contenu publié](#publish-user-filters).

## Filtrer une source de données

Plutôt que de gérer des filtres utilisateur et des autorisations spéciales sur chaque classeur publié, vous pouvez filtrer une source de données, puis publier la source de donnés afin de la rendre disponible sous forme de ressource partagée un-à-plusieurs pour quiconque utilise ces données.

Cette procédure est basée sur l’approche de filtre dynamique décrite dans cette rubrique.

1. Effectuez la procédure décrite dans [Créer un filtre dynamique en utilisant un champ de sécurité dans les données](#dynamic).
2. Dans la zone inférieure gauche de Tableau Desktop, sélectionnez l’onglet Source de données.
3. Dans la zone supérieure droite de la page Source de données, sous Filtre, cliquez sur Ajouter.
    
    ![](/tableau/current/fr-fr/public/desktop/fr-fr/Img/filter_datasource1.png)
4. Dans la boîte de dialogue Modifier les filtres de source de données, cliquez sur Ajouter, ajoutez le champ calculé que vous avez créé pour le filtre dynamique (User is a manager), , et définissez le filtre sur True.Cliquez sur OK jusqu’à ce que vous reveniez à la page Source de données.

### Filtres globaux et filtres de source de données

Lorsque vous créez un filtre de source de données, tout filtre global utilisant cette source de données s’affiche automatiquement dans la boîte de dialogue Modifier les filtres de source de données pour faciliter la promotion d’un filtre global en un filtre de source de données.Pour promouvoir le filtre global en un filtre de source de données, cliquez sur OK.

![Boîte de dialogue Modifier les filtres de source de données.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/global_filter_dsfilter_autopromote.png)

Si vous promouvez un filtre global en un filtre de source de données, ce filtre global ne sera plus visible dans les feuilles de calcul du classeur (parce qu’il devient un filtre de source de données).

**Remarques** : gardez à l’esprit que vous n’avez pas besoin de sélectionner un filtre global dans la boîte de dialogue Modifier les filtres de source de données pour le promouvoir.Lorsque vous cliquez sur OK, tous les filtres globaux dans la liste sont promus.Pour éviter qu’un filtre global ne soit promu en un filtre de source de données, sélectionnez le filtre global dans la boîte de dialogue Modifier les filtres de source de données, puis cliquez sur Supprimer.  

## Sécuriser les filtres utilisateur sur le contenu publié

Lorsque vous publiez un classeur ou une source de données avec des filtres utilisateur, vous devez définir des autorisations afin que les utilisateurs ouvrant votre classeur ou se connectant à la source de données Tableau Server ne puissent pas supprimer le filtre, accédant ainsi à toutes vos données.

**Remarques**

- Avant de publier, nous vous recommandons de consulter votre administrateur Tableau au sujet des stratégies en vigueur dans votre organisation, en particulier pour la définition des autorisations.Voir aussi [Définir les autorisations tandis que vous publiez une source de données ou un classeur](https://help.tableau.com/current/public/desktop/fr-fr/publish_workbooks_permissions_add.htm).
- Ces informations s’appliquent à la publication de sources de données en direct et d’extraits dont les données sont stockées sous forme de tables multiples.

**Paramètres d’autorisation**

Pour sécuriser les filtres utilisateur, les fonctionnalités suivantes doivent être définies sur Refuser, soit pendant la publication, soit par la suite sur le serveur.

<table class="simple-table"><colgroup><col><col></colgroup><thead><tr><th>Classeurs</th><th>Sources de données</th></tr></thead><tbody><tr><td><ul><li>Modification sur le Web</li><li>Télécharger/Enregistrer une copie</li><li>Définir les autorisations</li></ul></td><td><ul><li>Enregistrer</li><li>Télécharger</li><li>Définir les autorisations</li></ul></td></tr></tbody></table>

## Copier les valeurs de champ sélectionné d’un utilisateur sur l’autre

Lorsque vous créez un filtre utilisateur manuellement, après avoir associé un utilisateur ou un groupe à des valeurs de données (membres), vous pouvez souhaiter associer un autre utilisateur ou groupe de la même manière. Vous pouvez le faire en copiant et collant les paramètres.

1. Dans le volet Données, sous Ensembles, sélectionnez un filtre utilisateur.Cliquez sur la flèche déroulante de la colonne, puis sélectionnez Modifier l’ensemble.
2. Dans la boîte de dialogue Filtre utilisateur, sélectionnez l’utilisateur ou le groupe dans lequel vous souhaitez coller les paramètres d’un autre utilisateur ou groupe.
3. Cliquez sur Copier à partir de, et sélectionnez l’utilisateur ou le groupe dont vous souhaitez copier les paramètres.
    
    ![Une boîte de dialogue affichant une liste d’utilisateurs avec application d’un filtre.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/userfilter8.png)