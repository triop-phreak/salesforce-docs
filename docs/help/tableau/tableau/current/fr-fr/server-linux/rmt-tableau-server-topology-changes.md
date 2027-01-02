---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4a125fe2cb8c1b77044d251fb6b04eb27d7ad748417d9ffb35dcd7a1b9878946
title: Modifications de topologie Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/rmt-tableau-server-topology-changes.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/rmt-tableau-server-topology-changes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57a7d61a791bfe4e9b607e605d6d34a14e110a12533e2bbb1a40ecc91f4bfced
description: Update the Resource Monitoring Tool after Tableau Server topology changes.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Modifications de topologie Tableau Server

Cet article vous aidera à comprendre les actions nécessaires lorsque vous apportez certaines modifications de topologie à Tableau Server. Les modifications incluent : l’ajout ou la suppression d’un nœud, l’ajout ou la suppression d’un processus d’un nœud et la modification du nombre de processus sur un nœud.

## Ajout d’un nœud

Lorsque vous ajoutez un nouveau nœud au Tableau Server, vous devez installer l’agent sur ce nœud. Pour plus d’informations sur l’installation de l’agent sur le cluster Tableau Server, voir [Installer Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/fr-fr/rmt-admin-installation.htm#installing-agent-on-multinode-tableau-server). Tant que vous n’aurez pas installé l’agent, les informations concernant ce nœud ne seront pas incluses dans les rapports.

## Suppression d’un nœud

Lorsque vous supprimez un nœud existant du cluster Tableau Server, vous devez mettre à jour l’environnement sur le Serveur RMT.

**Suivez les étapes ci-après pour mettre à jour l’environnement :**

1. Connectez-vous à l’interface Web du Serveur RMT.
2. Dans le menu **Administrateur**, choisissez **Environnements**. Choisissez l’environnement qui doit refléter cette modification.
    
    ![Menu d’administration de Tableau Resource Monitoring Tool.](/tableau/current/fr-fr/server-linux/fr-fr/Img/rmt-admin-environment-menu.png)
3. Choisissez **Modifier l’environnement**. Vous accédez alors à des informations plus détaillées sur l’environnement.
    
    ![Boutons pour créer et modifier des environnements.](/tableau/current/fr-fr/server-linux/fr-fr/Img/rmt-env-edit.png)
4. Dans l’onglet **Serveurs**, sélectionnez le nœud qui a été supprimé de tableau Server, et choisissez **Supprimer**.
    
    Remarque : le nom d’hôte doit correspondre au nom ou à l’adresse IP du nœud.
    
    ![Le panneau de contrôle des serveurs dans l'environnement Demo Dot.](/tableau/current/fr-fr/server-linux/fr-fr/Img/rmt-remove-node.png)

## Réenregistrement d’un Agent

Vous pouvez être amené à réenregistrer un Agent dans certains cas. Cela peut se produire lorsque vous souhaitez pointer un nœud ou l’ensemble du cluster Tableau vers un environnement différent. Autre cas : vous devez appliquer une nouvelle image d’un nœud Tableau Server et vous avez besoin d’installer et de réenregistrer l’Agent. Utilisez les instructions suivantes pour réenregistrer l’Agent.

1. Dans l’interface Web du Serveur RMT, accédez à **Administration** -> **Environnements**. Sélectionnez l’environnement. Dans l’onglet **Serveurs**, cliquez sur Supprimer pour supprimer complètement l’enregistrement de l’Agent pour ce nœud dans cet environnement. Les données d’historique de surveillance qui ont été recueillies sur ce nœud sont également supprimées. Utilisez cette option dans les cas où vous acceptez de perdre l’historique. Par exemple, si vous prévoyez de pointer ce nœud vers un nouvel environnement, il peut être acceptable de supprimer les données historiques et de recommencer à zéro.

**Remarque :** dans l’interface Web du Serveur Web RMT, chaque nœud de Tableau Server est appelé **Serveur**. L’ensemble de Tableau Server constitue un environnement. Pour plus d’informations, voir [Concepts](https://help.tableau.com/current/server-linux/fr-fr/rmt-concepts.htm)

## Qui peut le faire ?

Pour effectuer des modifications de topologie, vous devez être à la fois un administrateur Tableau Server et un administrateur Resource Monitoring Tool.