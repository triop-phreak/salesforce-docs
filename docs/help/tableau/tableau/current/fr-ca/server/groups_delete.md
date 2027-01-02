---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72aa38cf3baef51931158c73d17d89044f74031fcab3662a059de49c999a438a
title: Supprimer des groupes
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/groups_delete.md
canonical_url: https://help.tableau.com/current/server/fr-ca/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc1eadf92b0a32672cd5163a37f5abf1aa09d605589c01e2db26b59c7ffee273
description: Delete groups on a Tableau site and understand the effects on users.
---
[Passer au contenu principal](#main-content)

# Supprimer des groupes

Vous pouvez supprimer n’importe quel groupe du serveur sauf le groupe Tous les utilisateurs. Lorsque vous supprimez un groupe, les utilisateurs sont supprimés du groupe mais ils ne sont pas supprimés du serveur.

1. Connectez-vous au Tableau Server site comme un administrateur.
2. Dans le panneau de navigation gauche, cliquez sur Groupes.
3. Dans la page Groupes, sélectionnez un ou plusieurs groupes à supprimer.
4. Sélectionnez Actions > Supprimer.
    
    ![Page Groupes affichant deux groupes sélectionnés avec, en surbrillance, l’action Supprimer un groupe.](/tableau/current/fr-ca/server/fr-ca/Img/groups6.png)

## Effets de la suppression de groupes

### Groupes des ensembles de groupes

À compter de Tableau Server 2024.2), des groupes peuvent être ajoutés aux ensembles de groupes. Lorsque les autorisations de contenu dépendent d’un ensemble de groupes, les fonctionnalités de contenu sont évaluées lorsque les utilisateurs appartiennent à tous les groupes de l’ensemble de groupes. Si un groupe appartenant à un ensemble de groupes est supprimé, cela peut modifier l’accès des utilisateurs au contenu Tableau lorsque les autorisations de contenu dépendent de l’ensemble de groupes.