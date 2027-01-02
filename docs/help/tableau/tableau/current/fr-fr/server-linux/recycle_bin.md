---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b902572e59679da8b7c33c3e1e7d6691c50b4605d5181917bad440cd617f6672
title: Corbeille
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/recycle_bin.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/recycle_bin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5628aab52f19c5a99eade434fd189e7314d54302c373a107ae6635a57ffe515b
description: Restore previously deleted content from the Recycle Bin on your Tableau site.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Corbeille

La Corbeille permet aux administrateurs de site, aux administrateurs de serveur et aux auteurs disposant du rôle sur le site Explorer (peut publier) ou Creator de restaurer des projets, des classeurs, des sources de données et des flux précédemment supprimés.

Vous pouvez accéder à la Corbeille depuis la page d’accueil de votre site Tableau. Développez le volet latéral, puis sélectionnez Corbeille. Si vous ne voyez pas la Corbeille, la fonctionnalité doit être activée par votre administrateur.

## Quel est le contenu stocké dans la Corbeille ?

Lorsque la Corbeille est activée, les types de contenu suivants y sont temporairement déplacés après leur suppression :

- Classeurs (y compris l’historique des révisions, les vues, les informations d’identification intégrées, les sources de données intégrées et les extraits)
- Sources de données (y compris les extraits et les informations d’identification intégrées)
- Projets (y compris les classeurs et les sources de données contenus)
- Flux Tableau Prep (remarque : les brouillons de flux Tableau Prep sont toujours supprimés définitivement et ne sont pas envoyés dans la Corbeille)

Cependant, lorsque vous supprimez et restaurez des classeurs, des sources de données et des projets, certains éléments du contenu d’origine sont perdus, notamment :

- Vues personnalisées
- Abonnements
- Alertes basées sur les données
- Autorisations
- Statistiques agrégées sur l’élément supprimé (compteurs de visualisation et d’utilisation)
- Balises
- Informations sur les favoris (si l’élément a été ajouté aux favoris)
- Commentaires
- Programmations de flux
- Programmation d’actualisations d’extraits

> [!TIP]
> 
> **Conseil** : si vous ne voyez pas un élément que vous vous attendiez à voir dans la Corbeille, vérifiez que le Type de contenu correct est sélectionné.

### Contenu : remarques et meilleures pratiques

- Une fois supprimés, les types de contenu pris en charge conservent leurs noms d’origine. L’action Restaurer échouera si le projet vers lequel vous restaurez possède déjà un élément portant le même nom. Pour résoudre ce problème, restaurez dans un autre projet, renommez le contenu qui vient d’être restauré, puis déplacez-le vers l’emplacement souhaité.
- Les classeurs et les sources de données stockés dans la Corbeille occupent toujours de l’espace sur un site. Si un classeur ou une source de données utilise un extrait, la taille de cet extrait est toujours comptabilisée dans le quota du site.
- Une fois supprimés, les types de contenu pris en charge ne changent pas de propriétaire. Les utilisateurs qui possédaient initialement le contenu sont toujours considérés comme propriétaires.
- Lors de la restauration, les éléments restaurés prennent les autorisations par défaut définies pour le conteneur vers lequel vous effectuez la restauration. Lors de la restauration d’un contenu critique, l’utilisateur exécutant l’opération doit vérifier que les autorisations sont définies comme nécessaire. L’opération de restauration ne restaurera pas les autorisations du contenu d’origine.
- Les utilisateurs peuvent voir le contenu qu’ils ont supprimé dans la corbeille même s’ils ne sont pas administrateurs ou propriétaires du contenu.

### Projets : remarques et bonnes pratiques

Les projets peuvent contenir une variété de contenus ou des projets imbriqués. Notez les points suivants concernant les projets lorsque la Corbeille est activée.

**Remarque** : la Corbeille respecte la hiérarchie des projets imbriqués lors de l’action de suppression du contenu d’origine et de restauration du contenu. Par exemple, vous pouvez supprimer une branche de projet entière du projet racine pour envoyer la racine et tous les projets imbriqués vers la Corbeille. Vous pouvez aussi restaurer une branche de projet entière depuis la Corbeille si vous restaurez le projet racine (et que tous les projets imbriqués sont toujours dans la Corbeille). Cependant, la hiérarchie n’est pas respectée lorsque vous supprimez du contenu de la Corbeille. Pour supprimer tous les projets d’une branche de projet d’origine de la Corbeille, vous devez supprimer chaque projet individuellement.

**Exemple de projet** : le projet A comprend 2 classeurs (A et B), une source de données et un flux.

- Lorsqu’un projet est initialement supprimé et envoyé vers la Corbeille, tout le contenu de ce projet compatible avec la Corbeille est stocké individuellement. Pour le projet A, vous verrez un projet, un classeur A, un classeur B et une source de données dans la Corbeille. D’autres types de contenu, comme les flux, sont supprimés immédiatement et ne peuvent pas être récupérés.
- Tout le contenu compatible d’un projet peut être restauré ou supprimé individuellement. Par exemple, vous pouvez supprimer définitivement le classeur A du projet A, en laissant uniquement un projet, le classeur B et la source de données dans la Corbeille.
- Si vous restaurez un projet, tout le contenu compatible qui est encore stocké dans la Corbeille à ce moment-là est également restauré. Pour le projet A, si vous avez déjà supprimé le classeur A, puis restauré le projet A, le projet sera restauré avec le classeur B et une source de données uniquement.
- Si vous supprimez un projet de la Corbeille, seul le projet est supprimé. Par exemple, si vous supprimez le projet A de la Corbeille, le classeur B et la source de données restent dans la Corbeille jusqu’à ce qu’ils soient supprimés individuellement, qu’ils soient restaurés ou jusqu’à l’expiration du délai de stockage.

