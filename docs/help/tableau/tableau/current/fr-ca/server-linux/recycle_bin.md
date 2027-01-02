---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d373f06f59f74ef272fe381a7844b426ebb2b11b6502ee579b4b27122edc0ccc
title: Corbeille
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/recycle_bin.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/recycle_bin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 48674c70f612faa35987e6fbec4701222d3d2c389ded2206db6723fa6d00f6a8
description: Restore previously deleted content from the Recycle Bin on your Tableau site.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Corbeille

La corbeille permet aux administrateurs de site, aux administrateurs de serveur et aux auteurs disposant de Rôles sur le site Explorer (peut publier) ou Creator de restaurer des projets, des classeurs, des sources de données et des flux précédemment supprimés.

Vous pouvez accéder à la corbeille depuis la page d’accueil de votre site Tableau. Développez le volet latéral, puis sélectionnez Corbeille. Si vous ne voyez pas la corbeille, la fonctionnalité doit être activée par votre administrateur.

## Quel contenu est stocké dans la corbeille?

Lorsque la corbeille est activée, les types de contenu suivants seront temporairement déplacés vers la corbeille une fois supprimés :

- Classeurs (y compris l’historique des révisions, les vues, les identifiants intégrés, les sources de données intégrées et les extraits)
- Sources de données (y compris les extraits et les identifiants intégrés)
- Projets (y compris les classeurs et les sources de données qu’ils contiennent)
- Flux Tableau Prep (Remarque : les brouillons de flux Tableau Prep sont toujours supprimés définitivement et n’iront pas dans la corbeille)

Cependant, lorsque vous supprimez et restaurez des classeurs, des sources de données et des projets, certains éléments du contenu d’origine seront perdus, notamment :

- Vues personnalisées
- Abonnements
- Alertes basées sur les données
- Autorisations
- Statistiques agrégées sur l’élément supprimé (compteurs de visualisation et d’utilisation)
- Balises
- Informations préférées (si l’élément a été ajouté aux favoris)
- Commentaires
- Programmations de flux
- Programmations d’actualisations d’extraits

> [!TIP]
> 
> **Conseil** : Si un élément que vous vous attendiez à voir est introuvable dans la corbeille, vérifiez que vous avez sélectionné le Type de contenu adéquat.

### Contenu : Remarques et bonnes pratiques

- Une fois supprimés, les types de contenu pris en charge conservent leurs noms d’origine. La restauration échoue si le projet dans lequel vous effectuez la restauration contient déjà un élément portant le même nom. Pour résoudre ce problème, restaurez dans un autre projet, renommez le contenu qui vient d’être restauré, puis déplacez le contenu vers l’emplacement souhaité.
- Les classeurs et les sources de données stockés dans la corbeille occupent toujours de l'espace sur un site. Si un classeur ou une source de données utilise un extrait, la taille de cet extrait est toujours comptabilisée dans le quota du site.
- Une fois supprimés, les types de contenu pris en charge ne changent pas de propriétaire. Les utilisateurs qui possédaient initialement le contenu sont toujours considérés comme propriétaires.
- Lors de la restauration, les éléments restaurés prendront les autorisations par défaut définies pour le conteneur dans lequel vous effectuez la restauration. Lors de la restauration d’un contenu critique, l’utilisateur opérateur doit vérifier que les autorisations sont définies comme nécessaire. L’opération de restauration ne restaure pas les autorisations du contenu d’origine.
- Les utilisateurs peuvent voir le contenu qu’ils ont supprimé dans la corbeille même s’ils ne sont pas administrateurs ou ne possèdent pas le contenu.

### Projets : Notes et bonnes pratiques

Les projets peuvent contenir une variété de contenus ou des projets imbriqués. Notez les points suivants concernant les projets lorsque la corbeille est activée.

**Remarque** : La corbeille respecte la hiérarchie des projets imbriqués lors de l’action de suppression initiale et lors de la restauration du contenu. Par exemple, vous pouvez supprimer une branche entière du projet racine pour envoyer la racine et tous les projets imbriqués dans la corbeille, et vous pouvez restaurer une branche entière à partir de la corbeille si vous restaurez le projet racine (et que tous les projets imbriqués sont encore dans la corbeille). Cependant, la hiérarchie n’est pas respectée lorsque vous supprimez du contenu de la corbeille. Pour supprimer tous les projets d’une branche de projet d’origine de la corbeille, vous devez supprimer chaque projet individuellement.

**Exemple de projet** : Le projet A comprend 2 classeurs (A et B), une source de données et un flux.

- Lorsqu’un projet est initialement supprimé et envoyé vers la corbeille, tout le contenu de ce projet compatible avec la corbeille est stocké individuellement. Pour le projet A, vous verrez un projet, un classeur A, un classeur B et une source de données dans la corbeille. D’autres types de contenu, comme les flux, sont supprimés immédiatement et ne peuvent pas être récupérés.
- Tout le contenu compatible d’un projet peut être restauré ou supprimé individuellement. Par exemple, vous pouvez supprimer définitivement le classeur A du projet A, en laissant uniquement un projet, le classeur B et la source de données dans la corbeille.
- Si vous restaurez un projet, tout le contenu compatible qui est encore stocké dans la corbeille à ce moment-là sera également restauré. Pour le projet A, si vous avez déjà supprimé le classeur A, puis restauré le projet A, le projet sera restauré avec uniquement le classeur B et une source de données.
- Si vous supprimez un projet de la corbeille, seul le projet est supprimé. Par exemple, si vous supprimez le projet A de la corbeille, le classeur B et la source de données restent dans la corbeille jusqu’à ce qu’ils soient supprimés individuellement, restaurés ou jusqu’à l’expiration du délai de stockage.

