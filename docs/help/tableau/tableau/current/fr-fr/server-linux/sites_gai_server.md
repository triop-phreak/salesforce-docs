---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6db05c04af3e32d1ac5353ed28ec897818b852ba4fa4841899a1d6c9ebc7cbfb
title: Activer IA dans Tableau pour votre site
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/sites_gai_server.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/sites_gai_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ed89b5037becb7f7d72f23101f0da43dc7a2d56bf3d881a8f4b97b7bfcb80dd
description: Turn on AI in Tableau for your Tableau Server site.
products:
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Activer l’IA dans votre site Tableau Server

_Pris en charge à partir de Tableau Server version 2025.3._

**Remarque** : une capacité supplémentaire pour les environnements basés sur les cœurs n’est pas nécessaire lors de l’utilisation de Tableau Agent dans Tableau Server.

Pour savoir comment configurer Tableau Agent pour votre site Tableau Cloud, consultez [Activer l’IA dans votre site Tableau Cloud](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm).

En tant qu’administrateur Tableau Server, vous pouvez configurer les capacités d’IA générative pour votre site.L’activation de la fonctionnalité IA dans Tableau permet aux utilisateurs d’interagir avec Tableau Agent dans la création Web, Tableau Prep et les tableaux de bord (à partir de la version 2026.3) pour simplifier l’analyse des données, créer des calculs et découvrir leur tableau de bord, obtenir des insights et poser des questions sur leurs données.

Depuis la version 2025.3, Tableau Server prend en charge la connexion directe aux modèles d’IA et depuis la version 2026.3, vous pouvez également acheminer des demandes via une passerelle personnalisée (bêta).

Pour plus d’informations sur l’utilisation de Tableau Agent, consultez les ressources suivantes :

