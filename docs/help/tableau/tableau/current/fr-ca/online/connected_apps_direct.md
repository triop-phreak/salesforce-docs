---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93c3e7c50035695519ba637ff11151bc54b5b774a486ef7a4acb4b2bbda2f101
title: Configurer les applications connectées avec Direct Trust
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/connected_apps_direct.md
canonical_url: https://help.tableau.com/current/online/fr-ca/connected_apps_direct.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e0dc787c57e8a5ce5384d86366f261d89f2fbd6ea121cd2c11915915b4380195
description: Configure a connected app with direct trust using a secret and JWT for embedded content.
---
[Passer au contenu principal](#main-content)

# Configurer les applications connectées avec Direct Trust

À compter du début janvier 2022, les applications connectées à Tableau permettent une expérience d’authentification transparente et sécurisée en facilitant une relation de confiance explicite entre votre site Tableau Cloud et les applications externes.

**Remarque :** Pour que le jeton de session soit valide, les horloges de l’application externe et du serveur qui héberge l’application externe doivent être définies sur le temps universel coordonné (UTC). Si l’une ou l’autre des horloges utilise une norme différente, l’application connectée ne sera pas approuvée.

## Comment fonctionnent les applications connectées à Tableau avec la confiance directe

La relation de confiance entre votre site Tableau Cloud et l’application externe est établie et vérifiée par un jeton d’authentification dans la norme JSON Web Token (JWT), qui utilise un secret partagé fourni par l’application connectée à Tableau et signé par votre application externe.

### Composants clés d’une application connectée

Les composants suivants de l’application connectée fonctionnent avec le jeton JWT dans votre application externe pour authentifier les utilisateurs et afficher le contenu intégré.

- **Secrets :** les secrets sont des clés partagées par Tableau et votre application externe. Ils sont utilisés dans les signatures que constituent le jeton JWT. Un secret est requis en cas d’utilisation d’applications connectées pour intégrer l’authentification ou l’autorisation API REST. Les secrets peuvent être créés dans une application connectée, n’expirent pas et restent valides jusqu’à leur suppression.
- **Liste d’autorisations de domaines (intégration des flux de travail uniquement) :** vous pouvez spécifier une liste de domaines autorisés dans chaque application connectée. Le contenu Tableau intégré par le biais d’une application connectée n’est autorisé que dans les domaines spécifiés. Cela permet de garantir que le contenu est exposé sous des domaines sécurisés et approuvés par votre entreprise.
- **Niveau d’accès (intégration des flux de travail uniquement) :** vous pouvez spécifier quel contenu peut être intégré par le biais d’une application connectée en associant une application connectée à un projet ou à tous les projets. Si vous spécifiez un projet, seul le contenu du projet sélectionné peut être intégré par le biais de l’application connectée. Si vous souhaitez spécifier plusieurs projets, vous devez utiliser l’API REST de Tableau.

### Flux de travail de l’application connectée

#### Intégration des flux de travail

Le schéma ci-dessous illustre le fonctionnement de l’authentification entre votre application externe (serveur Web et page Web) et l’application connectée à Tableau.

![Un diagramme qui illustre le flux de données entre une page Web, une application externe et Tableau.](/tableau/current/fr-ca/online/fr-ca/Img/connectedapp_how.png)

1. **L’utilisateur visite la page Web :** lorsqu’un utilisateur visite le contenu intégré sur une page Web, la page Web envoie une requête GET à votre application externe pour récupérer le code HTML sur cette page Web.
2. **L’application externe construit un jeton d’authentification :** l’application externe construit un jeton JWT, qui contient un secret de l’application connectée (voir l’étape 3 ci-dessous pour les exigences JWT supplémentaires) et la portée de l’accès utilisateur pour le contenu intégré. Le secret est signé par l’application externe et est utilisé pour la vérification de la relation de confiance dans une étape ultérieure.
3. **L’application externe répond avec un jeton d’authentification :** l’application externe répond à la page avec le jeton JWT dans l’URL du contenu intégré appelée par la page Web.
4. **La page Web demande du contenu à Tableau :** lors de la tentative de chargement du contenu intégré, la page Web appelle l’URL du contenu intégré, qui envoie une requête GET à Tableau.
5. **Tableau valide le jeton :** Tableau reçoit le jeton JWT et vérifie la relation de confiance avec l’application externe en identifiant l’application connectée et le secret partagé utilisé dans le JWT. Tableau crée ensuite une session pour l’utilisateur. La session respecte non seulement les étendues d’intégration définies dans le JWT, mais également les restrictions spécifiées dans l’application connectée, y compris les domaines autorisés et les projets autorisés.
6. **Tableau renvoie le contenu en fonction du contexte d’intégration restreint :** le contenu intégré se charge uniquement lorsque la page se trouve sous un domaine autorisé et que le contenu est publié dans un projet autorisé (le cas échéant). L’utilisateur authentifié ne peut interagir avec le contenu intégré que par la portée définie dans le jeton JWT.

## Créer une application connectée

### Étape 1 : Créer une application connectée

Créez une application connectée à partir de la page Paramètres de Tableau Cloud.

1. En tant qu’site, connectez-vous à Tableau Cloud.
2. Dans le volet gauche, sélectionnez Paramètres > Applications connectées.
3. Sélectionnez la flèche déroulante du bouton Nouvelle application connectée, puis sélectionnez Confiance directe.
4. Dans la boîte de dialogue Créer une application connectée, effectuez _l’une_ des opérations suivantes :
    - Pour les _flux de travail d’autorisation API REST (y compris les flux de travail de l’API de métadonnées qui utilisent l’API REST pour l’authentification)_, dans la zone de texte Nom de l’application connectée, entrez un nom pour l’application connectée et sélectionnez le bouton Créer.
        
        **Remarque :** vous pouvez ignorer le niveau d’accès et la liste d’autorisations de domaines lors de la configuration d’une application connectée pour l’autorisation métadonnées API REST et API de métadonnées.
    - Pour _l’intégration des flux de travail_, procédez comme suit :
        1. Dans la zone de texte Nom de l’application connectée, saisissez un nom pour l’application connectée.
        2. Dans le menu déroulant S’applique à, sélectionnez Tous les projets ou Un seul projet pour contrôler les vues ou mesures pouvant être intégrées. Si vous sélectionnez l’option « Un seul projet », sélectionnez le projet spécifique à cibler. Pour plus d’informations sur ces deux options, consultez [Niveau d’accès (intégration des flux de travail uniquement)](#projects).
            
            **Remarques :** 
            
            - En octobre 2023 (Tableau 2023.3), Tableau a retiré la possibilité d’intégrer des métriques.
            - En février 2024 (Tableau 2024.1), vous pouvez spécifier plusieurs projets à l’aide de l’interface API REST de Tableau. Pour plus d’informations, consultez les méthodes de [Création d’une application connectée](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_connected_app.htm#create_connectedapp) et de [Mise à jour de l’application connectée](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_connected_app.htm#update_connectedapp) dans l’aide de l’interface API REST.
        3. Dans la liste d’autorisations de domaines, spécifiez les domaines à l’aide des règles décrites dans [Formatage de domaine](#domain_formatting) ci-dessous pour contrôler où les vues ou les métriques peuvent être intégrées.
            
            **Important :** Nous vous recommandons d’utiliser la liste d’autorisations de domaines comme bonne pratique de sécurité pour garantir que le contenu Tableau est intégré uniquement aux emplacements que vous autorisez.
        4. Une fois terminé, sélectionnez le bouton Créer.
            
            ![Un formulaire pour créer une application connectée, comprenant des champs pour le nom de l’application, le niveau d’accès et la liste d’autorisations de domaines.](/tableau/current/fr-ca/online/fr-ca/Img/connectedapp_create.png)
5. À côté du nom de l’application connectée, sélectionnez le menu Actions, puis sélectionnez Activer. Pour des raisons de sécurité, une application connectée est désactivée par défaut lors de sa création.
    
    ![Activer, modifier ou supprimer la boîte de dialogue des applications connectées.](/tableau/current/fr-ca/online/fr-ca/Img/connectedapp_action_menu.png)
6. Notez l’ID de l’application connectée, également appelé ID client, à utiliser à l’étape 3 ci-dessous.
    
    ![Votre identifiant client et un bouton « Copier ».](/tableau/current/fr-ca/online/fr-ca/Img/connectedapp_clientid.png)

### Étape 2 : Générer un secret

Vous pouvez générer un total de deux secrets pour chaque application connectée. Le deuxième secret peut être utilisé à des fins de rotation des secrets pour renforcer la protection contre les problèmes si un secret est compromis.

1. Dans la page de détails de l’application connectée que vous avez créée à l’étape 1, sélectionnez le bouton Générer un nouveau secret.
2. Notez l’ID secret et la valeur secrète à utiliser à l’étape 3 ci-dessous.
    
    ![Date générée, ID et valeur d’une action.](/tableau/current/fr-ca/online/fr-ca/Img/connectedapp_secret.png)

### Étape 3 : Configurer le jeton JWT

Après avoir généré un secret, vous souhaitez permettre à votre application externe d’envoyer un jeton JWT valide. JWT est une norme utilisée pour transférer en toute sécurité des renseignements entre deux parties. Le JWT est signé par votre application externe pour envoyer en toute sécurité des renseignements à Tableau Cloud. Le JWT référence l’application connectée, l’utilisateur pour lequel la session est générée et le niveau d’accès que l’utilisateur doit avoir.

Un JWT valide inclut les renseignements suivants :

- ID d’application connectée, également appelé ID client, à partir de l’étape 1
- ID secret et valeur secrète générés à l’étape 2
- Revendications enregistrées et en-tête :<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 126px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 126px;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Revendication</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Nom</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Description ou valeur requise</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>kid</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID secret</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Requis (dans l’en-tête) L’identifiant de la clé secrète de l’application connectée.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>iss</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Émetteur</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Requis (dans l’en-tête) URI d’émetteur unique qui identifie l’application de connexion de confiance et sa clé de signature.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>alg</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Algorithme</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Requis (dans l’en-tête) Algorithme de signature JWT. Seul HS256 est pris en charge.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>sub</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Objet</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Nom d’utilisateur (adresse de courriel) de l’utilisateur <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> authentifié.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>aud</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Public</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">La valeur doit être&nbsp;: "<code>tableau</code>".</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>exp</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Heure d’expiration</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Pour être valide, un jeton&nbsp;JWT ne doit pas avoir expiré. Le délai d’expiration (en UTC) du JWT doit être compris dans la période de validité maximale, qui est de 10&nbsp;minutes.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>jti</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Identifiant JWT</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Obligatoire sous forme de revendication. La revendication d’ID JWT fournit un identifiant unique pour le jeton&nbsp;JWT et est sensible à la casse.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>scp</code>"<p><b style="font-style: normal;">Important&nbsp;:</b> N’utilisez pas "<code>scope</code> ".</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Étendue</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Pour<i> l’intégration des flux de travail</i>, les valeurs prises en charge incluent&nbsp;:<p>«&nbsp;<code>tableau:views:embed</code>&nbsp;»<br>"<code>tableau:views:embed_authoring</code>" <br>"<code>tableau:metrics:embed</code>" (Retiré en octobre 2023 (Tableau 2023.3))<br>"<code>tableau:ask_data:embed</code>" (Retiré en février&nbsp;2024 (Tableau&nbsp;2024.1))</p><p><b>Remarques&nbsp;:</b></p><ul><li>Les valeurs doivent être transmises sous forme de type de liste.</li><li>Pour <code>tableau:views:embed</code> et <code>tableau:views:embed_authoring</code>, la portée respecte les autorisations des utilisateurs déjà configurées dans <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> et permet aux utilisateurs d’interagir avec les outils dans la vue intégrée s’ils sont disponibles dans la vue d’origine.</li><li>Nous recommandons que le code d’intégration exclue le paramètre de la barre d’outils. Pour plus d’informations, consultez <a href="#known_issues" class="xref">Problèmes connus (intégration des flux de travail uniquement)</a> ci-dessous.</li></ul><p>Pour <i>les flux de travail d’autorisations API REST</i> , consultez <a href="https://help.tableau.com/current/online/fr-ca/connected_apps_scopes.htm#scopes" class="xref">Méthodes d’API REST prenant en charge l’autorisation JWT</a>.</p><p>Pour <i>les flux de travail de l’API de métadonnées qui utilisent l’API REST pour l’authentification</i>, la seule étendue prise en charge est <code>tableau:content:read</code>.</p><p>Pour <i>les flux de travail du service de données VizQL qui utilisent l’API REST pour l’authentification</i>, la seule étendue prise en charge est <code>tableau:viz_data_service:read</code>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>https://tableau.com/oda</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Accès à la demande&nbsp;–&nbsp;réclamation (capacité d’activation)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Pour l’<i>intégration des flux de travail</i> uniquement.<p>La valeur doit être "<code>true</code>" et un ou plusieurs groupes Tableau Cloud doivent être spécifiés (voir la ligne suivante). Pour en savoir plus, notamment sur les conditions préalables comme la licence Analytique embarquée ou la licence Blocs Viewer basés sur la capacité, consultez la page <a href="https://help.tableau.com/current/api/embedding_api/fr-ca/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">Personnaliser et contrôler l’accès aux données</a> dans l’aide de l’API d’intégration de Tableau v3.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2"><code>https://tableau.com/groups</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Accès à la demande&nbsp;–&nbsp;réclamation (préciser le nom du groupe)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Pour l’<i>intégration des flux de travail</i> uniquement.<p>La valeur doit correspondre au nom d’un ou plusieurs groupes dans Tableau Cloud. Pour en savoir plus, notamment sur les conditions préalables comme la licence Analytique embarquée ou la licence Blocs Viewer basés sur la capacité, consultez la page <a href="https://help.tableau.com/current/api/embedding_api/fr-ca/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">Personnaliser et contrôler l’accès aux données</a> dans l’aide de l’API d’intégration de Tableau v3.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Appartenance aux groupes dynamiques</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Pour l’<i>intégration des flux de travail</i> uniquement.<p>La valeur doit correspondre au nom d’un ou plusieurs groupes dans Tableau Cloud. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/online/fr-ca/to_add_users_groups.htm#assertions" class="xref">Contrôle dynamique des membres de groupes à l’aide d’assertions</a>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Attribut utilisateur)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Valeurs des attributs utilisateur)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Pour l’<i>intégration des flux de travail</i> uniquement.<p>vous pouvez inclure des attributs utilisateur dans le JWT. Ensuite, lorsque les fonctions d’attribut utilisateur sont utilisées dans le contenu intégré, Tableau vérifie le contexte de l’utilisateur authentifié et détermine quelles données peuvent être affichées lors de l’exécution.</p><p><b>Remarques&nbsp;:</b></p><ul><li><p>Consultez l’aide de <a href="https://help.tableau.com/current/api/embedding_api/fr-ca/docs/embedding_api_user_attributes.html#known-issues" target="_blank">l’API d’intégration&nbsp;v3 de Tableau</a> pour les <i>problèmes connus</i> et les <i>restrictions</i> susceptibles d’affecter votre flux de travail.</p></li><li><p>Pour que l’attribut utilisateur fonctionne, 1) vous devez activer le paramètre <span class="uicontrol">Contrôler l’accès des utilisateurs aux flux de travail d’authentification</span> et 2) l’auteur du contenu doit créer une <a href="https://help.tableau.com/current/pro/desktop/fr-ca/functions_functions_user.htm#user_attributes" target="_blank">fonction d’attribut utilisateur</a>.</p></li><li>Les attributeurs utilisateur sont sensibles à la casse.</li></ul></td></tr></tbody></table>

#### Exemples de jetons JWT

Voici des exemples de jetons JWT dans les langages Java et Python. Les exemples Java et Python utilisent respectivement la bibliothèque nimbus-jose-jwt et la bibliothèque PyJWT.

**Java**

import com.nimbusds.jose.\*;
import com.nimbusds.jose.crypto.\*;
import com.nimbusds.jwt.\*;

import java.util.\*;

...

String secret = "secretvalue";
	String kid = "connectedAppSecretId";
	String clientId = "connectedAppClientId";
	List<String> scopes = new
ArrayList<>(Arrays.asList("tableau:views:embed"));
	String username = "user@domain.com";
	JWSSigner signer = new MACSigner(secret);
	JWSHeader header = new
JWSHeader.Builder(JWSAlgorithm.HS256).keyID(kid).customParam("iss", clientId).build();
	JWTClaimsSet claimsSet = new JWTClaimsSet.Builder()
		.issuer(clientId)
		.expirationTime(new Date(new Date().getTime() + 60 \* 1000)) //expires in 1 minute
		.jwtID(UUID.randomUUID().toString())
		.audience("tableau")
		.subject("username")
		.claim("scp", scopes)
		.claim("https://tableau.com/oda", "true")
		.claim("https://tableau.com/groups", "Contractors", "Team C", "Group1", "Group2")
		.claim("Region", "East")
		.build();
	SignedJWT signedJWT = new SignedJWT(header, claimsSet);
	signedJWT.sign(signer);
	model.addAttribute("token", signedJWT.serialize());

**Python**

import jwt

token = jwt.encode(
	{
		"iss": connectedAppClientId,
		"exp": datetime.datetime.utcnow() + datetime.timedelta(minutes=5),
		"jti": str(uuid.uuid4()),
		"aud": "tableau",
		"sub": user,
		"scp": \["tableau:views:embed", "tableau:metrics:embed"\],
		        "https://tableau.com/oda":"true",
		        "https://tableau.com/groups": \["Contractors", "Team C", "Group1", "Group2"\],
		        "Region": "East"
	},
		connectedAppSecretKey,
		algorithm = "HS256",
		headers = {
		'kid': connectedAppSecretId,
		'iss': connectedAppClientId
        }
  )

Une fois que vous avez configuré le jeton JWT, lorsque le code est exécuté par votre application externe, il génère un jeton.

### Étape 4 : Étapes suivantes

#### d’intégration des flux de travail

Une fois le jeton JWT configuré, vous devez ajouter le code d’intégration à votre application externe. Assurez-vous d’inclure le JWT valide que vous avez configuré à l’étape 3 ci-dessus dans le composant Web que votre application externe appelle.

Pour plus d’informations sur l’intégration de contenu Tableau et les fonctionnalités prises en charge dans l’intégration des flux de travail, lisez ce qui suit :

- Intégrez cu contenu Tableau à l’aide de l’[API v3 d’intégration de Tableau](https://help.tableau.com/current/api/embedding_api/fr-ca/index.html).
- Attributs utilisateur pour le contrôle d’accès basé sur les attributs (ABAC), l’accès à la demande et l’appartenance dynamique aux groupes. Voir [Personnaliser et contrôler l’accès aux données](https://help.tableau.com/current/api/embedding_api/fr-ca/docs/embedding_api_user_attributes.html) dans l’API v3 d’intégration de Tableau.
- Intégrer des métriques, consultez la rubrique [Intégrer des métriques dans des pages Web](https://help.tableau.com/current/pro/desktop/fr-ca/embed_metrics.htm) dans l’aide de Tableau. (En octobre 2023 (Tableau 2023.3), Tableau a retiré la possibilité d’intégrer des métriques.)

**Remarque :** pour que les utilisateurs s’authentifient avec succès lorsqu’ils accèdent au contenu intégré, leurs navigateurs doivent être configurés pour autoriser les témoins tiers.

#### Pour les flux de travail d’autorisations API REST

Une fois le jeton JWT configuré, vous devez ajouter le JWT valide à la demande de connexion API REST pour obtenir un accès autorisé. Pour plus d’informations, consultez la section [Étendues d’accès des applications connectées](https://help.tableau.com/current/online/fr-ca/connected_apps_scopes.htm).

#### Pour les flux de travail d’API de métadonnées

Une fois le jeton JWT configuré, vous devez ajouter le JWT valide à la demande de connexion API REST. Pour plus d’informations, consultez la section [Étendues d’accès des applications connectées](https://help.tableau.com/current/online/fr-ca/connected_apps_scopes.htm).

#### Pour les jetons externes des flux de travail SCIM

Après avoir configuré le JWT, vous devez configurer l’authentification SAML et activer la fonctionnalité SCIM. Pour plus d’informations, consultez [Configurer les applications connectées avec Direct Trust](#scim).

## Gérer une application connectée

La page Applications connectées vous permet de gérer toutes les applications connectées pour votre site. Vous pouvez effectuer des tâches telles que créer, supprimer et désactiver des applications connectées, et également révoquer ou générer de nouveaux secrets si des secrets existants ont été compromis.

1. En tant qu’site, connectez-vous à Tableau Cloud.
2. Dans le volet gauche, sélectionnez Paramètres > Applications connectées.
3. Cochez la case en regard de l’application connectée que vous souhaitez gérer et effectuez une ou plusieurs des opérations suivantes :
    
    - **Générez un nouveau secret** en fonction du calendrier de rotation spécifié par les stratégies de sécurité de votre entreprise. Pour générer un secret supplémentaire, cliquez sur le nom de l’application connectée, puis cliquez sur le bouton Générer un nouveau secret. Une application connectée peut avoir au maximum deux secrets. Les deux secrets peuvent être actifs en même temps, n’expirent pas et restent valides jusqu’à leur suppression.
    - **Passez en revue les détails de l’application connectée** en sélectionnant le nom de l’application connectée pour voir quand l’application connectée a été créée, son ID, la portée de projet et de domaine, ainsi que ses secrets.
    - **Modifiez la portée ou le domaine du projet**, dans le menu Actions, sélectionnez Modifier. Apportez les modifications souhaitées, puis sélectionnez Mettre à jour.
        
        **Remarque :** si vous modifiez la portée du projet ou du domaine et que le contenu intégré n’existe ni dans le nouveau projet ni dans le nouveau domaine, la vue ou la métrique intégrée ne peut pas s’afficher et les utilisateurs verront une erreur lors de l’accès au contenu intégré.
    - **Supprimez un secret** en sélectionnant le nom de l’application connectée. Dans la page de l’application connectée, cliquez sur Actions à côté du secret et sélectionnez Supprimer. Dans la boîte de dialogue de confirmation, sélectionnez à nouveau l’onglet Supprimer.
        
        **Remarque :** si le secret de l’application connectée est utilisé par une application externe, la vue ou la métrique intégrée ne peut pas s’afficher une fois le secret supprimé. Pour plus d’informations, consultez [Effets de la désactivation ou de la suppression d’une application connectée, ou de la suppression d’un secret](#effects) ci-dessous.
    - Pour **désactiver une application connectée**, dans le menu Actions, sélectionnez Désactiver. Si l’application connectée est utilisée par une application externe, la vue ou la mesure intégrée ne peut pas s’afficher une fois l’application connectée désactivée. Pour plus d’informations, consultez [Effets de la désactivation ou de la suppression d’une application connectée, ou de la suppression d’un secret](#effects) ci-dessous.
    
    ![Un formulaire affichant deux codes clients générés aléatoirement.](/tableau/current/fr-ca/online/fr-ca/Img/connectedapp_details.png)

### Effets de la désactivation ou de la suppression d’une application connectée, ou de la suppression d’un secret

Pour rendre le contenu intégré visible par votre utilisateur ou activer l’accès API REST par le biais d’une application connectée, l’application connectée doit être activée et son secret généré. Si l’application connectée est utilisée dans votre application externe et est désactivée ou supprimée, ou si son secret est supprimé ou remplacé, les utilisateurs recevront une erreur 403.

Pour éviter ce problème, assurez-vous que l’application de connexion est activée et que le jeton JWT utilise l’ID et la valeur de secret corrects.

### Niveau d’accès (intégration des flux de travail uniquement)

Vous pouvez sélectionner l’un des deux types de projet lors de la configuration du niveau d’accès d’une application connectée. Le niveau d’accès contrôle le contenu pouvant être intégré.

- **Tous les projets :** Cette option permet d’intégrer le contenu de tous les projets.
- **Un seul projet :** Cette option permet d’intégrer uniquement le contenu du projet spécifié. Si le projet spécifié contient des projets imbriqués, l’incorporation de contenu dans ces projets imbriqués n’est pas activée.

**À propos de projets multiples**

À partir de février 2024 (Tableau 2024.1), vous pouvez activer le contenu de plusieurs projets dans une application connectée en utilisant seulement l’API REST de Tableau. Pour préciser les projets que vous souhaitez activer, utilisez les « ID de projet » dans la méthode [Créer une application connectée](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_connected_app.htm#create_connectedapp) ou [Mettre à jour une application connectée](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_connected_app.htm#update_connectedapp).

**Remarque :** Lorsque des projets multiples sont configurés pour votre application connectée, Tableau affiche **Projets multiples** comme niveau d’accès de l’application connectée. Si vous sélectionnez soit Uniquement un projet ou Tous les projets et mettez à jour l’application connectée, l’option « Projets multiples » ne sera plus visible. Si vous devez à nouveau configurer l’application connectée pour des projets multiples, vous devez utiliser l’API REST.

### Règles de liste d’autorisations de domaines (intégration de flux de travail uniquement)

La liste d’autorisations de domaines de l’application connectée vous permet de restreindre l’accès au contenu Tableau intégré à tous les domaines ou à certains domaines, d’exclure certains domaines ou encore de bloquer tous les domaines.

**Important :** Nous vous recommandons d’utiliser la liste d’autorisations de domaines comme bonne pratique de sécurité pour garantir que le contenu Tableau est intégré uniquement aux emplacements que vous autorisez.

#### Options de domaine

Vous pouvez sélectionner l’une des deux options lors de la configuration de la liste d’autorisations de domaines d’une application connectée :

- **Tous les domaines :** par défaut, cette option permet un accès illimité au contenu intégré.
- **Domaines spécifiques uniquement :** cette option vous permet de limiter l’accès au contenu intégré. Si vous utilisez cette option, suivez les règles de formatage spécifiées dans la section suivante, [Formatage de domaine](#domain_formatting).

#### Formatage de domaine

Dans la zone de texte de la liste des domaines autorisés, vous pouvez saisir un ou plusieurs domaines en utilisant les exemples de formatage ci-dessous.

**Remarque :** les règles de formatage de domaine s’appliquent également lors de l’utilisation des [méthodes Connect App](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_connected_app.htm) dans l’API REST de Tableau.

Voici quelques exemples de formatage basés sur des scénarios courants :

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Pour spécifier...</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Exemple</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Intégration de l’accès</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Plage de domaines</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">*.myco.com</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Le contenu intégré est accessible à partir de tous les sous-domaines sous myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tous les ports</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com:*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Le contenu intégré est accessible à partir de tous les ports dans myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Port spécifique</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com:8080</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Le contenu intégré est accessible à partir du port 8080 dans myco.com uniquement.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Plusieurs domaines discrets</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com<br>events.myco.com<br>ops.myco.com<br></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Le contenu intégré est accessible à partir des trois domaines.</p><p><b>Remarque&nbsp;:</b> lorsque vous spécifiez plusieurs domaines, tapez chaque domaine sur une nouvelle ligne ou séparez les domaines par un espace. Pour l’API REST, les domaines doivent être séparés par un espace.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Trafic sécurisé uniquement</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Le contenu intégré est accessible en toute sécurité quel que soit le domaine.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Trafic sécurisé vers tous les ports pour une gamme de domaines</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://*myco.com:* (en anglais uniquement)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Le contenu intégré est accessible en toute sécurité à partir de tous les ports de tous les sous-domaines de myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Aucun domaine</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">[no domains]</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">L’accès au contenu intégré est bloqué.</td></tr></tbody></table>

### Problèmes connus (intégration des flux de travail uniquement)

Il existe quelques problèmes connus à l’utilisation des applications connectées. Ils seront corrigés dans une future version.

- **Fonctionnalités de la barre d’outils :** lorsque le paramètre de barre d’outils est défini pour le contenu intégré, les fonctionnalités de la barre d’outils ne fonctionneront pas toutes. Pour contourner ce problème, nous vous recommandons de masquer le paramètre de la barre d’outils comme dans l’exemple ci-dessous.
    
    <tableau-viz id='tab-viz' src='https://online.tableau.com/t/<your\_site>/...'
    	toolbar='hidden'>
    </tableau-viz>

- **Sources de données publiées :** les sources de données publiées définies sur Inviter l’utilisateur pour les informations d’identification de la base de données ne s’afficheront pas. Pour contourner ce problème, si possible, nous recommandons aux propriétaires de sources de données d’intégrer à la place leurs informations d’identification pour la base de données.

- **Objets Parlez aux données dans les tableaux de bord intégrés :** les objets Parlez aux données dans les tableaux de bord intégrés ne se chargent pas. (En février 2024 (Tableau 2024.1), Tableau a retiré Ask Data.)
- **Métriques et listes d’autorisations de domaine :** les vues de métriques intégrées s’afficheront malgré les restrictions d’accès pouvant être spécifiées dans les listes d’autorisations de domaine des applications connectées. **Remarque :** les données de métriques accessibles à partir des barres d’outils des vues intégrées fonctionneront comme prévu. (En octobre 2023 (Tableau 2023.3), Tableau a retiré la possibilité d’intégrer des métriques.)

## Résolution des problèmes

Vous pouvez consulter la section [Résoudre les problèmes liés aux applications connectées - Confiance directe](https://help.tableau.com/current/online/fr-ca/connected_apps_troubleshoot.htm) pour connaître les erreurs pouvant être associées à l’application connectée et les étapes de dépannage suggérées.