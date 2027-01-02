---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d6d786300b804b563d73b4878096317076daf82c48707b3a81fa64d0320bef5
title: Configurer SAML pour le composant Lightning Web pour une visualisation Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/saml_config_TOL_LWC.md
canonical_url: https://help.tableau.com/current/online/fr-ca/saml_config_TOL_LWC.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62e55d65f31474789c62f5890e1477f1fc526929c8aecefa10994f905b38d297
description: Configure SAML for the Tableau Viz Lightning Web Component on Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Configurer SAML pour le composant Lightning Web pour une visualisation Tableau

Tableau fournit un composant Web Lightning (LWC) pour l’intégration d’une visualisation Tableau dans une page Salesforce Lightning.

Cette rubrique décrit comment activer une expérience SSO pour les visualisations Tableau intégrées dans une page Salesforce Lightning. L’authentification SSO pour le scénario Tableau Viz LWC nécessite une configuration SAML. Le fournisseur d’identités SAML utilisé pour l’authentification Tableau doit être le fournisseur d’identités Salesforce ou le même fournisseur d’identités que celui utilisé pour votre instance Salesforce.

Dans ce scénario, les administrateurs Salesforce peuvent faire glisser et déposer Tableau Viz LWC dans la page Lightning pour intégrer une visualisation. Toute vue qui est disponible pour eux sur Tableau Cloud peut être affichée dans le tableau de bord en entrant l’URL intégrée à la vue.

Lorsque l’authentification unique (SSO) est configurée pour Tableau Viz LWC sur Tableau Cloud, l’expérience utilisateur est transparente: une fois que l’utilisateur s’est connecté à Salesforce, les vues Tableau intégrées fonctionnent sans authentification supplémentaire sur Tableau Cloud.

Si SSO n’est pas configuré, les utilisateurs doivent se réauthentifier sur Tableau Cloud pour afficher les visualisations intégrées depuis Tableau Cloud.

