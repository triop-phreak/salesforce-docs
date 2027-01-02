---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1b12212023e695b44cc465019d699b0df3557b764385d73f46306466ef175d5
title: Utiliser un serveur SMTP personnalisé pour les notifications par courriel
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/custom_smtp.md
canonical_url: https://help.tableau.com/current/online/fr-ca/custom_smtp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb55274efd25ccbc461159e7d6bf8daf6b234924ea63ec310560f27d404cb0ea
description: Route Tableau Cloud email notifications through your own custom SMTP server.
---
[Passer au contenu principal](#main-content)

# Utiliser un serveur SMTP personnalisé pour les notifications par courriel

Tableau Cloud envoie des notifications par courriel lorsque les utilisateurs s’abonnent à des classeurs et des vues, ou qu’ils reçoivent des alertes basées sur les données. Par défaut, ces courriels proviennent d’un serveur de messagerie Tableau intégré (`@cloudmail.tableau.com`).

Vous pouvez mettre à jour ce paramètre pour acheminer les courriels via votre propre serveur SMTP (Simple Mail Transfer Protocol). Avec un serveur personnalisé, les notifications proviennent de votre domaine et les pièces jointes aux abonnements peuvent atteindre 10 Mo au lieu de 2 Mo par défaut. Tableau Cloud prend en charge l’authentification de base et OAuth 2.0 pour Microsoft SMTP.

## Conditions préalables

Avant d’utiliser un serveur de messagerie personnalisé, vérifiez que vous disposez d’un accès administrateur de site à votre site. La passerelle de messagerie et les filtres antipourriels de votre entreprise doivent autoriser les courriels provenant de valeurs de domaine et d’expéditeur spécifiques que vous configurez dans les paramètres de votre site.

Votre réseau doit également autoriser le trafic entrant depuis ces adresses IP Tableau Cloud spécifiques :

- `155.226.128.24/32`
- `155.226.128.25/32`
- `155.226.128.26/32`

Selon votre méthode d’authentification, collectez les informations requises :

### Configuration requise pour l’authentification de base

- **Adresse du serveur SMTP.** Par exemple, `mail.example.com`.
- **Numéro de port.** Utilisez le port `587` pour assurer un envoi sécurisé.
- **Nom d’utilisateur et mot de passe.** Il s’agit de l’identité du compte de boîte aux lettres d’envoi.

### Configuration requise pour OAuth 2.0 pour Microsoft SMTP

- **Adresse du serveur SMTP.** Il s’agit généralement de `smtp.office365.com`.
- **Numéro de port.** Utilisez le port `587` pour assurer un envoi sécurisé.
- **Informations d’identification de l’application Microsoft Entra et autorisations de l’API.** Vous avez besoin d’un `Client ID`, d’un `Client Secret` et d’un `Tenant ID`. Votre administrateur Microsoft doit enregistrer l’application dans le Centre d’administration Microsoft Entra et lui attribuer certaines autorisations de messagerie requises pour l’accès SMTP. Si votre équipe n’a pas encore configuré ces paramètres, consultez [Authentifier une application IMAP, POP ou SMTP à l’aide d’OAuth](https://learn.microsoft.com/fr-ca/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the-pop-imap-or-smtp-permissions-to-your-microsoft-entra-application) sur Microsoft Learn pour connaître les étapes exactes d’attribution des autorisations.

**Remarque :** cette configuration concerne une application tierce et peut changer à notre insu. Si les noms de champs ou les étiquettes ne correspondent pas à ceux de votre centre d’administration Microsoft Entra, consultez la documentation de Microsoft.

## Configurer des paramètres SMTP personnalisés dans Tableau Cloud

Pour utiliser un serveur SMTP personnalisé pour votre site :

1. Connectez-vous à site Tableau Cloud en tant qu’administrateur de site.
2. Dans le volet de navigation, sélectionnez Paramètres.
3. Dans l’onglet Général, faites défiler jusqu’à la section Personnaliser les notifications par courriel.
4. Sélectionnez l’option Utiliser votre serveur SMTP (les liens renvoient vers le domaine défini).
5. Entrez l’adresse de votre serveur de messagerie dans le champ Adresse du serveur SMTP.
6. Entrez votre port réseau dans le champ Numéro de port.
7. Sélectionnez l’un des choix de méthode d’authentification SMTP :
    
    - **Authentification de base :** Entrez le nom d’utilisateur et le mot de passe du compte de messagerie.
    - **OAuth 2.0 pour Microsoft SMTP :** Entrez vos valeurs de locataire Microsoft, d’ID client et de secret client telles qu’elles figurent dans le centre d’administration Microsoft Entra.
8. Entrez le nom de domaine que vous souhaitez voir Tableau Cloud utiliser pour les liens hypertexte de navigation dans le champ Domaine utilisé pour les liens.
9. Entrez un Nom d’expéditeur du courriel et un Nom local du courriel ou adresse de courriel pour personnaliser la ligne « De » de vos notifications.
10. Cochez la case Inclure les liens dans les courriels de notification si vous souhaitez inclure des liens renvoyant vers Tableau Cloud. Un lien de désabonnement est toujours inclus.
11. Sélectionnez Enregistrer.

## Référence du champ SMTP

Utilisez cette table pour établir la correspondance entre vos paramètres de messagerie et les champs de Tableau Cloud :

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 70%;"><col></colgroup><tbody><tr><th>Nom du champ</th><th>Description</th></tr><tr><td>Adresse du serveur SMTP</td><td>L’adresse de votre serveur de messagerie sortante. Par exemple, <code>smtp.office365.com</code>.</td></tr><tr><td>Numéro de port</td><td>Port réseau que votre serveur utilise pour la messagerie sécurisée.</td></tr><tr><td>Méthodes d’authentification SMTP</td><td>Type de sécurité de votre boîte aux lettres. <span class="uicontrol">Authentification de base</span> ou <span class="uicontrol">OAuth&nbsp;2.0 pour Microsoft SMTP</span>.</td></tr><tr><td>Locataire</td><td>ID de locataire pour l’enregistrement de votre application Microsoft. Ce champ n’apparaît que pour OAuth&nbsp;2.0.</td></tr><tr><td>ID client</td><td>ID de l’application pour l’enregistrement de votre application Microsoft. Ce champ n’apparaît que pour OAuth&nbsp;2.0.</td></tr><tr><td>Code secret client</td><td>Valeur secrète, également appelée mot de passe de l’application, générée pour l’enregistrement de votre application Microsoft. Ce champ n’apparaît que pour OAuth&nbsp;2.0.</td></tr><tr><td>Domaine utilisé pour les liens</td><td>Le nom de domaine <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> est intégré aux liens de navigation figurant dans vos courriels.</td></tr><tr><td>Nom de l’expéditeur du courriel</td><td>Nom qui s’affiche pour les utilisateurs dans la ligne «&nbsp;De&nbsp;» de leur boîte de réception. Par exemple, <code>Internal Analytics Alerts</code>.</td></tr><tr><td>Nom local du courriel ou adresse de courriel</td><td>L’adresse de courriel qui envoie les messages, par exemple <code>no-reply@yourdomain.com</code>.</td></tr><tr><td>Inclure les liens dans les courriels de notification</td><td>L’option permettant d’ajouter des liens dans le texte du courriel qui renvoient à la vue. Un lien de désabonnement est toujours inclus.</td></tr></tbody></table>

## Rétablir le serveur de messagerie Tableau par défaut

Pour cesser d’utiliser votre configuration SMTP personnalisée, sélectionnez l’option Serveur de messagerie Tableau par défaut dans les paramètres de votre site.

Vérifiez que les stratégies de sécurité de votre organisation autorisent le trafic provenant de ces adresses pour éviter le blocage des comptes utilisateur et les échecs de livraison :

- **Domaine par défaut :** `@cloudmail.tableau.com`
- **Adresses IP par défaut :** `54.240.86.205`, `54.240.86.204`, `54.240.119.142`et `54.240.119.141`

## Résolution des problèmes des connexions SMTP personnalisées

### Pièces jointes manquantes ou partielles dans les courriels

Les serveurs SMTP personnalisés prennent en charge les pièces jointes d’abonnement jusqu’à 10 Mo. Si un classeur dépasse cette taille, Tableau Cloud tente d’envoyer une pièce jointe partielle. Si la pièce jointe est encore trop volumineuse pour être acheminée, l’abonné reçoit une notification d’erreur.

### Interruption de l’envoi de courriels

Si le mot de passe de votre compte SMTP personnalisé change ou si votre secret client Microsoft expire, la négociation d’authentification échoue et Tableau Cloud cesse d’envoyer des notifications. Pour éviter les interruptions de service, examinez régulièrement les cycles de vie de vos identifiants.