---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc406a00ee7c46d9ba9dc99cbf5f6e9c95b520e554ada64ec90a96fbe2238cac
title: Supprimer des groupes
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/groups_delete.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1334ac580f3c46dfa13107d2e42de4e778e441edaa46181b25d6b2eac196761a
description: Delete groups on a Tableau site and understand the effects on users.
---
[Passer au contenu principal](#main-content)

# Supprimer des groupes

Vous pouvez supprimer n’importe quel groupe du serveur à l’exception du groupe Tous les utilisateurs. Lorsque vous supprimez un groupe, les utilisateurs sont supprimés de celui-ci, mais pas du serveur.

1. Connectez-vous à un site Tableau Server en tant qu’administrateur.
2. Dans le volet de navigation gauche, cliquez sur Groupes.
3. Dans la page Groupes, sélectionnez un ou plusieurs groupes à supprimer.
4. Sélectionnez Actions > Supprimer.
    
    ![Page de groupes affichant deux groupes sélectionnés et l’action Supprimer le groupe en surbrillance.](/tableau/next/fr-fr/server-linux/fr-fr/Img/groups6.png)

## Effets de la suppression de groupes

### Groupes dans des ensembles de groupes

Depuis Tableau Server 2024.2), il est possible d’ajouter des groupes à des ensembles de groupes. Lorsque les autorisations de contenu dépendent d’un ensemble de groupes, les fonctionnalités de contenu sont évaluées lorsque les utilisateurs appartiennent à tous les groupes de l’ensemble de groupes. Si un groupe appartenant à un ensemble de groupes est supprimé, il peut modifier l’accès des utilisateurs au contenu Tableau lorsque les autorisations de contenu dépendent de l’ensemble de groupes.