**Remarque :** les utilisateurs configurés avec l’[Authentification Salesforce](https://help.tableau.com/current/online/fr-ca/security_auth_sfdc.htm) doivent s’authentifier à nouveau sur Tableau Cloud pour afficher les visualisations intégrées dans Tableau Cloud.

## Exigences

- Le fournisseur d’identités SAML utilisé pour l’authentification Tableau doit être le fournisseur d’identités Salesforce ou le même fournisseur d’identités que celui utilisé pour votre instance Salesforce.
- SAML doit être configuré sur Tableau Cloud. Consultez [Activer l’authentification SAML sur un site ou sur TCM](https://help.tableau.com/current/online/fr-ca/saml_config_site.htm).
- SAML doit être configuré pour Salesforce.
- Installez le composant Lightning Web pour une visualisation Tableau. Consultez [Intégrer des vues Tableau dans Salesforce](https://help.tableau.com/current/pro/desktop/fr-ca/embed_ex_lwc.htm).

## Configuration du flux de travail d’authentification

Vous serez peut-être amené à effectuer des configurations supplémentaires pour optimiser l’expérience de connexion des utilisateurs souhaitant accéder à Lightning avec des vues Tableau intégrées.

Si vous attachez de l’importance à une expérience utilisateur d’authentification transparente, vous devrez effectuer quelques paramétrages supplémentaires. Dans ce contexte, « transparent » signifie que les utilisateurs accédant à la page Lightning de Salesforce où l’authentification SSO Tableau Viz LWC a été activée, ne seront pas tenus d’effectuer une action pour afficher la vue Tableau intégrée. Dans le scénario transparent, si l’utilisateur est connecté à Salesforce, les vues Tableau intégrées s’affichent sans action supplémentaire de l’utilisateur . Ce scénario est activé par l’_authentification dans une trame_.

Pour une expérience utilisateur transparente, vous devrez activer l’authentification dans une trame sur Tableau Cloud et votre IdP. Les sections ci-dessous décrivent comment configurer l’authentification dans une trame.

D’autre part, dans certains cas, les utilisateurs interagissent avec la page Lightning, ce qui les oblige à cliquer sur un bouton « Connexion » pour afficher la vue Tableau intégrée. Ce scénario, dans lequel un utilisateur doit effectuer une autre action pour afficher la vue Tableau intégrée, est appelée authentification contextuelle.

![Fenêtre contextuelle de connexion à Tableau Online.](/tableau/current/fr-ca/online/fr-ca/Img/lwc-pop-up.png)

L’authentification contextuelle est l’expérience utilisateur par défaut si vous n’activez pas l’authentification dans une trame.

## Activer l’authentification dans une trame sur Tableau Cloud

Avant d’activer l’authentification dans une trame sur Tableau Cloud, vous devez avoir déjà configuré et activé SAML.

1. Connectez-vous à votre site Tableau Cloud en tant qu’administrateur de site, et sélectionnez Paramètres > Authentification.
2. Sur l’onglet **Authentification**, cliquez sur le bouton Nouvelle configuration, sélectionnez SAML dans la liste déroulante Authentification, puis entrez un nom pour la configuration.
3. Accédez plus bas à l’étape **4\. Choisir la valeur par défaut pour les vues intégrées (facultatif)** et sélectionnez la case d’option **S’authentifier à l’aide d’une trame en ligne (iFrame)**.

![Sélection du paramètre « Choisir la valeur par défaut pour les vues intégrées » et de l’option permettant de s’authentifier à l’aide d’une trame en ligne.](/tableau/current/fr-ca/online/fr-ca/Img/lwc-embedd-tol.png)

**Attention :** Les trames en ligne peuvent être vulnérables aux attaques par détournement de clic. Le _détournement de clic_ est un type d’attaque contre les pages Web dans lesquelles l’attaquant tente d’inciter les utilisateurs à cliquer ou à saisir du contenu en affichant la page à attaquer dans une couche transparente sur une page non associée. Dans le contexte de Tableau Cloud, un intrus pourrait tenter une attaque par détournement de clic dans le but de capturer les identifiants d’un utilisateur ou d’inciter un utilisateur authentifié à modifier des paramètres. Pour plus d’informations sur les attaques par détournement de clic, consultez [Détournement de clic](https://www.owasp.org/index.php/Clickjacking) (en anglais) sur le site Web d’OWASP (Open Web Application Security Project).

## Activer l’authentification dans une trame avec votre fournisseur d’identités SAML

Comme décrit ci-dessus, une expérience utilisateur d’authentification transparente avec Salesforce Mobile nécessite que l’IdP prenne en charge l’authentification dans une trame. Cette fonctionnalité peut également être appelée « intégration d’iframe » ou « protection des trames » du côté de l’IdP.

### Domaines de la liste d’autorisations de Salesforce

Dans certains cas, les IdP autorisent uniquement l’activation de l’authentification dans une trame par domaine. Dans ces cas, définissez les domaines génériques Salesforce suivants lorsque vous activez l’authentification dans une trame :

`*.force`

`*.visualforce`

### IdP Salesforce

L’IdP Salesforce prend en charge par défaut l’authentification dans une trame. Vous n’avez pas besoin d’activer ou de configurer l’authentification dans une trame dans la configuration Salesforce. Vous devez toutefois configurer Tableau Cloud pour l’authentification dans une trame comme décrit ci-dessus.

### IdP Okta

Voir _Intégrer Okta dans un iframe_ dans la rubrique du Centre d’aide Okta [Options de personnalisation générales](https://help.okta.com/en/prod/Content/Topics/Settings/settings-customization-general.htm).

### IdP Ping

Voir la rubrique de support Ping [Comment désactiver l’en-tête « X-Frame-Options=SAMEORIGIN » dans PingFederate](https://support.pingidentity.com/s/article/How-to-Disable-the-X-Frame-Options-SAMEORIGIN-Header-in-PingFederate).

### IdP OneLogin

Voir _Protection de trame_ dans l’article de la Base de connaissances OneLogin [Paramètres de compte pour les propriétaires de compte](https://onelogin.service-now.com/kb_view_customer.do?sysparm_article=KB0010304# :~ :text=Framing%20protection%20allows%20granular%20customization,a%20user%20agent%20can%20access.).

### IdP ADFS et EntraID

Microsoft a bloqué toute authentification dans une trame et il n’est pas possible de l’activer. Au lieu de cela, Microsoft prend en charge uniquement l’authentification contextuelle dans une deuxième fenêtre. En conséquence, le comportement contextuel peut être bloqué par certains navigateurs, ce qui obligera les utilisateurs à accepter les fenêtres contextuelles pour les sites `force.com` et `visualforce.com`.

## Application mobile Salesforce

Si vos utilisateurs interagissent principalement avec Lightning sur l’application mobile Salesforce, vous devez être conscient des scénarios suivants :

- L’application mobile Salesforce exige que vous configuriez SSO/SAML pour afficher une vue Tableau intégrée.
- L’application mobile Salesforce nécessite une authentification dans une trame. L’authentification contextuelle ne fonctionne pas. Au lieu de cela, les utilisateurs de l’application mobile Salesforce verront le bouton de connexion Tableau mais ne pourront pas se connecter à Tableau.
- L’application mobile ne fonctionnera pas sur l’IdP Azure AD et ADFS.
- Les utilisateurs équipés d’appareils Android devront se connecter pour afficher la visualisation Tableau intégrée la première fois, puis SSO fonctionnera comme prévu.