---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08b4c10012c113a3ad2fed9d7241a18ce1dcb8f5382feca9185627792ea628a7
title: Configurer l’application Pulse pour Salesforce
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/pulse_salesforce.md
canonical_url: https://help.tableau.com/current/online/fr-fr/pulse_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: edb910b754eb7fe6c570c53205788a3084cf029b4326f90aa8f09924b6ab8dff
description: Set up the Pulse for Salesforce app to surface metrics in Salesforce.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Configurer l’application Pulse pour Salesforce

> [!IMPORTANT]
> 
> **Important :** depuis le 1er août 2025, Pulse pour Salesforce n’est plus disponible pour les ventes de nouveaux produits. Les fonctionnalités de Pulse pour Salesforce ne sont disponibles que si vous aviez déjà acheté l’application. [Tableau Next](https://www.tableau.com/fr-fr/products/tableau-next) permet à votre entreprise d’accéder aux agents analytiques entièrement intégrés à la plate-forme Salesforce, y compris de nombreuses fonctionnalités essentielles de Pulse pour Salesforce, telles que les résumés de métriques.

L’application Pulse pour Salesforce intègre Tableau Pulse à vos données Salesforce. Elle permet à vos utilisateurs d’explorer les métriques sur leurs données et d’obtenir des insights directement dans Salesforce. Pour plus d’informations sur Tableau Pulse, consultez [À propos de Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_about.htm).

L’application automatise le processus de connexion de Tableau à Salesforce. Pour configurer l’application, vous devez suivre les étapes à la fois dans votre organisation Salesforce et sur votre site Tableau. Une fois la connexion établie entre Salesforce et Tableau, l’application prépare vos données, puis crée des métriques pour les ventes, les opportunités, etc. Les utilisateurs affectés à l’ensemble d’autorisations approprié peuvent accéder à ces métriques intégrées dans Salesforce.

## Prérequis complets pour Tableau Cloud

### Configurer votre site Tableau Cloud

1. Suivez les instructions fournies dans l’e-mail d’activation de Tableau Cloud pour créer un site.
2. Copiez le nom du site et son URL, et collez-les dans un endroit sûr. Vous en aurez besoin pour configurer l’application Pulse pour Salesforce.

### Configurer le type d’authentification auprès de Salesforce

1. Depuis le panneau de navigation de votre site Tableau, sélectionnez Paramètres.
2. Sélectionnez l’onglet Authentification.
3. Sous Types d’authentification, sélectionnez Activer une méthode d’authentification supplémentaire.
4. Pour Authentification, sélectionnez Salesforce.
5. Sous Type d’authentification par défaut pour les vues intégrées, sélectionnez Salesforce.

Vous pouvez utiliser l’application Salesforce Authenticator pour l’authentification multifacteur. Pour plus d’informations, consultez [Authentification multifacteur et Tableau Cloud](https://help.tableau.com/current/online/fr-fr/to_security_mfa.htm).

### Activer Tableau Pulse et IA dans Tableau

Assurez-vous que les paramètres de site pour Tableau Pulse et IA dans Tableau sont activés pour votre site Tableau.

1. Activez Tableau Pulse. Consultez [Déployer Tableau Pulse pour votre site](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#site-setting).
2. Activez IA dans Tableau. Consultez [IA dans Tableau pour Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#tableau-ai).

### Créer un jeton d’accès personnel

1. Pour activer le paramètre de jeton d’accès personnel pour votre site Tableau, accédez aux paramètres du site et suivez les instructions de la section [Paramètres du site pour les jetons d’accès personnels](https://help.tableau.com/current/online/fr-fr/security_personal_access_tokens.htm#Site).
2. Pour créer un jeton, accédez aux paramètres de votre compte et suivez les instructions de la section [Créer un jeton d’accès personnel](https://help.tableau.com/current/pro/desktop/fr-fr/useract.htm#Create).
3. Copiez le nom du jeton et le secret, et collez-les dans un endroit sûr. Vous en aurez besoin pour configurer l’application Pulse pour Salesforce.

### Créer une application connectée

Une application connectée permet d’intégrer des métriques Tableau Pulse dans Salesforce en toute transparence. Pour plus d’informations sur les applications connectées, consultez [Configurer les applications connectées avec l’approbation directe](https://help.tableau.com/current/online/fr-fr/connected_apps_direct.htm).

1. Depuis le volet de navigation, Paramètres.
2. Sélectionnez l’onglet Applications connectées.
3. Sélectionnez Nouvelle application connectée > Approbation directe.
4. Pour le nom de l’application connectée, entrez un nom descriptif.
5. Pour le niveau d’accès, sélectionnez Tous les projets.
6. Pour la liste d’autorisations de domaine, sélectionnez Tous les domaines.
7. Sélectionnez Créer.
8. Sélectionnez Générer un nouveau secret.
9. Copiez l’ID du secret, la valeur du secret (sélectionnez l’icône en forme d’œil pour révéler la valeur) et l’ID client, et collez-les dans un endroit sûr. Vous en aurez besoin pour configurer l’application Pulse pour Salesforce.

## Installer le package d’application dans Salesforce

L’application Pulse pour Salesforce est un package géré que vous installez dans votre organisation Salesforce.

1. Une fois connecté à votre organisation Salesforce en tant qu’administrateur Salesforce, ouvrez le package Pulse pour Salesforce. Le lien vers ce package vous a été envoyé lorsque vous avez acheté l’application Pulse pour Salesforce.
2. Sélectionnez Installation réservée aux administrateurs.
3. Sélectionnez Installer.
4. Dans la boîte de dialogue Approuver l’accès tiers, sélectionnez Oui, autoriser l’accès à ces sites Web tiers.
5. Sélectionnez Continuer. L’assistant d’installation Pulse est installé dans votre organisation.

> [!IMPORTANT]
> 
> **Important :** si le paramètre de langue de votre compte administrateur Salesforce est défini sur une langue autre que l’anglais, vous devez temporairement modifier votre paramètre de langue personnelle sur l’anglais pour installer l’application. Pour savoir comment procéder, consultez [Changer la langue dans Salesforce](https://help.salesforce.com/s/articleView?id=000385317&type=1). Après avoir configuré l’application, modifiez le paramètre de langue sur votre langue préférée.

## Prérequis complets pour Salesforce

### Affecter des utilisateurs à l’ensemble d’autorisations

**Conseil :** lors de la configuration de l’application, pensez à limiter l’ensemble d’autorisations à un petit nombre d’utilisateurs. Une fois la personnalisation de l’application terminée, accordez l’accès au reste de vos utilisateurs, puis resynchronisez l’application. Pour plus d’informations, consultez [Synchroniser l’accès à l’application Tableau Pulse](#sync-access).

Si vous devez implémenter une sécurité au niveau des lignes pour protéger vos données, ajoutez uniquement les administrateurs à l’ensemble d’autorisations lors de la configuration. Le contrôle d’accès Salesforce n’est pas transféré à Tableau Cloud. Ainsi, les utilisateurs que vous ajoutez ont accès à toutes les données des métriques jusqu’à ce que vous implémentiez des mesures de sécurité supplémentaires.

L’application Pulse crée un ensemble d’autorisations appelé « Pulse for Sales Cloud » dans Salesforce. Attribuez l’ensemble d’autorisations aux utilisateurs qui doivent avoir accès à l’application. Pour savoir comment procéder, consultez [Gestion de l’attribution d’ensembles d’autorisations](https://help.salesforce.com/s/articleView?id=sf.perm_sets_manage_assignments.htm&type=5).

Les utilisateurs que vous ajoutez à cet ensemble d’autorisations ont accès à l’application Tableau Pulse lorsque vous synchronisez l’application. Au minimum, ajoutez-vous à l’ensemble d’autorisations.

### Ajouter Tableau comme URL de site distant

1. Visitez votre site Tableau pour identifier l’URL correcte. Votre URL devrait se présenter comme suit : `https://us-west-2a.online.tableau.com/#/site/my-site/home`. Vous ajouterez la partie de l’URL qui commence par https et se termine par .com, par exemple : `https://us-west-2a.online.tableau.com`
2. Accédez à votre page de configuration de Salesforce.
3. Dans la case Recherche rapide, saisissez `Remote Site Settings`, puis sélectionnez Paramètres de site distant. Pour plus d’informations, consultez [Configuration des paramètres de site distant](https://help.salesforce.com/s/articleView?id=sf.configuring_remoteproxy.htm&type=5).
4. Pour Nom du site distant, entrez un nom descriptif.
5. Pour URL du site distant, entrez l’URL que vous avez identifiée à l’étape 1.
6. Pour Désactiver la sécurité de protocole, ne cochez pas la case.
7. Pour Actif, laissez la case cochée.
8. Sélectionnez Enregistrer.

### Ajouter Tableau comme URL de confiance des redirections

1. Accédez à votre page de configuration de Salesforce.
2. Dans la case Recherche rapide, saisissez `Trusted URLs for Redirects`, puis sélectionnez URL de confiance des redirections. Pour plus d’informations, consultez [Gestion des redirections vers des URL approuvées](https://help.salesforce.com/s/articleView?id=sf.security_external_redirects.htm&type=5).
3. Sélectionnez Nouveau.
4. Saisissez la même URL que celle que vous avez ajoutée en tant que site distant.
5. Sélectionnez Enregistrer.

## Configurer l’application Pulse pour Salesforce

Avant de configurer l’application, vous devez installer le package géré pour l’application dans votre organisation Salesforce. Si vous n’avez pas encore installé le package, consultez [Installer le package d’application dans Salesforce](#install).

**Remarque :** l’assistant d’installation Pulse est disponible dans les langues prises en charge par Tableau. Pour la liste actuelle des langues, voir [Spécifications techniques de Tableau Cloud](https://www.tableau.com/fr-fr/products/techspecs). Pour les langues prises en charge par Salesforce mais non par Tableau, l’assistant revient à l’anglais.

1. Dans le lanceur d’applications Salesforce, recherchez Pulse Installation Wizard et ouvrez-le.
2. Sélectionnez Prise en main.
3. Saisissez les informations de votre site Tableau. Si vous ne disposez pas de ces informations, consultez [Prérequis complets pour Tableau Cloud](#tableau-prereq).
    1. Pour Nom du site Tableau, saisissez le nom affiché après /site/ dans votre URL Tableau Cloud. Pour l’exemple d’URL `https://us-west-2a.online.tableau.com/#/site/my-site/home`, vous saisiriez `my-site`.
    2. Pour URL du site Tableau, saisissez la partie de l’URL qui commence par https et se termine par .com, par exemple : `https://us-west-2a.online.tableau.com`
    3. Pour Nom du jeton d’accès personnel (PAT), entrez le nom du jeton que vous avez enregistré lors de la création du PAT. Consultez [Créer un jeton d’accès personnel](#PAT).
    4. Pour Code secret du jeton d’accès personnel (PAT), entrez le secret que vous avez enregistré lors de la création du PAT.
    5. Pour Heure d’actualisation de la source de données, sélectionnez l’heure quotidienne à laquelle vos données doivent être actualisées sur Tableau Cloud. Ce paramètre horaire utilise le fuseau horaire défini sur votre site Tableau.
    6. Pour Sélectionner le cloud, choisissez le cloud auquel l’application Pulse se connecte pour les données métriques.
4. Sélectionnez Tester la connexion. L’application Pulse valide les informations du site que vous avez ajoutées.
5. Pour les utilisateurs synchronisés, acceptez le message concernant la synchronisation des utilisateurs, puis sélectionnez Synchroniser les utilisateurs. Les utilisateurs de l’ensemble d’autorisations « Pulse for Sales Cloud » sont ajoutés à votre site Tableau.
6. Pour créer des métriques Pulse, sélectionnez Publier. L’application Pulse pour Salesforce crée les sources de données, le flux et les métriques en fonction de vos données.
7. Pour intégrer vos métriques Pulse, saisissez les paramètres ID client, ID du secret et Valeur du secret que vous avez notés lors de la création de l’application connectée dans Tableau. Consultez [Créer une application connectée](#connected-app).
8. Pour Mettre à jour les informations d’identification de Tableau Cloud, suivez les instructions de la section [Intégrer les informations d’identification pour vos données dans Tableau](#embed-credentials). Sélectionnez ensuite Suivant.
9. Sélectionnez Terminer.

## Activer les applications connectées dans Tableau

L’application Pulse pour Salesforce crée une application connectée, en plus de l’application connectée que vous avez créée à l’étape [Créer une application connectée](#connected-app). Activez ces applications pour que Tableau Pulse puisse être intégré à Salesforce.

1. Depuis le volet de navigation Tableau Cloud, sélectionnez Paramètres.
2. Sélectionnez l’onglet Applications connectées.
3. Pour l’application que vous avez créée, depuis le menu Actions (...), sélectionnez Activer.
    
    ![Activez l’action pour les applications connectées](/tableau/current/fr-fr/online/fr-fr/Img/pulse_connected_app.png)
4. Activez également l’application connectée appelée « TableauPulseForSalesCloud ». Il s’agit de l’application créée par l’application Pulse pour Salesforce.

## Intégrer les informations d’identification pour vos données dans Tableau

L’application crée automatiquement des sources de données Tableau et un flux pour préparer vos données pour Tableau Pulse. Intégrez vos informations d’identification afin que Tableau puisse se connecter à vos données.

### Intégrer les informations d’identification pour le flux

1. Depuis le volet de navigation Tableau Cloud, sélectionnez Explorer.
2. Dans le menu du type de contenu, sélectionnez Tous les flux.
    
    ![Menu Type de contenu](/tableau/current/fr-fr/online/fr-fr/Img/pulse_explore_flows.png)
3. Depuis le menu Actions (...) pour le flux appelé « Open Pipe », sélectionnez Modifier le flux.
    
    ![Modifiez l’action du flux.](/tableau/current/fr-fr/online/fr-fr/Img/pulse_edit_flow.png)
4. Sous Connexions, sélectionnez la connexion Salesforce.
5. Saisissez les informations d’identification pour la connexion, puis acceptez l’invite pour autoriser l’accès.
6. Attendez que Tableau se connecte à votre organisation et résolve les erreurs dans votre flux. Cela devrait prendre moins d’une minute.

### Modifier et exécuter le flux

Modifiez l’étape finale du flux afin que la sortie soit dirigée vers l’emplacement correct pour l’application Pulse pour Salesforce. Pour plus d’informations sur l’utilisation de ces flux, consultez [Créer et organiser votre flux](https://help.tableau.com/current/prep/fr-fr/prep_build_flow.htm).

1. Cliquez avec le bouton droit sur l’étape de sortie du flux, puis sélectionnez Supprimer.
    
    ![Supprimer une étape de flux](/tableau/current/fr-fr/online/fr-fr/Img/pulse_remove_flow_step.png)
2. Sélectionnez le signe + après l’étape finale, puis sélectionnez Sortie.
    
    ![Ajouter une étape de flux](/tableau/current/fr-fr/online/fr-fr/Img/pluse_add_flow_step.png)
3. Pour l’étape de sortie :
    1. Pour le projet, sélectionnez Pulse pour SalesCloud.
    2. Pour le nom, entrez Source de données Open Pipe. Le nom de la sortie doit être exactement celui-là, sinon les métriques n’obtiendront pas les données dont elles ont besoin.
    3. Sous Actualisation complète, sélectionnez Ajouter à la table.
4. Dans le coin supérieur droit de l’écran, cliquez sur Publier.
5. Lorsqu’on vous demande d’intégrer les informations d’identification pour chaque connexion, cochez la case Intégrer les informations d’identification.
6. Dans le message de notification, sélectionnez Afficher le flux.
7. Dans le volet Flux, sélectionnez Tout exécuter.
    
    ![Bouton Exécuter le flux](/tableau/current/fr-fr/online/fr-fr/Img/pulse_run_flow.png)

### Intégrer les informations d’identification pour la source de données

1. Depuis le volet de navigation Tableau Cloud, sélectionnez Explorer.
2. Dans le menu du type de contenu, sélectionnez Toutes les sources de données.
3. Dans le menu Actions (...) de la source de données appelée « Sales Cloud Metrics Datasource », sélectionnez Modifier la connexion.
4. Sélectionner Intégrer les informations d’identification Salesforce dans la connexion, puis sélectionnez votre compte Salesforce.
5. Sélectionnez Enregistrer.

### Actualiser l’extrait de source de données

1. Depuis le menu Actions (...) de la source de données appelée « Sales Cloud Metrics Datasource », sélectionnez Actualiser les extraits maintenant.
2. Sélectionnez Actualisation complète.

## Vérifier l’application dans Salesforce

L’application Pulse pour Salesforce crée automatiquement un ensemble de métriques basées sur vos données Salesforce.

| Métrique | Description |
| --- | --- |
| Délai moyen de clôture - Gagné | Temps moyen nécessaire pour gagner une opportunité |
| Opportunités clôturées (total cumulé) | Nombre d’opportunités clôturées |
| Taux de conversion | Part du montant des opportunités gagnées par rapport au montant de toutes les opportunités clôturées (exprimée en pourcentage) |
| Opportunités créées (total cumulé) | Nombre total d’opportunités |
| Pipeline ouvert (quotidien) | Montant total des opportunités ouvertes pour aujourd’hui |
| Pipeline ouvert (hebdomadaire) | Montant total des opportunités ouvertes pour cette semaine |
| Génération de pipeline (total cumulé) | Montant total des opportunités ouvertes (IsClosed = false) par dimension temporelle de la date de création |
| Ventes totales | Montant total des opportunités gagnées par dimension temporelle de la date de clôture |
| Taux de réussite | Part du nombre d’opportunités gagnées par rapport au nombre total d’opportunités clôturées (exprimée en pourcentage) |

1. Pour vous assurer que l’application fonctionne comme prévu, dans Salesforce App Launcher, recherchez Pulse. Les utilisateurs affectés à l’ensemble d’autorisations Pulse pour Salesforce peuvent afficher cette application dans Salesforce.
2. Ouvrez l’application Pulse.
3. Sélectionnez une métrique pour ouvrir son écran d’exploration des insights.
4. Assurez-vous que vos données s’affichent comme prévu. Le graphique peut être vide s’il s’agit du premier jour de la période affichée.
5. Si vous avez initialement limité les utilisateurs pouvant accéder à l’application Pulse, après avoir vérifié les métriques, ajoutez des utilisateurs supplémentaires à l’ensemble d’autorisations, puis resynchronisez l’application. Pour plus d’informations, consultez [Contrôler l’accès](#control-access).

## Personnaliser les métriques

Vous pouvez personnaliser les métriques créées par l’application Pulse for Salesforce en modifiant les définitions de métriques sur lesquelles elles sont basées, et vous pouvez créer des métriques supplémentaires en ajustant les filtres. Les modifications doivent être effectuées sur votre site Tableau Cloud. Vous ne pouvez pas modifier les définitions de métriques via l’application Pulse pour Salesforce.

**Conseil :** si vous souhaitez créer des métriques à partir de zéro en utilisant des données différentes, consultez [Créer des métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm).

### Accéder aux métriques dans Tableau Pulse

1. Dans le panneau de navigation de Tableau Cloud, sélectionnez Tableau Pulse.
2. Sélectionnez Parcourir les métriques pour voir toutes les définitions de métriques.
3. Sélectionnez une définition pour voir les métriques basées sur cette définition.

Les définitions de métriques contiennent les principales métadonnées de ces métriques. Les modifications apportées à une définition de métrique affectent toutes les métriques basées sur cette définition. Pour plus d’informations sur la relation entre les définitions de métriques et les métriques, voir [Définitions de métrique et métriques](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#Metric).

### Modifier la mesure, la dimension temporelle ou les filtres de définition

La mesure et la dimension temporelle sont les composants clés de la valeur d’une définition de métrique, et les filtres de définition sont des limites facultatives à cette valeur. Modifiez la définition de la métrique pour modifier ces champs. Pour plus d’informations sur les composants clés d’une définition de métrique, voir [Définir la valeur de la métrique](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#Define).

Notez que si vous souhaitez ajuster la plage de temps d’une métrique sans modifier le champ utilisé comme dimension temporelle, vous pouvez simplement filtrer une métrique existante. Pour plus d’informations, consultez [Créer des métriques supplémentaires](#additional-metrics).

1. Dans Tableau Pulse, ouvrez la métrique que vous souhaitez modifier.
2. Sélectionnez le menu Actions (...), puis l’option Modifier la définition.
    
    ![Bouton Modifier la définition](/tableau/current/fr-fr/online/fr-fr/Img/pulse_edit_definition.png)
3. Pour Mesure, Dimension temporelle, ou Filtres de définition, sélectionnez un champ différent de la source de données. Si vous ne voyez pas le champ que vous souhaitez ajouter, consultez [Inclure des champs supplémentaires à partir de vos données Salesforce](#more-fields).
    
    ![Sélecteur de dimension temporelle](/tableau/current/fr-fr/online/fr-fr/Img/pulse_time_dimension.png)
4. Sélectionnez Enregistrer la définition.

**Conseil :** si vous devez combiner des données provenant de plusieurs champs, consultez [Créer une définition avancée](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#advanced). L’éditeur avancé vous permet de créer des champs calculés. Pour plus d’informations générales sur les champs calculés, consultez [Démarrer avec les calculs dans Tableau](https://help.tableau.com/current/pro/desktop/fr-fr/calculations_calculatedfields_create.htm).

### Modifier les noms de métriques

Le nom indiqué sur une métrique est le nom de sa définition. Vous pouvez modifier ce nom en modifiant la définition.

1. Dans Tableau Pulse, ouvrez la métrique que vous souhaitez renommer.
2. Sélectionnez le menu Actions (...), puis l'option Modifier la définition.
    
    ![Bouton Modifier la définition](/tableau/current/fr-fr/online/fr-fr/Img/pulse_edit_definition.png)
3. Pour Nom, entrez un nouveau nom.
4. Sélectionnez Enregistrer la définition.

### Modifier les dimensions d’insight

Les dimensions d’insight sont les champs que Tableau Pulse utilise pour générer des insights sur vos données. L’application Pulse pour Salesforce ajoute automatiquement un ensemble de dimensions d’insight à vos métriques, et vous pouvez en ajouter d’autres pour examiner d’autres dimensions dans vos données. En plus d’être utilisées dans les insights, ces dimensions sont disponibles sous forme de filtres et dans l’expérience questions-réponses sur la page d’exploration des insights d’une métrique.

1. Dans Tableau Pulse, ouvrez la métrique que vous souhaitez modifier.
2. Sélectionnez le menu Actions (...), puis l’option Modifier la définition.
    
    ![Bouton Modifier la définition](/tableau/current/fr-fr/online/fr-fr/Img/pulse_edit_definition.png)
3. Sous Filtres métriques réglables, sélectionnez Ajouter une option de filtre. Les filtres de métriques réglables sont utilisés comme dimensions d’insight.
4. Sélectionnez les champs que vous souhaitez ajouter.
5. Sélectionnez Enregistrer la définition.

### Modifier le format de la devise

Par défaut, les métriques affichent la devise au format Dollars américains. Ajustez le paramètre de devise pour modifier le format de nombre et le symbole de devise.

1. Dans Tableau Pulse, ouvrez la métrique que vous souhaitez modifier.
2. Sélectionnez le menu Actions (...), puis l’option Modifier la définition.
    
    ![Bouton Modifier la définition](/tableau/current/fr-fr/online/fr-fr/Img/pulse_edit_definition.png)
3. Sous Format de nombre, assurez-vous que Devise est sélectionné.
4. Sous Devise, sélectionnez un code de devise.

### Inclure des champs supplémentaires à partir de vos données Salesforce

Chaque définition de métrique est connectée à une source de données, qui constitue le lien entre vos données et Tableau. L’application Pulse pour Salesforce crée automatiquement des sources de données basées sur vos données Salesforce et les utilise lors de la création de définitions de métriques. Si le champ que vous souhaitez ajouter en tant que mesure ou dimension n’est pas disponible lorsque vous modifiez une définition de métrique, modifiez la source de données ou le flux pour l’ajouter. Après avoir modifié la source de données ou le flux, modifiez les définitions de métriques pertinentes et remplacez les champs préexistants par les champs nouvellement ajoutés.

La source de données appelée « Sales Cloud Metrics Datasource » fournit les données pour les métriques suivantes :

- Délai moyen de clôture - Gagné
- Opportunités clôturées (total cumulé)
- Taux de conversion
- Opportunités créées (total cumulé)
- Génération de pipeline (total cumulé)
- Ventes totales
- Taux de réussite

Le flux appelé « Open Pipe » et la source de données appelée « Open Pipe Data source » fournissent les données pour les métriques suivantes :

- Pipeline ouvert (quotidien)
- Pipeline ouvert (hebdomadaire)

L’application Pulse pour Salesforce récupère les données des objets Salesforce Utilisateur, Compte et Opportunité. Si vous avez besoin de données provenant d’objets différents, assurez-vous qu’ils incluent des équivalents pour les champs de la table suivante.

| Objet Salesforce | Champs |
| --- | --- |
| Utilisateur | Id, Name |
| Compte | Id, Name, BillingState, BillingCountry, Industry |
| Opportunité | Id, AccountId, Montant, OwnerId, CreatedById |

**Conseil :** si vous avez besoin de données entièrement différentes de celles incluses dans la source de données prédéfinie, utilisez le connecteur Salesforce pour créer une nouvelle source de données publiée. Pour plus d’informations sur la connexion aux données Salesforce, , consultez [Salesforce CRM](https://help.tableau.com/current/pro/desktop/fr-fr/examples_salesforce.htm).

Si votre organisation utilise une plate-forme telle que Snowflake pour stocker vos données, connectez-vous directement à cette plate-forme de données. Pour plus d’informations, consultez [Utiliser des connecteurs pris en charge](https://help.tableau.com/current/pro/desktop/fr-fr/exampleconnections_overview.htm). Créez ensuite de nouvelles définitions de métriques et des métriques utilisant ces données à la place.

#### Modifier la source de données Tableau pour ajouter un nouvel objet de données Salesforce

Si les données que vous souhaitez ajouter se trouvent dans un objet qui n’a pas encore été ajouté à la source de données, ajoutez-le à l’espace de travail des données.

1. Depuis le volet de navigation Tableau Cloud, sélectionnez Explorer.
2. Dans le menu du type de contenu, sélectionnez Toutes les sources de données.
3. Ouvrez la source de données appelée « Sales Cloud Metrics Datasource ».
4. Sélectionnez Modifier la source de données. Pour plus d’informations sur la modification d’une source de données, consultez [Modifier une source de données publiée](https://help.tableau.com/current/online/fr-fr/edit_datasources.htm).
5. Faites glisser les données que vous souhaitez ajouter dans l’espace de travail.
6. Reliez ou liez le nouvel objet aux données existantes. Consultez [Relier vos données](https://help.tableau.com/current/pro/desktop/fr-fr/relate_tables.htm#create-and-define-relationships) et [Lier vos données](https://help.tableau.com/current/pro/desktop/fr-fr/joining_tables.htm).
7. Sélectionnez Publier.

Désormais, si vous modifiez la définition de la métrique, les données ajoutées apparaissent lorsque vous sélectionnez un champ.

#### Modifier le flux pour modifier les données filtrées

Les métriques exigent une dimension temporelle. Pour les données ponctuelles, il est nécessaire d’utiliser un flux pour prendre un instantané des données et créer la série chronologique. Si vous modifiez le flux de manière à utiliser des champs différents, l’instantané de ces données démarre lorsque vous exécutez le flux mis à jour pour la première fois. Pour plus d’informations sur les flux, consultez [Créer et organiser votre flux](https://help.tableau.com/current/prep/fr-fr/prep_build_flow.htm).

1. Dans le panneau de navigation, cliquez sur Explorer.
2. Dans le menu du type de contenu, sélectionnez Tous les flux.
3. Ouvrez le flux appelé « Open Pipe ».
4. Ajustez les champs filtrés par le flux. Pour plus d’informations, consultez [Filtrer vos données](https://help.tableau.com/current/prep/fr-fr/prep_filter.htm).
5. Sélectionnez Publier.
6. Dans le message de notification, sélectionnez Afficher le flux.
7. Dans le volet Flux, sélectionnez Tout exécuter.

## Créer des métriques supplémentaires

À partir d’une seule définition de métrique, vous pouvez créer autant de métriques qu’il existe de combinaisons d’options de filtre pour cette définition. Envisagez de créer des métriques spécifiques à un rôle particulier et d’ajouter uniquement les utilisateurs ou groupes concernés en tant qu’abonnés. Pour savoir comment procéder, consultez [Créer des métriques](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#create-metrics).

Vous ne pouvez créer des métriques qu’à partir de champs inclus dans la définition de métrique. Pour utiliser des champs différents, modifiez la définition de la métrique ou créez-en une nouvelle.

## Ajouter des abonnés

Vous pouvez ajouter des utilisateurs individuels ou des groupes d’utilisateurs en tant qu’abonnés aux métriques. Pour savoir comment ajouter des abonnés sur Tableau Cloud, consultez [Gérer les abonnés](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#Manage). Vous pouvez également ajouter des abonnés à l’aide de l’API REST à l’aide de la [Méthode de création d’abonnements en lots](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref_pulse.htm#PulseSubscriptionService_BatchCreateSubscriptions).

Les abonnés reçoivent une synthèse par e-mail qui montre l’évolution de leurs métriques. S’ils sont abonnés à deux métriques ou plus, ils voient également un résumé des insights mettant en évidence les modifications notables apportées aux données.

Les utilisateurs qui suivent des métriques dans le cadre d’un groupe ne peuvent pas se désabonner individuellement de ces métriques. Ces utilisateurs peuvent toutefois choisir de ne pas recevoir une synthèse des métriques auxquelles ils sont abonnés. Pour plus d’informations, consultez [Aider les utilisateurs à gérer les synthèses](#digests).

## Gérer les groupes d’utilisateurs

L’application Pulse pour Salesforce crée un groupe d’utilisateurs Tableau appelé « Pulse for Sales Cloud ». Ce groupe contient tous les utilisateurs qui faisaient partie de l’ensemble d’autorisations Salesforce que vous avez synchronisé lors de la configuration de l’application.

Vous pouvez créer un nouveau groupe et y ajouter des utilisateurs spécifiques. Pour savoir comment procéder, consultez [Créer un groupe et lui ajouter des utilisateurs](https://help.tableau.com/current/online/fr-fr/to_add_users_groups.htm). Vous pouvez également modifier les utilisateurs d’un groupe existant. Pour savoir comment procéder, consultez [Ajouter des utilisateurs à un groupe (page Groupes)](https://help.tableau.com/current/online/fr-fr/to_add_users_groups.htm#Add). Les groupes sont utiles pour ajouter des utilisateurs ayant le même rôle professionnel que les abonnés aux métriques. Ils peuvent également être utilisés pour limiter l’accès aux données dans les métriques. Pour plus d’informations, consultez [Contrôler l’accès](#control-access).

## Aider les utilisateurs à gérer les synthèses

En tant qu’administrateur Tableau, vous ne pouvez pas modifier les paramètres de synthèse pour les utilisateurs. Les utilisateurs peuvent choisir individuellement de ne pas recevoir de synthèse pour les métriques qu’ils suivent.

1. Ouvrez l’application Pulse dans Salesforce.
2. Sur une page de métrique, sélectionnez l’icône d’avatar dans le coin supérieur droit, puis sélectionnez Préférences.
    
    ![Option de préférences Pulse](/tableau/current/fr-fr/online/fr-fr/Img/pulse_preferences.png)
3. Choisissez si vous souhaitez recevoir des synthèses.
4. Choisissez la fréquence à laquelle vous souhaitez recevoir les synthèses.
5. Sélectionnez Enregistrer.

## Contrôler l’accès

Les contrôles d’accès aux données qui ont été configurés dans Salesforce ne sont pas transférés dans Tableau Cloud. À moins que vous ne limitiez l’accès aux données dans Tableau Cloud, vous devez considérer les données de l’application Pulse pour Salesforce comme accessibles à tous les utilisateurs.

### Synchroniser l’accès à l’application Tableau Pulse

Les utilisateurs que vous ajoutez à l’ensemble d’autorisations Pulse pour Salesforce peuvent accéder à l’application dans Salesforce. Ajoutez ou supprimez des utilisateurs de cet ensemble d’autorisations pour limiter l’accès à l’application. Pour savoir comment procéder, consultez [Gestion de l’attribution d’ensembles d’autorisations](https://help.salesforce.com/s/articleView?id=sf.perm_sets_manage_assignments.htm&type=5).

Après avoir mis à jour l’ensemble d’autorisations, ouvrez l’assistant pour resynchroniser les utilisateurs avec Tableau.

1. Dans le lanceur d’applications Salesforce, recherchez Pulse Installation Wizard et ouvrez-le.
2. Sélectionnez l’onglet Synchroniser les nouveaux utilisateurs.
3. Saisissez les mêmes informations de site que celles que vous avez saisies lors de la configuration de l’application. Voir [Configurer l’application Pulse pour Salesforce](#set-up-app).
4. Sélectionnez Tester la connexion.
5. Prenez connaissance du message concernant la synchronisation des utilisateurs, puis sélectionnez Synchroniser les utilisateurs. Les utilisateurs de l’ensemble d’autorisations « Pulse for Sales Cloud » sont synchronisés avec le groupe d’utilisateurs « Pulse for Sales Cloud » dans Tableau.

### Limiter l’accès aux métriques individuelles

Vous pouvez modifier une définition de métrique pour limiter l’accès aux données à un groupe Tableau spécifique. Avant de modifier la définition, créez le groupe d’utilisateurs que vous prévoyez d’utiliser pour limiter l’accès. Pour savoir comment procéder, consultez [Créer un groupe et lui ajouter des utilisateurs](https://help.tableau.com/current/online/fr-fr/to_add_users_groups.htm#Create).

1. Dans Tableau Pulse, sélectionnez la métrique à laquelle vous souhaitez limiter l’accès.
2. Sélectionnez le menu Actions (...), puis l’option Modifier la définition. Notez la mesure, l’agrégation, la dimension temporelle et tous les filtres de définition.
3. Sélectionnez Créer une définition avancée.
4. Faites glisser les champs que vous avez notés à l’étape 2 vers les étagères Mesure, Dimension temporelle et Filtres.
5. Sur le nom de la mesure, sélectionnez la flèche, puis sélectionnez le type d’agrégation.
    
    ![Option d’agrégation](/tableau/current/fr-fr/online/fr-fr/Img/pulse_advance_aggregation.png)
6. À côté de la zone de recherche de champ, sélectionnez la flèche, puis sélectionnez Créer un champ calculé.
    
    ![Option de champ calculé](/tableau/current/fr-fr/online/fr-fr/Img/pulse_calculated_field.png)
7. Dans l’éditeur de calcul, saisissez le calcul qui inclut le groupe auquel vous souhaitez limiter l’accès, en remplaçant `GroupName` par le nom de votre groupe.
    
    `ISMEMBEROF('GroupName')`
8. Faites glisser le champ calculé vers l’étagère Filtres.
9. Pour le filtre, sous Liste, sélectionnez Liste de valeurs personnalisées.
10. Entrez Vrai, puis sélectionnez Ajouter.
11. Désélectionnez Inclure toutes les valeurs si vide.
12. Sélectionnez OK pour appliquer les modifications.
13. Dans l’éditeur d’analytique avancée, sélectionnez Appliquer.
14. Sélectionnez Enregistrer la définition.

### Implémenter la sécurité au niveau des lignes

Si vous souhaitez que vos utilisateurs voient des données qui leur sont spécifiques, par exemple selon l'organisation à laquelle ils appartiennent ou la région dans laquelle ils vendent, vous devez implémenter une sécurité au niveau des lignes pour les données. Il existe plusieurs façons d’implémenter la sécurité au niveau des lignes pour Tableau Cloud, en fonction de vos objectifs et de vos données. Pour plus d’informations, consultez [Présentation des options de sécurité au niveau des lignes dans Tableau](https://help.tableau.com/current/online/fr-fr/rls_options_overview.htm) et [Meilleures pratiques en matière de sécurité au niveau des lignes avec les tables de droits](https://www.tableau.com/fr-fr/learn/whitepapers/row-level-security-entitlements-tables).