**Exemple de projet** : Le projet A comprend les classeurs A, le classeur B, une source de données et un projet B imbriqué qui comprend le classeur C.

- Si un projet supprimé contient des projets imbriqués, tous les projets imbriqués qui sont encore stockés dans la corbeille à ce moment-là seront restaurés si le projet de niveau supérieur est restauré. Par exemple, la restauration du projet racine A restaure le projet de niveau supérieur A, le classeur B, une source de données, le projet B et le classeur C à l emplacement de restauration sélectionné.
- Les projets imbriqués dans la corbeille peuvent être restaurés indépendamment de leur projet de niveau supérieur. Si un projet imbriqué est restauré indépendamment, et qu’ensuite le projet de niveau supérieur est restauré, le projet de niveau supérieur est restauré sans aucun contenu du projet imbriqué. Par exemple, si vous restaurez indépendamment le projet B, et ensuite le projet A, le projet A sera restauré avec le projet de niveau supérieur, le classeur B et la source de données. Le projet B restauré ne sera plus imbriqué dans le projet A.

**Exemple de projet** : Le projet 1 (P1) est une branche de projet qui comprend 4 projets imbriqués (P2-P3-P4-P5).

**Scénario** : Vous supprimez initialement P1 et envoyez toute la branche (la racine P1 et les P2-P3-P4-P5 imbriqués vers la corbeille.

- Depuis la corbeille, vous pouvez supprimer n’importe quel projet individuel de la hiérarchie d’origine (P1-P2-P3-P4-P5).
- La suppression de projets imbriqués de la corbeille perturbera la hiérarchie du projet d’origine.
    
    - Si vous supprimez P3, P1, P2, P4 et P5 restent dans la corbeille, cependant P4 n’est plus connecté à P2. La branche unique du projet d’origine est désormais divisée en deux branches : P1-P2 et P4-P5.
    - Une fois P3 supprimé, si vous restaurez ensuite P1, cette action restaure également P2, mais laisse P4 et P5 dans la corbeille.
    - Une fois P3 supprimé, si vous restaurez P4, cette action restaure également P5, car P4 est désormais considéré comme la racine de P5.
    - Vous pouvez restaurer individuellement n’importe lequel des projets imbriqués d’origine.
- Vous ne pouvez pas supprimer une hiérarchie de projet entière de la corbeille. Vous devez supprimer chaque projet individuellement.

## Restaurer le contenu de la corbeille

Vous pouvez restaurer le contenu de la corbeille dans un projet conformément au délai de stockage configuré par l’administrateur.

1. Sur la page d’accueil, développez le volet latéral, puis sélectionnez Corbeille.
2. Pour Type de contenu, sélectionnez Classeurs, Projets, Sources de données ou Flux.
3. Sélectionnez le menu Plus d’actions du contenu que vous souhaitez restaurer, puis sélectionnez Restaurer.
4. Sélectionnez un projet comme emplacement de restauration.
5. Sélectionnez Restaurer.

## Supprimer le contenu de la corbeille

Vous pouvez supprimer définitivement le contenu de la corbeille avant la fin de la période de stockage configurée par l’administrateur. _Cette action ne peut être annulée._

1. Sur la page d’accueil, développez le volet latéral, puis sélectionnez Corbeille.
2. Pour Type de contenu, sélectionnez Classeurs, Projets, Sources de données ou Flux.
3. Sélectionnez le menu Plus d’actions du contenu que vous souhaitez supprimer définitivement, puis sélectionnez Supprimer.
4. Sélectionnez Supprimer.

## Activer la corbeille

Les administrateurs de site ou de serveur peuvent activer la corbeille pour un site Tableau dans les paramètres du site. Pour plus de détails, consultez [Référence des paramètres de site](https://help.tableau.com/current/server-linux/fr-ca/sites_add.htm).

1. Dans les environnements multisite, sélectionnez le site, puis accédez aux Paramètres.
2. Dans l’onglet Général, faites défiler jusqu’à la section Corbeille.
3. Cochez la case Autoriser la corbeille pour ce site.
4. Sélectionnez le nombre de jours pendant lesquels le contenu sera stocké dans la corbeille. Vous pouvez choisir 1, 7 ou 30 jours.
    
    > [!IMPORTANT]
    > 
    > Le contenu est définitivement supprimé après le nombre de jours sélectionné.
5. Sélectionnez Enregistrer.

## Désactiver la corbeille

> [!WARNING]
> 
> **Avertissement** : Si un administrateur désactive la corbeille, tout contenu stocké dans la corbeille sera définitivement supprimé.

Les administrateurs de site ou de serveur peuvent désactiver la corbeille pour un site Tableau dans les paramètres du site. Pour plus de détails, consultez [Référence des paramètres de site](https://help.tableau.com/current/server-linux/fr-ca/sites_add.htm).

1. Dans les environnements multisite, sélectionnez le site, puis accédez aux Paramètres.
2. Dans l’onglet Général, faites défiler jusqu’à la section Corbeille.
3. Décochez la case Autoriser la corbeille pour ce site.
4. Sélectionnez Enregistrer.

## Communiquez avec votre administrateur

La corbeille ne peut être activée et configurée que par un administrateur de site Tableau ou un administrateur de serveur. Pour afficher les coordonnées de votre administrateur, sur la page d’accueil, sélectionnez l’icône Afficher le menu d’Aide , puis sélectionnez Communiquez avec votre administrateur Tableau.