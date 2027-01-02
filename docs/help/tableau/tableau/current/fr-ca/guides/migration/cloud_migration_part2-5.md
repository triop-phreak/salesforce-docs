---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b5b17336ab44bb916945a4128e66e057437753ebfa59b35675381440186142b
title: Migrer des connexions virtuelles
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/guides/migration/cloud_migration_part2-5.md
canonical_url: https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part2-5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 266117f12b49faae3a035a59430713e59d9dafa3a4a79983412596c5fc408844
description: Vous êtes dans le Guide de migration manuelle de Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Migrer des connexions virtuelles

Vous êtes dans le [Guide de migration manuelle de Tableau Cloud.](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm) Ce guide décrit comment migrer manuellement les déploiements Tableau Server avec moins de 100 utilisateurs vers Tableau Cloud.

Si votre organisation s'appuie sur des connexions virtuelles dans Tableau Server, vous devez les migrer avant de continuer. Si vous n’avez pas configuré de connexions virtuelles pour Tableau Server, ignorez cette procédure.

La migration des connexions virtuelles de Tableau Server vers Tableau Cloud s’effectue manuellement. Vous devez recréer la connexion virtuelle (ou la source de données publiée et la connexion virtuelle) sur votre site Tableau Cloud, remplacer la source de données de chaque classeur par la nouvelle connexion virtuelle, puis copier/coller toutes les formules de calcul de la source de données du classeur d’origine vers la source de données mise à jour.

**Étape 1 : Recréer et tester la connexion virtuelle sur Tableau Cloud**

Consultez [Créer une connexion virtuelle.](https://help.tableau.com/current/online/fr-ca/dm_vconn_create_conn.htm)

**Étape 2 : Recréer les sources de données publiées créées avec la connexion virtuelle**

Vous devrez recréer toutes les sources de données publiées qui utilisent les connexions virtuelles :

1. Suivez la procédure décrite sur [Utiliser une connexion virtuelle](https://help.tableau.com/current/online/fr-ca/dm_vconn_use.htm).
2. [Créer une source de données publiée](https://help.tableau.com/current/pro/desktop/fr-ca/publish_datasources.htm) dans Tableau Cloud afin qu’elle reflète exactement la source de données du serveur d’origine. Les détails suivants doivent correspondre :
    - Tous les champs de la source de données d’origine doivent exister dans la nouvelle source de données
    - Noms de champs : la casse doit également correspondre
    - La mesure et la dimension doivent être reportées du champ d’origine au nouveau champ
    - Paramètres par défaut des champs. Consultez [Modifier les paramètres par défaut des champs](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_fieldproperties.htm).
3. Notez si Tableau Bridge est requis pour la source de données.

**Étape 3 : Mettre à jour les classeurs pour remplacer les sources de données précédentes**

Exécutez la procédure suivante depuis Tableau Desktop pour chaque classeur que vous souhaitez migrer vers Tableau Cloud :

1. Connectez-vous à Tableau Server, accédez au classeur que vous souhaitez migrer, puis téléchargez le classeur.
2. Dans le classeur, sélectionnez **Fichier > Fermer**. Ne fermez pas Tableau Desktop.
3. Déconnectez-vous de Tableau Server : **Serveur > Connecté à http://exemple > Déconnexion**. Vous recevrez un avertissement concernant la déconnexion lorsque vous êtes connecté à Tableau Server. Cliquez sur **OK**.
4. Connectez-vous à Tableau Cloud : **Serveur > Se connecter > Tableau Cloud**.
5. Sur l’écran d’accueil de Tableau Desktop, sélectionnez le fichier du classeur pour l’ouvrir à nouveau.
    
    Vous recevrez deux messages d’erreur _Impossible de terminer l'action_. Fermez les messages d’erreur. Lorsque la feuille de calcul s’ouvre, elle affiche le message _Feuille de calcul non disponible_. Ne modifiez pas la connexion à partir du volet principal.
6. Si vous avez déjà créé une nouvelle source de données publiée, passez à l’étape 8. Sinon, mettez à jour la source de données en accédant à **Données > Nouvelle source de données.**
    
    - Accédez à la nouvelle connexion virtuelle que vous avez créée pour ce classeur, puis cliquez sur **Connexion**.
    - Ouvrez le classeur Tableau Server d’origine et copiez les formules. Collez les formules dans le classeur Cloud mis à jour.
7. Créez une nouvelle source de données qui correspond exactement à la source de données précédente. Les noms de champs doivent correspondre exactement.
8. Remplacez la source de données : Sous l’onglet Données, faites un clic droit sur la source de données que vous venez de créer, puis cliquez sur **Remplacer la source de données**. Dans **Remplacer la source de données**, précisez la source correcte dans le sélecteur de **remplacement**, puis cliquez sur **OK**.
9. Cliquez avec le bouton droit de la souris sur l’ancienne source de données, puis cliquez sur **Fermer**.
10. Pour publier les sources de données :
    - Séparément dans Tableau Cloud, sélectionnez **Publier>Source de données>Nom de la source de données**.
    - Dans le classeur, sélectionnez **Publier > Classeur**.

## Flux de migration

Ce guide est organisé selon un processus par étapes pour migrer vers Tableau Cloud :

1. [Planifier votre migration](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part1.htm)
2. [Créer et configurer un site Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part2.htm)
3. **Vous êtes dirigé(e) ici** : Migrer des connexions virtuelles
4. [Migrer des sources de données, des classeurs et des flux Tableau Prep vers Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part3.htm#clou)
5. [Recréer des programmations d’actualisation pour Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part4.htm)
6. [Configurer l’autorisation et l’accès au contenu pour les utilisateurs migrés](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part5.htm)
7. [Ajouter les utilisateurs restants à Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part6.htm)
8. [Liste de contrôle pour la migration de l’utilisateur final](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part7.htm)