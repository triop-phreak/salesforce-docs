---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b1ba7e015f11c43b2be6536b9e776856adc8892914f1cb4daac2c81f11a7a3c
title: Arrêter l’actualisation des données via le client Windows
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_bridge_window_unlink.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_bridge_window_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f15c3db9a5f91d24846fcf3fe896fff7e108144688910bb7b9be2cf4f1bee8a4
description: Stop refreshing data through the Tableau Bridge Windows client.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Arrêter l’actualisation des données via le client Windows

Cette rubrique décrit comment un propriétaire de source de données peut arrêter d’actualiser les données via le client Tableau Bridge Windows lors de l’exécution de programmations Bridge.

## Supprimer une source de données

Une façon d’empêcher un client d’actualiser une source de données qui utilise l’(ancienne) programmation Bridge consiste à supprimer la source de données du client.

1. Ouvrez la barre d’état système Windows et cliquez sur l’icône Bridge pour ouvrir le client.
2. Survolez le nom de la source de données et cliquez sur l’icône Supprimer à côté du nom de la source de données.

## Cesser d’utiliser Bridge de manière temporaire ou permanente

- Pour cesser d’utiliser un client et suspendre temporairement les mises à jour des sources de données effectuées par le client, ouvrez le client depuis la barre d’état système, et dans le menu des paramètres en haut à droite, sélectionnez Quitter.
    
    Lorsque vous sélectionnez Quitter, la liste des sources de données et leurs paramètres de connexion demeurent intacts.
- Pour arrêter un client et supprimer définitivement la liste des sources de données que le client lie à Tableau Cloud, faites un clic droit sur l’icône Bridge dans la barre d’état système, et sélectionnez Dissocier.
    
    ![L’option Dissocier supprime toutes les informations de données et arrête l’envoi d’actualisations à Tableau Cloud.](/tableau/current/fr-fr/online/fr-fr/Img/to_sync_unlink.png)
    
    La dissociation d’un client supprime également toutes les informations de connexion du client, y compris les identifiants enregistrés pour la base de données et les identifiants de compte Tableau Cloud.

### Effets de la fermeture de session et de la dissociation

Si vous quittez le client et que l’actualisation suivante se produit pendant que le client est temporairement arrêté, le propriétaire de la source de données verra une alerte dans Tableau Cloud et recevra une notification par e-mail.

Si vous dissociez un client, nous vous recommandons de supprimer les (anciennes) programmations Bridge exécutées par le client. Pour plus d’informations, consultez [Supprimer l’(ancienne) programmation Bridge après avoir dissocié un client](#Delete) ci-dessous.

### Supprimer l’(ancienne) programmation Bridge après avoir dissocié un client

Si vous dissociez un client, nous vous recommandons de supprimer les (anciennes) programmations d’actualisation Bridge exécutées par le client. Si une programmation n’est pas supprimée, l’actualisation tentera de s’exécuter comme prévu. Dans ce type de cas, vous pouvez recevoir des notifications d’échec de l’actualisation.

1. Connectez-vous à Tableau Cloud et accédez à la source de données.
2. Dans le volet Source de données, cliquez sur l’onglet **Actualisations d’extraits**.
3. Cochez la case à côté de la programmation, puis sélectionnez Actions > Supprimer.

## Supprimer définitivement un client d’un site

Vous pouvez supprimer définitivement un client d’un site. Le client ne sera alors plus visible lors de la configuration d’une (ancienne) programmation Bridge.

1. Connectez-vous à Tableau Cloud et accédez à la page Paramètres de votre compte.
2. Sous Clients connectés, cliquez sur Supprimer à côté du client que vous souhaitez supprimer définitivement du site.