---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ecdf746fdd2a7a988f4ccf4b76dce8ce67661e521a9e4f2ebc90a97804a251f
title: Supprimer des groupes
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/groups_delete.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 194f0a6c911462e816bd3c7f042ed6d3a3d759f8459740671fc2f69fe5cd4201
description: Delete groups on a Tableau site and understand the effects on users.
---
[Passer au contenu principal](#main-content)

# Supprimer des groupes

Vous pouvez supprimer n’importe quel groupe du serveur sauf le groupe Tous les utilisateurs. Lorsque vous supprimez un groupe, les utilisateurs sont supprimés du groupe mais ils ne sont pas supprimés du serveur.

1. Connectez-vous au Tableau Server site comme un administrateur.
2. Dans le panneau de navigation gauche, cliquez sur Groupes.
3. Dans la page Groupes, sélectionnez un ou plusieurs groupes à supprimer.
4. Sélectionnez Actions > Supprimer.
    
    ![Page Groupes affichant deux groupes sélectionnés avec, en surbrillance, l’action Supprimer un groupe.](/tableau/next/fr-ca/server-linux/fr-ca/Img/groups6.png)

## Effets de la suppression de groupes

### Groupes des ensembles de groupes

À compter de Tableau Server 2024.2), des groupes peuvent être ajoutés aux ensembles de groupes. Lorsque les autorisations de contenu dépendent d’un ensemble de groupes, les fonctionnalités de contenu sont évaluées lorsque les utilisateurs appartiennent à tous les groupes de l’ensemble de groupes. Si un groupe appartenant à un ensemble de groupes est supprimé, cela peut modifier l’accès des utilisateurs au contenu Tableau lorsque les autorisations de contenu dépendent de l’ensemble de groupes.