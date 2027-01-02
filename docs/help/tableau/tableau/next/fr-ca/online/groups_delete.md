---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ecfb0eee6dfa30955dd3d0d18a60d41a4f14f3e24726e4a017f452467c467f7f
title: Supprimer des groupes
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/online/groups_delete.md
canonical_url: https://help.tableau.com/v0.0/online/fr-ca/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ea4865f401d5234cc72abf569a9852085ac8366ec902e1827d01d8a7ccd589f
description: Delete groups on a Tableau site and understand the effects on users.
---
[Passer au contenu principal](#main-content)

# Supprimer des groupes

Vous pouvez supprimer n’importe quel groupe sauf le groupe Tous les utilisateurs. Lorsque vous supprimez un groupe, les utilisateurs sont supprimés du groupe mais ils ne sont pas supprimés du site.

1. Connectez-vous au Tableau Cloud comme administrateur du site.
2. Dans le panneau de navigation gauche, cliquez sur Groupes.
3. Dans la page Groupes, sélectionnez un ou plusieurs groupes à supprimer.
4. Sélectionnez Actions > Supprimer.
    
    ![Page Groupes affichant deux groupes sélectionnés avec, en surbrillance, l’action Supprimer un groupe.](/tableau/next/fr-ca/online/fr-ca/Img/groups6.png)

## Effets de la suppression de groupes

### Groupes avec accès sur demande

À partir d’octobre 2023, certains sites pourront activer la fonctionnalité d’accès à la demande pour les groupes. Lorsque vous supprimez un ou plusieurs groupes avec la fonctionnalité d’accès à la demande activée, tout contenu Tableau intégré qui était accessible aux utilisateurs non provisionnés sur votre site ne peut plus accéder au contenu.

### Groupes des ensembles de groupes

À compter de juin 2024 (Tableau 2024.2), des groupes peuvent être ajoutés aux ensembles de groupes. Lorsque les autorisations de contenu dépendent d’un ensemble de groupes, les fonctionnalités de contenu sont évaluées lorsque les utilisateurs appartiennent à tous les groupes de l’ensemble de groupes. Si un groupe appartenant à un ensemble de groupes est supprimé, cela peut modifier l’accès des utilisateurs au contenu Tableau lorsque les autorisations de contenu dépendent de l’ensemble de groupes.