**Exemple de projet** : le projet A comprend le classeur A, le classeur B, une source de données et un projet B imbriqué qui inclut le classeur C.

- Si un projet supprimé contient des projets imbriqués, tous les projets imbriqués qui sont encore stockés dans la Corbeille à ce moment-là sont restaurés si le projet de niveau supérieur est restauré. Par exemple, la restauration du projet racine A restaure le projet A de niveau supérieur, le classeur B, une source de données, le projet B et le classeur C à l’emplacement de restauration sélectionné.
- Les projets imbriqués dans la Corbeille peuvent être restaurés indépendamment de leur projet de niveau supérieur. Si un projet imbriqué est restauré indépendamment, puis que le projet de niveau supérieur est restauré ultérieurement, le projet de niveau supérieur est restauré sans aucun contenu du projet imbriqué. Par exemple, si vous restaurez le projet B de manière indépendante, puis ultérieurement le projet A, le projet A sera restauré avec le projet de niveau supérieur, le classeur B et la source de données. Le projet B restauré ne sera plus imbriqué dans le projet A.

**Exemple de projet** : le projet 1 (P1) est une branche de projet qui comprend 4 projets imbriqués (P2-P3-P4-P5).

**Scénario** : vous supprimez initialement P1 et envoyez toute la branche (le projet racine P1 et les projets imbriqués P2-P3-P4-P5) vers la Corbeille.

- Depuis la Corbeille, vous pouvez supprimer n’importe quel projet individuel de la hiérarchie d’origine (P1-P2-P3-P4-P5).
- La suppression de projets imbriqués de la Corbeille perturbera la hiérarchie du projet d’origine.
    
    - Si vous supprimez P3, alors P1, P2, P4 et P5 resteront dans la Corbeille, par contre P4 ne sera plus connecté à P2. La branche unique du projet d’origine est désormais divisée en deux branches : P1-P2 et P4-P5.
    - Avec la suppression de P3, si vous restaurez ensuite P1, l’action Restaurer restaurera également P2, mais laissera P4 et P5 dans la Corbeille.
    - Avec la suppression de P3, si vous restaurez P4, l’action Restaurer restaurera également P5, car P4 est désormais considéré comme la racine de P5.
    - Vous pouvez restaurer individuellement n’importe lequel des projets imbriqués à l’origine.
- Vous ne pouvez pas supprimer une hiérarchie de projet entière de la Corbeille. Vous devez supprimer chaque projet individuellement.

## Restaurer le contenu de la Corbeille

Vous pouvez restaurer le contenu de la Corbeille vers un projet dans le délai de stockage configuré par l’administrateur.

1. Depuis la page d’accueil, développez le volet latéral, puis sélectionnez Corbeille.
2. Pour Type de contenu, sélectionnez Classeurs, Projets, Sources de données ou Flux.
3. Sélectionnez le menu Plus d’actions du contenu que vous souhaitez restaurer, puis sélectionnez Restaurer.
4. Sélectionnez un projet comme emplacement de restauration.
5. Sélectionnez Restaurer.

## Supprimer le contenu de la Corbeille

Vous pouvez supprimer définitivement le contenu de la Corbeille avant la fin de la période de stockage configurée par l’administrateur. _Cette action ne peut être annulée._

1. Depuis la page d’accueil, développez le volet latéral, puis sélectionnez Corbeille.
2. Pour Type de contenu, sélectionnez Classeurs, Projets, Sources de données ou Flux.
3. Sélectionnez le menu Plus d’actions du contenu que vous souhaitez supprimer définitivement, puis sélectionnez Supprimer.
4. Sélectionnez Supprimer.

## Activer la Corbeille

Les administrateurs de site ou de serveur peuvent activer la Corbeille pour un site Tableau dans les paramètres du site. Pour plus d’informations, consultez [Référence des paramètres de site](https://help.tableau.com/current/server-linux/fr-fr/sites_add.htm).

1. Dans les environnements multisite, sélectionnez le site et accédez à Paramètres.
2. Dans l’onglet Général, faites défiler jusqu’à la section Corbeille.
3. Cochez la case Autoriser la corbeille pour ce site.
4. Sélectionnez le nombre de jours pendant lesquels le contenu est stocké dans la Corbeille. Vous avez le choix entre 1, 7 ou 30 jours.
    
    > [!IMPORTANT]
    > 
    >  : le contenu est définitivement supprimé après le nombre de jours sélectionné.
5. Sélectionnez Enregistrer.

## Désactiver la Corbeille

> [!WARNING]
> 
> **Avertissement** : si un administrateur désactive la Corbeille, tout le contenu stocké dans la Corbeille sera définitivement supprimé.

Les administrateurs de site ou de serveur peuvent désactiver la corbeille pour un site Tableau dans les paramètres du site. Pour plus d’informations, consultez [Référence des paramètres de site](https://help.tableau.com/current/server-linux/fr-fr/sites_add.htm).

1. Dans les environnements multisite, sélectionnez le site et accédez à Paramètres.
2. Dans l’onglet Général, faites défiler jusqu’à la section Corbeille.
3. Désélectionnez la case Autoriser la corbeille pour ce site.
4. Sélectionnez Enregistrer.

## Contacter votre administrateur

La Corbeille ne peut être activée et configurée que par un administrateur de serveur ou un administrateur de site Tableau. Pour voir les coordonnées de votre administrateur, dans la page d’accueil, sélectionnez l’icône Afficher le menu d’aide, puis sélectionnez Contactez votre administrateur Tableau.