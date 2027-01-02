---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9346392751a0067426d242d9ed1fa2cc59de3bd42bfdcb4a244acda18ca426f
title: Fonctionnement de la simulation
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/impers_how.md
canonical_url: https://help.tableau.com/current/server/fr-fr/impers_how.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4e29fba73eca84742c567555f97c61e70e3a793d9597cdffe7de03e3f28778ad
description: Understand how SQL Server database user impersonation works in Tableau Server.
---
[Passer au contenu principal](#main-content)

# Fonctionnement de la simulation

Voici une illustration du fonctionnement de la simulation pour les utilisateurs de base de données :

![Un diagramme illustrant la manière dont Tableau Server et SQL Server interagissent pour emprunter l’identité des Viewers de classeurs.](/tableau/current/fr-fr/server/fr-fr/Img/impersonate.png)

Dans l’illustration ci-dessus, Jane Smith (MyCo\\jsmith) est une représentante commerciale de la côte ouest et Henry Wilson (MyCo\\hwilson) est chargé de la zone Est.Dans la base de données SQL Server, les autorisations concernant le compte de Jane (MyCo\\jsmith) ne lui permettent d’accéder qu’aux données de la côte ouest.Le compte d’Henry (MyCo\\hwilson) ne permet d’accéder qu’aux données de la côte est.

Une vue affichant des données concernant l’ensemble du pays a été créée.Elle dispose d’une connexion en direct à une base de données SQL Server.Les utilisateurs se connectent à Tableau Server et cliquent sur la vue.Tableau Server se connecte à SQL Server via un compte de base de données avec une autorisation SIMULATION pour le compte de base de données de chaque utilisateur.Ce compte agit au nom du compte de base de données de chaque utilisateur.

Lorsque la vue s’affiche, elle est régie par les autorisations de bases de données individuelles de chacun des utilisateurs : Jane ne visualise que les données de vente de la côte Ouest alors qu’Henry ne voit que celles de la côte Est.

**Remarque :** Tableau Bridge ne prend pas en charge l’emprunt d’identité SQL à l’aide de SQL initial.