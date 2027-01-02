---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b67d66dbfd555e585211c97ac6ee3312608131458982a9ad4ab0c12c2d21bba1
title: Ajouter ou supprimer des sites
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/sites_delete.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/sites_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6c28eb76ff59b30827471098bf42e59894b8e7094e5dd5583c1e7075483ac8d
description: Add or delete sites on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Ajouter ou supprimer des sites

Tableau Server est fourni avec un site appelé Default (Par défaut). Les administrateurs de serveur peuvent ajouter ou supprimer des sites au fur et à mesure que les besoins d’une entreprise évoluent.

## Ajouter un site

1. Effectuez l’une des actions suivantes :
    
    - Si vous ajoutez un site au serveur pour la première fois, sélectionnez **Paramètres** > **Ajouter un site**, puis cliquez sur **Ajouter un site**.
        
        ![Ajouter une option Site avec des instructions pour héberger plusieurs sites sur Tableau Server.](/tableau/next/fr-fr/server-linux/fr-fr/Img/sites_add_ss.png)
    - Si vous avez ajouté des sites auparavant, dans le menu Site, cliquez sur **Gérer tous les sites**, puis cliquez sur **Nouveau site**.
        
        ![Option Tableau Cloud pour ajouter un nouveau site.](/tableau/next/fr-fr/server-linux/fr-fr/Img/sites_add_multi.png)
2. [Modifiez les paramètres du site](https://help.tableau.com/v0.0/server-linux/fr-fr/sites_add.htm) pour le personnaliser pour votre entreprise.

## Supprimer des sites

Les administrateurs de serveur peuvent supprimer des sites ajoutés à Tableau Server. La suppression d’un site supprime également les classeurs et sources de données publiés sur le site, ainsi que les utilisateurs. Si un utilisateur appartient à d’autres sites, il n’est pas supprimé. Afin de supprimer définitivement un utilisateur, vous devez utiliser la page Utilisateurs du serveur.

**Remarque :** Il est impossible de supprimer le site par défaut.

1. Dans le menu de site, cliquez sur **Gérer tous les sites**, puis cliquez sur **Sites**.
2. Sélectionnez le site à supprimer, puis dans le menu Actions, cliquez sur Supprimer.
3. Cliquez sur **Supprimer** dans la boîte de dialogue de confirmation qui s’affiche.