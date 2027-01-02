---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1147c0ec357782d5425982ada41a4f4e585105a4f28b9532c6557d6ac3631bd
title: Configurer les connexions avec les extensions analytiques
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/config_r_tabpy.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/config_r_tabpy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19644b99a6986dca1fd5620e4bf492213eb580cb8fb9bc03691cbacb8877e140
description: Configure analytics extension connections for R, Python, and Einstein Discovery in Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Configurer les connexions avec les extensions analytiques

Tableau prend en charge un ensemble de fonctions que vos utilisateurs peuvent utiliser pour transmettre des expressions à des extensions analytiques en vue d’une intégration avec R, Python et Einstein Discovery.

**Remarque** : vous pouvez utiliser des scripts R et Python pour effectuer des opérations de nettoyage complexes dans vos flux Tableau Prep, mais la configuration et les fonctionnalités prises en charge peuvent être différentes. Pour plus d’informations, consultez [Utiliser des scripts R et Python dans votre flux](https://help.tableau.com/current/prep/fr-fr/prep_scripts.htm) dans l’aide de Tableau Prep.

Cette rubrique décrit comment configurer des sites sur Tableau Server avec des extensions analytiques.

Dans la mesure où Tableau Server fournit un mécanisme d’authentification, il peut être plus sûr d’exposer la fonctionnalité d’extensions analytiques aux utilisateurs au moyen de Tableau Server plutôt que via Tableau Desktop.

Pour plus d’informations sur les scénarios utilisateur et la configuration de Tableau Desktop ou Tableau Cloud, consultez [Transmettre des expressions avec les extensions analytiques](https://help.tableau.com/current/pro/desktop/fr-fr/r_connection_manage.htm), dans l’_Aide de Tableau Desktop et de la création Web_.

Les étapes de configuration décrites dans cet article sont spécifiques aux classeurs. Pour plus d’informations sur l’utilisation des scripts R et Python pour incorporer des données de modélisation prédictive dans votre flux, consultez [Utiliser des scripts R et Python dans votre flux](https://help.tableau.com/current/prep/fr-fr/prep_scripts.htm) dans l’_aide de Tableau Prep_.

## SSL serveur

Pour configurer SSL pour les extensions analytiques, vous devez installer un certificat valide sur l’ordinateur exécutant Tableau Server. Le certificat doit être approuvé par l’ordinateur exécutant Tableau Server. Le champ Objet du certificat ou l’une des entrées SAN figurant dessus doit exactement correspondre à l’URI de la configuration de service d’extensions analytiques.

## Activer les extensions analytiques

Avant de configurer les extensions, vous devez activer les extensions analytiques à l’échelle du serveur.

1. [Se connecter à la zone d’administration de Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/sign_in_server_admin.htm).
    - Si vous n’avez qu’un seul site (par défaut) sur votre serveur, cliquez sur Paramètres, puis passez à l’Étape 2.
    - Si vous avez plusieurs sites sur votre serveur :
        1. Sous Tous les sites, cliquez sur Gérer tous les sites.
        2. Cliquez sur l’onglet Extensions.
2. Faites défiler jusqu’à Extensions analytiques, sélectionnez Activer les extensions analytiques, puis cliquez sur Enregistrer.
    
    ![Options des extensions analytiques affichées avec sélection de la case à cocher Activer les extensions analytiques.](/tableau/current/fr-fr/server-linux/fr-fr/Img/analytics-extension-server.png)

## Configurer les paramètres des extensions analytiques

1. [Se connecter à la zone d’administration de Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/sign_in_server_admin.htm).
2. Dans la page Paramètres, cliquez sur l’onglet Extensions, puis faites défiler jusqu’à Extensions analytiques. (Sur les déploiements multi-sites de Tableau Server, accédez au site où vous souhaitez configurer les extensions analytiques, puis cliquez sur Paramètres > Extensions.)
3. **Déploiements multi-sites uniquement** : vous devez activer les extensions analytiques sur chaque site. Sous Extensions analytiques, sélectionnez Activer les extensions analytiques pour le site.
4. Sous Extensions analytiques, cliquez sur Créer une nouvelle connexion.
5. Dans la boîte de dialogue Nouvelle connexion, cliquez sur le type de connexion que vous souhaitez ajouter, puis saisissez les paramètres de configuration de votre service analytique :
    
    ![Nouvelle boîte de dialogue de connexion affichée avec quatre options pour les sélections de type de connexion : TabPy, Einstein Discovery, RServe et API Extensions analytiques.](/tableau/current/fr-fr/server-linux/fr-fr/Img/analytics-extension-site-cx-type.png)
6. Les options que vous devez configurer dépendent du type de connexion que vous choisissez :
    
    - Pour une connexion Einstein Discovery, cliquez sur Activer.
    - Pour les connexions API à TabPy, à Rserve et aux extensions analytiques, entrez les informations suivantes :
        - Nom de connexion : (obligatoire) spécifiez le type de serveur auquel vous vous connectez. RSERVE prend en charge les connexions vers R à l’aide du package Rserve. TABPY prend en charge les connexions à Python à l’aide de TabPy ou à d’autres extensions analytiques.
        - Nécessite SSL (recommandé) : sélectionnez cette option pour chiffrer la connexion au service d’analyses. Si vous spécifiez une URL `HTTPS` dans le champ Nom d’hôte, vous devez sélectionner cette option.
        - Nom d’hôte : (obligatoire) spécifiez le nom de l’ordinateur ou l’URL où le service analytique est en cours d’exécution. Ce champ est sensible à la casse.
        - Port : (obligatoire) spécifiez le port pour le service.
        - Connexion avec nom d’utilisateur et mot de passe (recommandé) : sélectionnez cette option pour spécifier le nom d’utilisateur et le mot de passe utilisés pour l’authentification sur le service analytique.
    
    **Important :** à partir de la version 2026.3.0, les nouvelles connexions Rserve utilisent par défaut HTTP au lieu de TCP.Vous pouvez toujours configurer des connexions Rserve via TCP et, bien qu’aucune date d’obsolescence ne soit actuellement fixée pour les connexions TCP, celles-ci _finiront_ par devenir obsolètes
    
    et toutes les connexions à Rserve nécessiteront alors HTTP.Nous vous recommandons de migrer vos connexions Rserve TCP existantes vers HTTP avant leur obsolescence.Si vous le faites maintenant, vous n’aurez pas besoin d’apporter des modifications supplémentaires une fois que Rserve TCP sera complètement obsolète.Pour plus de détails sur la façon de basculer une connexion Rserve existante de TCP vers HTTP, consultez
7. Cliquez sur Créer.

### Modifier ou supprimer une connexion aux extensions analytiques

Pour modifier ou supprimer une configuration, accédez à Extensions analytiques sous l’onglet Extensions de votre site.

![Modifier et supprimer les icônes mises en surbrillance dans les options des extensions analytiques.](/tableau/current/fr-fr/server-linux/fr-fr/Img/analytics-extension-edit-delete.png)

Cliquez sur Modifier ou Supprimer et suivez les invites pour modifier la configuration.

## Exigence du client : chaîne intermédiaire de certificats pour le service externe Rserve

Vous devez installer une chaîne de certificats complète sur les ordinateurs de bureau Tableau Desktop (Windows et Mac) qui se connectent à une connexion externe Rserve via Tableau Server. Cette exigence est due à la manière dont Rserve gère la poignée de main sur les connexions sécurisées.

L’importation d’un certificat racine sur Tableau Desktop n’est pas suffisante. Toute la chaîne de certificats doit être importée sur l’ordinateur client.

## Erreurs de script

Tableau n’est pas en mesure de vérifier que les classeurs utilisant une extension analytiques seront correctement rendus dans Tableau Server. Dans certains cas, il est possible qu’une bibliothèque statistique requise soit disponible sur l’ordinateur d’un utilisateur, mais pas sur l’instance d’extension analytique utilisée par Tableau Server.

Un avertissement s’affiche lorsque vous publiez un classeur s’il contient des vues qui utilisent une extension analytique.

Cette feuille de calcul contient des scripts de service externe inexploitables sur la plate-forme cible en l’absence de connexion à un service externe configurée par l’administrateur.

## Déterminer l’utilisation des extensions analytiques

Depuis la version 2021.2, les configurations d’extensions d’analytiques sont mappées au niveau du classeur. Les administrateurs peuvent ainsi utiliser des vues personnalisées pour interroger le référentiel Tableau et déterminer quels classeurs utilisent quelles extensions, et selon quelle fréquence.

Pour cela, vous devez joindre la table des connexions du classeur aux tables qui indiquent l’utilisation du classeur. Pour plus d’informations sur la création et l’utilisation de vues administratives personnalisées, consultez [Collecter des données avec le référentiel Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/perf_collect_server_repo.htm) et [Créer des vues administratives personnalisées](https://help.tableau.com/current/server-linux/fr-fr/adminview_postgres.htm).

## Autres articles de cette section