- [Créer des vues et explorer les données avec Tableau Agent](https://help.tableau.com/current/pro/desktop/fr-fr/desktop_einstein.htm)
- [Créer des flux Tableau Prep avec Tableau Agent](https://help.tableau.com/current/prep/fr-fr/prep_einstein.htm)
- [Tableau Agent dans les tableaux de bord (bêta)](https://help.tableau.com/current/pro/desktop/fr-fr/dashboard_narratives_overview.htm)

## Considérations

Pour utiliser la fonctionnalité IA dans Tableau pour Tableau Server, vous devez vous connecter à votre propre fournisseur LLM et utiliser ce dernier.Lors de la configuration d’IA dans Tableau pour Tableau Server, tenez compte des points suivants :

### Données à caractère personnel et sécurité des données

Contrairement à Tableau Cloud, dans Tableau Server, la fonctionnalité IA dans Tableau se connecte directement depuis votre déploiement Tableau Server au fournisseur LLM sélectionné ou via une passerelle personnalisée (à partir de la version 2026.3).Vos demandes n’utilisent pas la couche de confiance Einstein ni ses fonctionnalités de gouvernance des données associées, y compris le masquage intégré des données à caractère personnel.Tableau envoie votre question d’utilisateur ainsi qu’un petit échantillon aléatoire de valeurs par champ à votre compte de fournisseur LLM.Pour plus d’informations, consultez [IA dans Tableau et la confiance](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust.htm).

### Facturation

Lorsque vous vous connectez à Tableau Agent dans Tableau Server, vous utilisez votre propre instance de fournisseur LLM.Étant donné que vos données passent par cette connexion dédiée, vos demandes ne transitent pas par la couche de confiance Einstein et n’entraînent aucune facturation associée.Votre utilisation sera facturée directement, conformément à votre contrat de fournisseur LLM spécifique.

### Conformité d’entreprise

Au lieu de vous connecter directement à votre fournisseur LLM, à compter de Tableau Server version 2026.3, vous pouvez configurer une passerelle personnalisée (bêta).Cela vous permet d’acheminer le trafic d’IA vers le modèle de votre choix et d’appliquer des stratégies telles que la journalisation personnalisée, la limitation de débit et les stratégies réseau zéro confiance.

Pour prendre en charge le suivi et l’audit de l’utilisation, Tableau envoie l’identité de l’utilisateur demandeur à votre passerelle sous forme d’en-têtes HTTP personnalisés à chaque demande `/chat/completions` et `/embeddings`. Vous pouvez ainsi mesurer l’utilisation et la population d’utilisateurs actifs directement à partir de ce que la passerelle reçoit, sans vous baser sur les journaux de Tableau Server.

**Remarque** : l’identité est reportée dans les en-têtes de la demande, et non dans son corps.Dans cette version bêta, le corps de la demande utilise une spécification d’API personnalisée qui n’a pas de champ utilisateur.Agrégez vos journaux sur les en-têtes, et non sur la charge utile.

Pour la version bêta, vous devrez ajouter une passerelle intermédiaire conforme aux caractéristiques de l’API bêta afin que votre passerelle LLM puisse consommer les demandes de Tableau Agent.Pour plus d’informations, consultez [https://github.com/tableau/rest-api-samples/tree/master/llm-open-connector-beta](https://github.com/tableau/rest-api-samples/tree/master/llm-open-connector-beta).

Tableau inclut les en-têtes de demande d’identité utilisateur suivants :

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><b>En-tête de demande</b></td><td><b>Description</b></td></tr><tr><td><code>Tableau-User</code></td><td>Nom d’affichage de l’utilisateur</td></tr><tr><td><code>Tableau-UserEmail</code></td><td>Adresse e-mail de l’utilisateur</td></tr><tr><td>T<code>ableau-SiteName</code></td><td>Nom du site Tableau</td></tr><tr><td><code>Tableau-LLMModel</code></td><td>Modèle invoqué</td></tr></tbody></table>

**Recherche au mieux** : le suivi nécessite une recherche réussie.Par exemple, `Tableau-UserEmail` correspond à une recherche dite « au mieux ».Si cet en-tête n’est pas présent et est omis en fonction de la configuration de votre serveur, la recherche échoue, mais la demande réussit.Pour obtenir un suivi précis, créez vos statistiques d’utilisation/d’utilisateur actif en utilisant un en-tête toujours présent, tel que `Tableau-User`.

## Conditions préalables pour l’activation de l’IA dans Tableau Serveur

Pour configurer et activer Tableau Agent pour Tableau Server, vous aurez besoin des éléments suivants :

- Un rôle d’administrateur Tableau Server.Le paramètre de site IA dans Tableau est spécifique au site et, lorsqu’il est activé, permet à tous les utilisateurs ayant accès à ce site d’utiliser la fonctionnalité d’IA.
- Compte de fournisseur LLM actif ou point de terminaison de passerelle personnalisée.Selon notre méthode d’authentification, un déploiement actif avec des clés API, des URL de point de terminaison ou des informations d’identification OAuth
- Votre clé d’API.Vous en aurez besoin pour connecter Tableau Server à votre fournisseur OpenAI, votre fournisseur Azure OpenAI LLM ou à votre passerelle personnalisée lorsque vous utilisez le mode d’authentification par clé d’API.Nous vous recommandons de suivre les meilleures pratiques de sécurité standard et de procéder à une rotation régulière de la clé d’API.
- Si vous utilisez Azure OpenAI, un modèle déployé de conversation/d’exécution et d’intégrations dans Azure.
- Les modèles LLM que vous souhaitez que Tableau Agent utilise pour effectuer des tâches telles que la compréhension des demandes des utilisateurs et le renvoi de résultats pertinents.À partir de la version 2026.3, si vous utilisez une connexion directe OpenAI, vous pouvez accepter les paramètres par défaut suggérés.Vous pouvez également sélectionner vos propres modèles.Si vous utilisez Azure OpenAI ou une connexion de passerelle personnalisée, vous devrez sélectionner vos modèles.
    
    Tableau recommande les modèles suivants pour optimiser les résultats :
    
    - Comprendre les demandes des utilisateurs (modèle de tâche de petite taille/rapide) : gpt-4o-mini ou ultérieur
    - Effectuer des tâches analytiques (raisonnement complexe ou modèle de grande taille) : gpt-4o ou ultérieur ou Claude Sonnet 4.6 ou ultérieur
    - Traiter le contexte des données (modèle d’intégration) : text-embedding-3-small ou modèle d’intégration de petite taille similaire pris en charge par votre fournisseur LLM.
- Si vous utilisez un proxy de transfert avec Tableau Server, vous devez le configurer pour la communication avec le LLM.Pour plus d’informations, consultez [Configurer un proxy de transfert](#configure_fwd_proxy).

## Connexions prises en charge

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><b>Type de connexion</b></td><td><b>Hôte/fournisseur pris en charge</b></td><td><b>Modes d’authentification pris en charge</b></td></tr><tr><td><b>OpenAI</b></td><td>API OpenAI</td><td>Clé d’API</td></tr><tr><td><b>Azure OpenAI</b> (Tableau Server version 2026.2 et versions ultérieures)</td><td>Microsoft Azure OpenAI Service</td><td>Clé d’API</td></tr><tr><td><b>Passerelle personnalisée</b> (Tableau Server version 2026.3 et versions ultérieures)</td><td>N’importe quel modèle</td><td>Aucune authentification, clé d’API, OAuth</td></tr></tbody></table>

## Fonctionnalités disponibles

Les fonctionnalités suivantes d’IA dans Tableau sont disponibles dans Tableau Server :

- Tableau en mode Création Web : crée des visualisations ou exécute des tâches pour vous en utilisant une UI conversationnelle : permet aux utilisateurs d’explorer les données, de créer des visualisations et des calculs et de découvrir des insights avec l’aide de Tableau Agent dans la création Web Tableau Server et dans Tableau Desktop (à partir de la version 2025.3).Pour plus d’informations sur Tableau Agent, consultez [Explorer vos données avec Tableau Agent](https://help.tableau.com/current/online/fr-fr/web_author_einstein.htm).
- Tableau Agent dans les tableaux de bord (bêta) : requiert Tableau Server+.Non disponible si vous utilisez une passerelle personnalisée avec l’authentification OAuth.Vous devez d’abord accepter la version bêta pour activer cette fonctionnalité.Autorisez les consommateurs et les auteurs de tableaux de bord à obtenir rapidement une vue d’ensemble de leur tableau de bord ou des insights sur les visualisations de leur tableau de bord.Ils peuvent également poser des questions sur leurs données à l’aide de la fonctionnalité Q&R de tableau de bord.En tant qu’auteur de tableau de bord, vous pouvez activer ou désactiver chaque fonctionnalité au niveau du tableau de bord.Vous pouvez également configurer les insights de tableau de bord de manière à inclure ou exclure certaines feuilles de calcul, ou à vous concentrer uniquement sur certains types d’insights.Pour plus d’informations, consultez [Tableau Agent dans les tableaux de bord (bêta)](https://help.tableau.com/current/pro/desktop/fr-fr/dashboard_narratives_overview.htm).
    
    **Remarque** : Tableau Agent dans les tableaux de bord nécessite que les utilisateurs disposent des autorisations Accès à l’IA et Requête sur les données complètes pour tous les classeurs où ils souhaitent utiliser Tableau Agent.L’autorisation Requête sur les données complètes garantit que Tableau Agent a accès aux données sous-jacentes nécessaires à son fonctionnement.Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/online/fr-fr/permissions.htm#DashboardAgent).
- Tableau Agent dans Tableau Prep : suggère des étapes de nettoyage et de transformation de vos données : permet aux utilisateurs de nettoyer leurs données, de créer des champs calculés et de concevoir des flux avec l’aide de Tableau Agent.Cette fonctionnalité est disponible dans la création Web Tableau Prep dans Tableau Server et dans Tableau Prep Builder (à partir de la version 2025.3).Pour plus d’informations sur Tableau Agent dans Tableau Prep, consultez [Créer des flux Tableau Prep avec Tableau Agent](https://help.tableau.com/current/prep/fr-fr/prep_einstein.htm).

## Configurer IA dans Tableau

Les étapes de configuration d’IA dans Tableau et les informations que vous devez saisir diffèrent selon le fournisseur LLM que vous sélectionnez.La configuration d’un fournisseur LLM différent par site est prise en charge.

### Étape 1 : Connexion à votre fournisseur LLM ou à une passerelle personnalisée

1. Connectez-vous à Tableau Server en tant qu’administrateur de serveur.
2. Sur le site où vous souhaitez activer les fonctionnalités d’IA générative, sélectionnez Paramètres.
3. Sous IA dans Tableau, cliquez sur Connexion.
    
    ![Paramètre du site Tableau Server pour la connexion à un fournisseur LLM.](/tableau/current/fr-fr/server-linux/fr-fr/Img/tab_gai_server_connect_264.png)
4. Dans la boîte de dialogue Connexion au LLM, sélectionnez votre fournisseur dans la liste déroulante du fournisseur LLM.
    
    ![La boîte de dialogue Connexion au LLM dans Tableau Server affichant les options du fournisseur du modèle LLM.](/tableau/current/fr-fr/server-linux/fr-fr/Img/tab_gai_server_connect_dropdown_264.png)
5. Selon votre sélection, procédez comme suit :
    
    - OpenAI : entrez votre Clé d’API.
    - Azure OpenAI : entrez votre Clé d’API et Nom de la ressource.
        
        **Remarque** : vous trouverez le nom de votre ressource dans votre portail Azure OpenAI, dans l’URL de votre point de terminaison Azure OpenAI.Par exemple, si votre URL est « https://acme-jsmith.openai.azure.com/ », votre nom de ressource est « acme-jsmith ».Pour une aide à la résolution des problèmes, consultez [Résolution des problèmes d’intégration Azure OpenAI](#Troubleshoot).
    - Passerelle personnalisée (bêta) : acceptez la décharge de responsabilité pour activer la version bêta.
        
        - Saisissez l’URL de passerelle personnalisée (par exemple : https://gateway.example.com/v1).
            
            **Remarque** : assurez-vous d’utiliser la version correcte de l’URL de votre passerelle personnalisée.
        - Sélectionnez le Mode d’authentification :
            
            - Aucune authentification : sélectionnez ce mode lorsque la passerelle est sécurisée via des règles de réseau interne (par exemple, liste d’adresses IP autorisées ou périmètre VPC/VPN).
            - Clé d’API : entrez le jeton/la clé requis(e) par votre passerelle API interne.
            - OAuth : fournissez les détails client OAuth requis :
                
                - ID client et secret client : identifiants d’application générés par votre fournisseur d’identité.
                - URL de redirection : point de terminaison de rappel requis par Tableau Server.Entrez une URL valide se terminant par `/auth/add_oauth_token` (exemple : `https://<your-server-name>/auth/add_oauth_token`).Si vous utilisez HTTP au lieu de HTTPS, le nom de domaine doit être `localhost`.
                - Fichier de configuration OAuth : téléchargez un fichier de configuration XML personnalisé configuré pour votre IdP.Pour plus d’informations, consultez [Éléments XML](https://tableau.github.io/connector-plugin-sdk/docs/oauth#xml-elements) dans le SDK Tableau Metadata.
6. Cliquez sur Connexion.

### Étape 2 : Configuration des paramètres du modèle

Si vous utilisez OpenAI, sélectionnez les modèles recommandés (sélectionnés par défaut), puis cliquez sur Appliquer.Tableau recommande ces modèles pour des performances optimales.Les modèles sont automatiquement mis à jour chaque fois que Tableau modifie le modèle recommandé.

Si vous utilisez Azure OpenAI ou une passerelle personnalisée, vous devrez sélectionner vos modèles.Pour Azure OpenAI, vous devez d’abord déployer et nommer les modèles que vous sélectionnez.Le nom que vous utilisez pour le modèle déployé est le même nom que vous saisirez dans les champs du modèle.Vous pouvez ensuite entrer ce nom dans le champ.

Vous devez également gérer les modèles sélectionnés manuellement et mettre à jour le paramètre lorsque les modèles ne sont plus pris en charge pour éviter que les utilisateurs perdent l’accès à Tableau Agent.

1. Cliquez sur Modifier les modèles.
2. Dans la boîte de dialogue Paramètres du modèle, sélectionnez ou saisissez les ID de modèle spécifiques fournis par votre hôte ou votre passerelle LLM :
    
    - Comprendre les demandes des utilisateurs : sélectionnez ou entrez l’ID du petit modèle (par exemple, gpt-4o-mini ou ultérieur).
    - Créer des visualisations, des champs calculés et des flux : sélectionnez ou saisissez l’ID du modèle de raisonnement principal (par exemple, gpt-4o ou claude Sonnet 4.6).
    - Traiter le contexte des données : sélectionnez ou entrez l’ID du modèle d’intégration (par exemple, text-embedding-3-small).
        
        ![Boîte de dialogue des paramètres du modèle pour Tableau Server.](/tableau/current/fr-fr/server-linux/fr-fr/Img/tab_gai_server_models_264.png)
3. Cliquez sur Appliquer.

### Étape 3 : Activation des fonctionnalités d’IA pour les utilisateurs

**Remarque** : Tableau Agent dans les tableaux de bord nécessite Tableau Server version 2026.3 ou ultérieure, Tableau Server+ et n’est pas disponible si vous utilisez une passerelle personnalisée avec l’authentification OAuth.

1. Sous Paramètres d’IA par fonctionnalité, cliquez sur Activer pour chaque fonctionnalité que vous souhaitez mettre à la disposition des utilisateurs de ce site (Tableau Agent dans la création Web, Tableau Agent dans Tableau Prep, Tableau Agent dans les tableaux de bord (bêta)).
2. Cliquez sur Enregistrer en haut ou en bas de la page Paramètres.
    
    ![Configuration du site IA dans Tableau pour Tableau Server.](/tableau/current/fr-fr/server-linux/fr-fr/Img/tab_gai_server_AI_site_setting_264.png)

## Expérience d’authentification de l’utilisateur final (passerelles OAuth)

Lorsqu’une passerelle personnalisée est configurée à l’aide d’OAuth, les utilisateurs finaux accédant à Tableau Agent sont invités à se connecter à la passerelle LLM et à autoriser l’accès à Tableau Agent.

1. Lors de l’ouverture de Tableau Agent dans un classeur ou une session de création, après que vous avez saisi une question, le volet de l’agent affiche Connexion à la passerelle LLM.
2. Cliquer sur Connexion ouvre l’écran de connexion OAuth/ Fournisseur d’identité de votre organisation dans une fenêtre de navigateur séparée.
3. Une fois authentifié, l’utilisateur est redirigé vers Tableau et peut interagir avec Tableau Agent.

## Configurer un proxy de transfert

Si Tableau Server est configuré pour utiliser un proxy de transfert pour se connecter à Internet, vous pouvez configurer Tableau Server de manière à utiliser les paramètres d’hôte et de port proxy pour contacter le LLM.

Utilisez la commande [tsm configuration set](https://help.tableau.com/current/server/fr-fr/cli_configuration_tsm.htm#TSMSet) pour effectuer les modifications.

- Pour les hôtes proxy HTTPS, utilisez les paires clé-valeur suivantes :
    
    `-k tomcat.https.proxyHost -v host.domain`
    
    `-k tomcat.https.proxyPort -v port_number`
    
    Par exemple, si votre serveur proxy est https://proxy.example.lan:8443, puis exécutez les commandes suivantes :
    
    `tsm configuration set -k tomcat.https.proxyHost -v proxy.example.lan`
    
    `tsm configuration set -k tomcat.https.proxyPort -v 8443`
    
    `tsm pending-changes apply`
    
    Ceci redémarre Tableau Server.Gardez ces points à l’esprit lorsque vous configurez votre environnement de production.
- Pour les hôtes proxy HTTP, utilisez les paires clé-valeur suivantes :
    
    `-k tomcat.http.proxyHost -v host.domain`
    
    `-k tomcat.http.proxyPort -v port_number`
    
    Après avoir défini ces clés, exécutez
    
    `tsm pending-changes apply`
    
    Ceci redémarre Tableau Server.Gardez ces points à l’esprit lorsque vous configurez votre environnement de production.

## Résolution des problèmes d’intégration Azure OpenAI

Si vous rencontrez des erreurs lors de la configuration ou de la connexion à Azure OpenAI pour Tableau Agent, utilisez les étapes suivantes pour tester l’accès au réseau, vérifier les noms de déploiement et résoudre les codes d’erreur d’API courants.

### Vérification de la connectivité réseau et de l’accès à l’API

Exécutez des commandes curl directement depuis un terminal ou une invite de commande sur l’ordinateur hôte de Tableau Server pour vérifier que les stratégies de sécurité réseau, les serveurs proxy et les certificats autorisent les communications sortantes vers Azure.

#### Test de la découverte de modèles

Utilisez la commande curl suivante pour vérifier que Tableau Server peut accéder au point de terminaison de votre ressource Azure et lister les modèles :

**Remarque** : vous trouverez le nom de votre ressource dans votre portail Azure OpenAI, dans l’URL de votre point de terminaison Azure OpenAI.Par exemple, si votre URL est « https://acme-jsmith.openai.azure.com/ », votre nom de ressource est « acme-jsmith ».

**Windows**

Commande Powershell :

$env:RESOURCE\_NAME ="<RESOURCE\_NAME>"
$env:API\_KEY ="<YOUR\_API\_KEY>"

curl.exe -sS -i "https://$env:RESOURCE\_NAME.openai.azure.com/openai/v1/models"\`
-H "api-key: $env:API\_KEY" 

**MacOS**

curl -sS -i
"https://<RESOURCE\_NAME>.openai.azure.com/openai/v1/models" \\
	-H "api-key: <YOUR\_API\_KEY>"

#### Test des complétions de conversation (inférence)

Utilisez la commande curl suivante pour vérifier que votre déploiement spécifique peut générer des réponses :

**Windows**

Commande PowerShell :

$env:RESOURCE\_NAME ="<RESOURCE\_NAME>"
$env:API\_KEY ="<YOUR\_API\_KEY>"
$env:DEPLOYMENT\_NAME ="<DEPLOYMENT\_NAME>

curl.exe -sS -i -X POST
"https://$env:RESOURCE\_NAME.openai.azure.com/openai/v1/chat/completions" \`
-H "Content-Type: application/json" \`
-H "api-key: $env:API\_KEY"	\`		
--% -d "{\\"model\\": \\"%DEPLOYMENT\_NAME%\\", \\"messages\\": \[{\\"role\\": \\"user\\", \\"content\\": \\"Test connection\\"}\], \\"max\_completion\_tokens\\": 100}"

**MacOS**

curl -sS -i -X POST
"https://<RESOURCE\_NAME>.openai.azure.com/openai/v1/chat/completions" \\
	-H "Content-Type: application/json" \\
	-H "api-key: <YOUR\_API\_KEY>" \\
	-d '{
		"model": "<DEPLOYMENT\_NAME>",
		"messages: \[
		  {"role": "user", "content": "Test connection"}
		\],
		"max\_completion\_tokens": 100
	  }'

### Vérifier le nom du déploiement par rapport au nom du modèle de base

Une erreur de configuration courante consiste à saisir le nom du modèle de base (par exemple, gpt-4o) dans les paramètres du site Tableau au lieu du nom du déploiement Azure personnalisé (par exemple, tableau-gpt-4o).

- **Nom du modèle de base** : le modèle LLM sous-jacent fourni par OpenAI (par exemple gpt-4o, text-embedding-3-large).
- **Nom du déploiement Azure** : l’alias personnalisé attribué au modèle lors de sa création dans Azure OpenAI Studio ou Azure AI Foundry.

> [!IMPORTANT]
> 
>  : saisissez toujours le nom exact du déploiement dans les paramètres du site Tableau pour les modèles de conversation et d’intégration.Vérifiez que la version du modèle affectée au déploiement est prise en charge par Tableau Server.

### Codes d’erreur courants et solutions

Trouvez des solutions aux erreurs courantes.

- **HTTP 500 / UNKNOWN\_ERROR** : impossible de récupérer les modèles
    
    - **Cause probable** : problème d’accès au réseau, point de terminaison mal configuré ou blocage de certificat sur l’ordinateur hôte.
    - **Action** : exécutez la commande curl décrite dans la section [Test de la découverte de modèles](#Test_model_discovery) depuis l’hôte Tableau Server.Vérifiez les paramètres de proxy/pare-feu et inspectez la sortie tsm et les journaux backend du serveur.
        
        **Ressources supplémentaires** :
        
        - [tsm security](https://help.tableau.com/current/server/fr-fr/cli_security_tsm.htm)
        - [Service d’exploration de contenu Tableau Server](https://help.tableau.com/current/server/fr-fr/server_process_content-exploration.htm)
- **HTTP 404** : DeploymentNotFound
    
    - **Cause probable** : le nom du déploiement fourni dans les paramètres n’existe pas dans votre ressource Azure.
    - **Action** : vérifiez que vous utilisez le nom de déploiement Azure personnalisé (par exemple : tableau-gpt-4o) plutôt que le nom du modèle de base (par exemple : gpt-4o).
- **HTTP 401 / 403** : Non autorisé / Interdit
    
    - **Cause probable** : la clé d’API n’est pas valide ou les autorisations de rôle Azure RBAC sont manquantes.
    - **Action** : vérifiez la clé d’API dans les Paramètres du site Tableau Server.Assurez-vous que la clé ou l’identité gérée dispose d’autorisations actives pour la ressource Azure OpenAI.