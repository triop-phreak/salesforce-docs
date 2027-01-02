---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa47a70174ee3b83cbd26d6e707bd438196517dcf985275d2d0c46e772695d03
title: Configurer les connexions avec les extensions d’analytique
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/config_r_tabpy.md
canonical_url: https://help.tableau.com/current/online/fr-ca/config_r_tabpy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a76b51530d2e2a3355ef539a1f8bcbbf1602b5c78649dd592372ab8f82b39235
description: Configure analytics extension connections for R, Python, and Einstein Discovery in Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Configurer les connexions avec les extensions d’analytique

Les extensions d’analytiques vous permettent d’étendre les calculs dynamiques Tableau dans un classeur avec des langages tels que R et Python, avec Einstein Discovery, ainsi qu’avec d’autres outils et plateformes. Ces points de terminaison de paramètres vous permettent de configurer des extensions d’analytiques sur votre site dans Tableau Cloud. Pour plus d’informations, consultez [API Extensions d’analytiques](https://tableau.github.io/analytics-extensions-api/).

Pour plus d’informations sur les scénarios utilisateur et la configuration de connexions analytiques dans Tableau Desktop ou pour la création Web, consultez [Transmettre des expressions avec les extensions d’analytiques](https://help.tableau.com/current/pro/desktop/fr-ca/r_connection_manage.htm), dans l’_Aide de Tableau Desktop et de la création Web_.

**Remarque :** Depuis juin 2021, vous pouvez créer plusieurs connexions d’extensions d’analytiques pour un site, y compris plusieurs connexions pour le même type d’extension (vous êtes actuellement limité à une seule extension d’analytique Einstein Discovery pour chaque site). Pour plus de détails, consultez [Notes de version de Tableau Cloud](https://help.tableau.com/current/online/fr-ca/whatsnew_online.htm#2021-2-multiple-analytics-ext-per-TOLsite).

Cette rubrique décrit comment configurer des sites sur Tableau Cloud avec des extensions d’analytiques.

## Exigences de sécurité et configuration

Pour renforcer la sécurité, Tableau Cloud nécessite un canal chiffré et un accès authentifié aux services externes utilisés pour les extensions d’analytiques.

### Certificat

Le serveur exécutant le service externe pour les extensions d’analytiques doit être configuré avec un certificat TLS/SSL valide émis par une autorité de certification (AC) tierce de confiance. Tableau Cloud établira pas de connexion avec des serveurs externes configurés avec un certificat autosigné, un certificat d’un PKI privé ou un certificat qui n’est pas approuvé par une autorité de certification tierce reconnue.

### Configuration du pare-feu avec liste d’autorisations

De nombreuses entreprises déploient un pare-feu qui nécessite des exceptions basées sur des listes d’autorisations pour les hôtes connus en dehors du réseau. Dans ce scénario, vous devrez spécifier deux adresses IP Tableau Cloud à titre d’exceptions. Les adresses IP Tableau Cloud utilisées pour les connexions aux serveurs d’extensions d’analytique sont `44.224.205.196` et `44.230.200.109`.

## Configurer les paramètres des extensions d’analytiques

1. Connectez-vous à Tableau Cloud en tant qu’administrateur de site.
2. Cliquez sur Paramètres.
3. Dans la page Paramètres, cliquez sur l’onglet Extensions, puis faites défiler jusqu’à Extensions d’analytiques.
4. Sélectionnez Activer les extensions d’analytiques pour le site.
5. Cliquez sur Créer une nouvelle connexion.
6. Dans la boîte de dialogue Nouvelle connexion, cliquez sur le type de connexion que vous souhaitez ajouter, puis saisissez les paramètres de configuration de votre service analytique :
    
    ![Affichage de la nouvelle boîte de dialogue de connexion, avec quatre options pour les sélections de type de connexion : TabPy, Einstein Discovery, RServe et API d’extensions d’analytiques.](/tableau/current/fr-ca/online/fr-ca/Img/analytics-extension-site-cx-type.png)
7. Les options que vous devez configurer dépendent du type de connexion que vous choisissez :
    
    - Pour une connexion Einstein Discovery, cliquez sur Activer.
    - Pour les connexions API à TabPy, à Rserve et aux extensions d’analytiques, saisissez les informations suivantes :
        - Nom de connexion : spécifiez le type de serveur auquel vous vous connectez. RSERVE prend en charge les connexions vers R à l’aide du package Rserve. TABPY prend en charge les connexions à Python à l’aide de TabPy ou à d’autres extensions d’analytiques.
        - Nécessite SSL : sélectionnez cette option pour chiffrer la connexion au service d’analyses. Si vous spécifiez une URL `HTTPS` dans le champ Nom d’hôte, vous devez sélectionner cette option.
        - Nom d’hôte : spécifiez le nom de l’ordinateur ou l’URL où le service analytique est en cours d’exécution. Ce champ est sensible à la casse.
        - Port : spécifiez le port pour le service.
        - Connexion avec nom d’utilisateur et mot de passe : sélectionnez cette option pour spécifier le nom d’utilisateur et le mot de passe utilisés pour l’authentification sur le service d’analyses.
    
    **Important :** Depuis la version 2026.3.0, les nouvelles connexions Rserve utilisent par défaut HTTP au lieu de TCP.Les connexions Rserve via TCP pourront toujours être configurées et, si aucune date d’obsolescence n’est programmée actuellement pour les connexions TCP, elles _deviendront_ à terme obsolètes.
    
    Une fois obsolète, toutes les connexions à Rserve nécessiteront HTTP.Nous vous recommandons de migrer vos connexions TCP Rserve existantes vers HTTP avant l’obsolescence.Si vous le faites maintenant, aucune modification supplémentaire ne sera requise lorsque TCP Rserve sera totalement obsolète.Pour savoir comment faire passer une connexion Rserve existante de TCP à HTTP, consultez
8. Cliquez sur Enregistrer.

### Modifier ou supprimer une connexion aux extensions d’analytiques

Pour modifier ou supprimer une configuration, accédez à Extensions d’analytiques sous l’onglet Extensions de votre site.

![Modifier et supprimer les icônes en surbrillance dans les options des extensions d’analytiques.](/tableau/current/fr-ca/online/fr-ca/Img/analytics-extension-edit-delete.png)

Cliquez sur Modifier ou Supprimer et suivez les invites pour modifier la configuration.

## Erreurs de script

Tableau n’est pas en mesure de vérifier que les classeurs utilisant une extension d’analytique seront correctement rendus dans Tableau Cloud. Dans certains cas, il est possible qu’une bibliothèque statistique requise soit disponible sur l’ordinateur d’un utilisateur, mais pas sur l’instance d’extension d’analytique utilisée par Tableau Cloud.

Un avertissement s’affiche lorsque vous publiez un classeur s’il contient des vues qui utilisent une extension d’analytique.

Cette feuille de calcul contient des scripts de service externe inexploitables sur la plateforme cible en l’absence de connexion à un service externe configurée par l’administrateur.

## Autres articles de cette section