---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1df598b43c3a1994823cf36aa8f385c800e475f72352c7c7148168a91c472e1
title: Ajouter ou supprimer des sites
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/sites_delete.md
canonical_url: https://help.tableau.com/current/server/fr-ca/sites_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3eaf93d031576086b968c77caa3b6bae80d1b449f610b24d32e7fb70a8b78708
description: Add or delete sites on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Ajouter ou supprimer des sites

Tableau Server est fourni avec un site appelé Default (Par défaut). Les administrateurs de serveur peuvent ajouter ou supprimer des sites au fur et à mesure que les besoins d’une entreprise évoluent.

## Ajouter un site

1. Effectuez l’une des actions suivantes :
    
    - Si vous ajoutez un site au serveur pour la première fois, sélectionnez **Paramètres** > **Ajouter un site**, puis cliquez sur **Ajouter un site**.
        
        ![Options Ajouter un site avec des instructions pour héberger plusieurs sites sur Tableau Server.](/tableau/current/fr-ca/server/fr-ca/Img/sites_add_ss.png)
    - Si vous avez ajouté des sites auparavant, dans le menu Site, cliquez sur **Gérer tous les sites**, puis cliquez sur **Nouveau site**.
        
        ![Option Tableau Cloud pour ajouter un nouveau site.](/tableau/current/fr-ca/server/fr-ca/Img/sites_add_multi.png)
2. [Modifiez les paramètres du site](https://help.tableau.com/current/server/fr-ca/sites_add.htm) pour le personnaliser pour votre entreprise.

## Supprimer des sites

Les administrateurs de serveur peuvent supprimer des sites ajoutés à Tableau Server. La suppression d’un site supprime également les classeurs et sources de données publiés sur le site, ainsi que les utilisateurs. Si un utilisateur appartient à d’autres sites, il n’est pas supprimé. Afin de supprimer définitivement un utilisateur, vous devez utiliser la page Utilisateurs du serveur.

**Remarque :** Il est impossible de supprimer le site par défaut.

1. Dans le menu de site, cliquez sur **Gérer tous les sites**, puis cliquez sur **Sites**.
2. Sélectionnez le site à supprimer, puis dans le menu Actions, cliquez sur Supprimer.
3. Cliquez sur **Supprimer** dans la boîte de dialogue de confirmation qui s’affiche.