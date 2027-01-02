---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 416fa51589b10dc1b86175e9a4b29fb37b4e52f3324ce4a0d4a5ce7043f7ae6e
title: Supprimer des groupes
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/groups_delete.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df4fbaa50e38be327854e2000bcf2b97ecff9aec2bd2527f017849c67066541f
description: Delete groups on a Tableau site and understand the effects on users.
---
[Passer au contenu principal](#main-content)

# Supprimer des groupes

Vous pouvez supprimer n’importe quel groupe du serveur à l’exception du groupe Tous les utilisateurs. Lorsque vous supprimez un groupe, les utilisateurs sont supprimés de celui-ci, mais pas du serveur.

1. Connectez-vous à un site Tableau Server en tant qu’administrateur.
2. Dans le volet de navigation gauche, cliquez sur Groupes.
3. Dans la page Groupes, sélectionnez un ou plusieurs groupes à supprimer.
4. Sélectionnez Actions > Supprimer.
    
    ![Page de groupes affichant deux groupes sélectionnés et l’action Supprimer le groupe en surbrillance.](/tableau/current/fr-fr/server-linux/fr-fr/Img/groups6.png)

## Effets de la suppression de groupes

### Groupes dans des ensembles de groupes

Depuis Tableau Server 2024.2), il est possible d’ajouter des groupes à des ensembles de groupes. Lorsque les autorisations de contenu dépendent d’un ensemble de groupes, les fonctionnalités de contenu sont évaluées lorsque les utilisateurs appartiennent à tous les groupes de l’ensemble de groupes. Si un groupe appartenant à un ensemble de groupes est supprimé, il peut modifier l’accès des utilisateurs au contenu Tableau lorsque les autorisations de contenu dépendent de l’ensemble de groupes.