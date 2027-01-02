---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3a18c3810d3834d0081f9b46c6153ed84185afcb0302397d761ac8c20b1c889
title: Ajouter ou supprimer des sites
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/sites_delete.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/sites_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0e71b1895aeeb3e0e1fd872111a0d3a0c845c9de033aa4b0abbc48e8ef299dd
description: Add or delete sites on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Ajouter ou supprimer des sites

Tableau Server est fourni avec un site appelé Default (Par défaut). Les administrateurs de serveur peuvent ajouter ou supprimer des sites au fur et à mesure que les besoins d’une entreprise évoluent.

## Ajouter un site

1. Effectuez l’une des actions suivantes :
    
    - Si vous ajoutez un site au serveur pour la première fois, sélectionnez **Paramètres** > **Ajouter un site**, puis cliquez sur **Ajouter un site**.
        
        ![Options Ajouter un site avec des instructions pour héberger plusieurs sites sur Tableau Server.](/tableau/current/fr-ca/server-linux/fr-ca/Img/sites_add_ss.png)
    - Si vous avez ajouté des sites auparavant, dans le menu Site, cliquez sur **Gérer tous les sites**, puis cliquez sur **Nouveau site**.
        
        ![Option Tableau Cloud pour ajouter un nouveau site.](/tableau/current/fr-ca/server-linux/fr-ca/Img/sites_add_multi.png)
2. [Modifiez les paramètres du site](https://help.tableau.com/current/server-linux/fr-ca/sites_add.htm) pour le personnaliser pour votre entreprise.

## Supprimer des sites

Les administrateurs de serveur peuvent supprimer des sites ajoutés à Tableau Server. La suppression d’un site supprime également les classeurs et sources de données publiés sur le site, ainsi que les utilisateurs. Si un utilisateur appartient à d’autres sites, il n’est pas supprimé. Afin de supprimer définitivement un utilisateur, vous devez utiliser la page Utilisateurs du serveur.

**Remarque :** Il est impossible de supprimer le site par défaut.

1. Dans le menu de site, cliquez sur **Gérer tous les sites**, puis cliquez sur **Sites**.
2. Sélectionnez le site à supprimer, puis dans le menu Actions, cliquez sur Supprimer.
3. Cliquez sur **Supprimer** dans la boîte de dialogue de confirmation qui s’affiche.