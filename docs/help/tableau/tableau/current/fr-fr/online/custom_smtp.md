---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f1fddbf119b53b3b6ec764a1b0eb5f60915cd1171fa71e98de86caef013b466
title: Utiliser un serveur SMTP personnalisé pour les notifications par e-mail
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/custom_smtp.md
canonical_url: https://help.tableau.com/current/online/fr-fr/custom_smtp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 412213c688d7e403455c474024aae4f69c76c19ad46f91e81186adbad8c3d7e8
description: Route Tableau Cloud email notifications through your own custom SMTP server.
---
[Passer au contenu principal](#main-content)

# Utiliser un serveur SMTP personnalisé pour les notifications par e-mail

Tableau Cloud envoie des notifications par e-mail lorsque les utilisateurs s’abonnent à des classeurs et des vues ou reçoivent des alertes basées sur les données. Par défaut, ces e-mails proviennent d’un serveur de messagerie Tableau intégré (`@cloudmail.tableau.com`).

Vous pouvez mettre à jour ce paramètre pour acheminer les e-mails via votre propre serveur SMTP (Simple Mail Transfer Protocol). Avec un serveur personnalisé, les notifications proviennent de votre domaine et les pièces jointes d’abonnement peuvent atteindre 10 Mo au lieu des 2 Mo par défaut. Tableau Cloud prend en charge l’authentification de base et OAuth 2.0 pour Microsoft SMTP.

## Conditions préalables

Avant d’utiliser un serveur de messagerie personnalisé, vérifiez que vous disposez d’un accès administrateur de site à votre site. La passerelle de messagerie et les filtres anti-spam de votre entreprise doivent autoriser les e-mails provenant de valeurs de domaine et d’expéditeur spécifiques que vous configurez dans les paramètres de votre site.

Votre réseau doit également autoriser le trafic entrant depuis ces adresses IP Tableau Cloud dédiées :

- `155.226.128.24/32`
- `155.226.128.25/32`
- `155.226.128.26/32`

En fonction de votre méthode d’authentification, collectez les informations requises :

### Exigences pour l’authentification de base

- **Adresse du serveur SMTP.** Par exemple : `mail.example.com`.
- **Numéro de port.** Utilisez le port `587` pour une livraison sécurisée.
- **Nom d’utilisateur et mot de passe.** Correspond à l’identité du compte de la boîte aux lettres d’envoi.

### Configuration requise d’OAuth 2.0 pour Microsoft SMTP

- **Adresse du serveur SMTP.** Il s’agit généralement de `smtp.office365.com`.
- **Numéro de port.** Utilisez le port `587` pour une livraison sécurisée.
- **Identifiants de l’application Microsoft Entra et autorisations d’API.** Vous avez besoin des paramètres suivants : `Client ID`, `Client Secret` et `Tenant ID`. Votre administrateur Microsoft doit enregistrer l’application dans le Centre d’administration Microsoft Entra et attribuer les autorisations de messagerie spécifiques requises pour l’accès SMTP. Si votre équipe n’a pas encore configuré ces paramètres, consultez [Authentifier une application IMAP, POP ou SMTP à l’aide d’OAuth](https://learn.microsoft.com/fr-fr/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the-pop-imap-or-smtp-permissions-to-your-microsoft-entra-application) sur Microsoft Learn pour connaître les étapes exactes d’attribution des autorisations.

**Remarque :** ces exigences concernent une application tierce et sont susceptibles de modification sans que nous en ayons connaissance. Si les noms de champs ou les étiquettes ne correspondent pas à votre Centre d’administration Microsoft Entra, reportez-vous à la documentation de Microsoft.

## Configurer des paramètres SMTP personnalisés dans Tableau Cloud

Pour utiliser un serveur SMTP personnalisé pour votre site :

1. Connectez-vous à votre site Tableau Cloud en tant qu’administrateur de site.
2. Dans le panneau de navigation, cliquez sur Paramètres.
3. Dans l’onglet Général, faites défiler jusqu’à la section Personnaliser les notifications par e-mail.
4. Sélectionnez l’option Utilisez votre serveur SMTP (les liens redirigent vers le domaine que vous définissez).
5. Entrez l’adresse de votre serveur de messagerie dans le champ Adresse du serveur SMTP.
6. Entrez votre port réseau dans le champ Numéro de port.
7. Sélectionnez l’un des choix de méthode d’authentification SMTP :
    
    - **Authentification de base :** entrez le nom d’utilisateur et le mot de passe du compte de messagerie.
    - **OAuth 2.0 pour Microsoft SMTP :** entrez vos valeurs LocataireMicrosoft, ID clientet Secret client exactement telles qu’elles apparaissent dans le Centre d’administration Microsoft Entra.
8. Entrez le nom de domaine que Tableau Cloud doit utiliser pour les liens de navigation dans le champ Domaine utilisé pour les liens.
9. Entrez un Nom de l’expéditeur de l’e-mail et un Nom local ou adresse e-mail pour personnaliser la ligne d’expédition de vos notifications.
10. Sélectionnez la case Inclure les liens dans les e-mails de notification si vous souhaitez inclure des liens renvoyant vers Tableau Cloud. Un lien de désabonnement est toujours inclus.
11. Sélectionnez Enregistrer.

## Références des champs SMTP

Utilisez cette table pour mapper vos paramètres de messagerie aux champs de Tableau Cloud :

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 70%;"><col></colgroup><tbody><tr><th>Nom de champ</th><th>Description</th></tr><tr><td>Adresse du serveur SMTP</td><td>L’adresse de votre serveur de messagerie sortante. Par exemple&nbsp;: <code>smtp.office365.com</code>.</td></tr><tr><td>Numéro de port</td><td>Port réseau que votre serveur utilise pour la messagerie sécurisée.</td></tr><tr><td>Méthode d’authentification SMTP</td><td>Type de sécurité de votre boîte aux lettres. <span class="uicontrol">Authentification de base</span> ou <span class="uicontrol">OAuth&nbsp;2.0 pour Microsoft SMTP</span>.</td></tr><tr><td>Locataire</td><td>ID de locataire pour l’enregistrement de votre application Microsoft. Ce champ n’apparaît que pour OAuth 2.0.</td></tr><tr><td>ID client</td><td>ID d’application pour l’enregistrement de votre application Microsoft. Ce champ n’apparaît que pour OAuth 2.0.</td></tr><tr><td>Secret client</td><td>Valeur secrète, également appelée mot de passe de l’application, générée pour l’enregistrement de votre application Microsoft. Ce champ n’apparaît que pour OAuth 2.0.</td></tr><tr><td>Domaine utilisé pour les liens</td><td>Le nom de domaine que <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> ajoute aux liens de navigation à l’intérieur de vos e-mails.</td></tr><tr><td>Nom de l’expéditeur de l’e-mail</td><td>Nom que les utilisateurs voient dans la ligne d’expédition de leur boîte de réception. par exemple <code>Internal Analytics Alerts</code>.</td></tr><tr><td>Nom local ou adresse e-mail</td><td>L’adresse e-mail qui envoie les messages, par exemple <code>no-reply@yourdomain.com</code>.</td></tr><tr><td>Inclure les liens dans les e-mails de notification</td><td>L’option permettant d’ajouter des liens envoyant à la vue dans le texte de l’e-mail. Un lien de désabonnement est toujours inclus.</td></tr></tbody></table>

## Rétablir le serveur de messagerie Tableau par défaut

Pour arrêter d’utiliser votre configuration SMTP personnalisée, sélectionnez l’option Serveur de messagerie Tableau par défaut dans les paramètres de votre site.

Vérifiez que les stratégies de sécurité de votre organisation autorisent le trafic à partir de ces adresses afin d’éviter le blocage des comptes utilisateur et les échecs de livraison :

- **Domaine par défaut :** `@cloudmail.tableau.com`
- **Adresses IP par défaut :** `54.240.86.205`, `54.240.86.204`, `54.240.119.142` et `54.240.119.141`

## Résolution des problèmes des connexions SMTP personnalisées

### Pièces jointes manquantes ou partielles

Les serveurs SMTP personnalisés prennent en charge les pièces jointes d’abonnement jusqu’à 10 Mo. Si un classeur dépasse cette taille, Tableau Cloud tente d’envoyer une pièce jointe partielle. Si la pièce jointe est encore trop volumineuse pour être remise, l’abonné reçoit une notification d’erreur.

### L’envoi d’e-mails cesse

Si le mot de passe de votre compte SMTP personnalisé change ou si votre secret client Microsoft expire, la négociation d’authentification échoue et Tableau Cloud cesse d’envoyer des notifications. Pour éviter les interruptions de service, révisez régulièrement le cycle de vie de vos identifiants.