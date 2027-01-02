---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 529be1ab13f6ff3d3775b43630978a432975cca6bd3fb3305c01e081eddcbeda
title: Supprimer des groupes
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/groups_delete.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4558f2d2c6abf3bcc99bd3d5e0b50caf17f51f07c7c435691efb8b6579ee5b37
description: Delete groups on a Tableau site and understand the effects on users.
---
[Passer au contenu principal](#main-content)

# Supprimer des groupes

Vous pouvez supprimer n’importe quel groupe du serveur à l’exception du groupe Tous les utilisateurs. Lorsque vous supprimez un groupe, les utilisateurs sont supprimés de celui-ci, mais pas du serveur.

1. Connectez-vous à un site Tableau Server en tant qu’administrateur.
2. Dans le volet de navigation gauche, cliquez sur Groupes.
3. Dans la page Groupes, sélectionnez un ou plusieurs groupes à supprimer.
4. Sélectionnez Actions > Supprimer.
    
    ![Page de groupes affichant deux groupes sélectionnés et l’action Supprimer le groupe en surbrillance.](/tableau/next/fr-fr/server/fr-fr/Img/groups6.png)

## Effets de la suppression de groupes

### Groupes dans des ensembles de groupes

Depuis Tableau Server 2024.2), il est possible d’ajouter des groupes à des ensembles de groupes. Lorsque les autorisations de contenu dépendent d’un ensemble de groupes, les fonctionnalités de contenu sont évaluées lorsque les utilisateurs appartiennent à tous les groupes de l’ensemble de groupes. Si un groupe appartenant à un ensemble de groupes est supprimé, il peut modifier l’accès des utilisateurs au contenu Tableau lorsque les autorisations de contenu dépendent de l’ensemble de groupes.