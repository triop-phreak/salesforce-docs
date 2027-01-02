---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5337e1b2d3e7891ecd7eb75323b11342be62add8237bdd9ef209904cfa8ced5c
title: Résoudre les problèmes liés aux abonnements
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/subscribe_trouble.md
canonical_url: https://help.tableau.com/current/online/fr-ca/subscribe_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f124069d4d0c0f9e9b71f6979dccf231ce5e48679695f8e1989c8d439def28d
description: Troubleshoot problems with subscription delivery, subscription images, and suspended subscriptions.
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes liés aux abonnements

## "L’instantané de la vue reçu dans ce courriel ne fonctionne pas normalement".

Plusieurs raisons peuvent expliquer la réception d’un abonnement avec ce message d’erreur :

- **Données d’identification manquantes :** certaines vues sont publiées avec des données d’identification intégrées.Le message d’erreur ci-dessus peut vous être envoyé si les données d’identification intégrées sont obsolètes ou si la vue a été republiée sans les données d’identification intégrées.
- **Base de données temporairement inactive :** Si la vue dispose d’une connexion à la base de données en direct et que cette dernière était temporairement inactive lors de la génération de l’abonnement, il est possible que vous receviez l’erreur ci-dessus.

## Impossible de voir les images dans un courriel

Pour que les images de contenu s’affichent dans un courriel d’abonnement, les utilisateurs abonnés aux vues, en plus des autorisations Afficher , doivent également disposer des autorisations Télécharger l’image/le PDF.Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/online/fr-ca/permissions.htm#permissioncapabilities).

## Impossible de visualiser les extensions ou les objets Pulse

Dans la version 2026.1 de Tableau Cloud et ses versions ultérieures, vous pouvez télécharger des vues qui incluent des extensions ou des objets de tableau de bord Pulse, ou vous y abonner.Cette fonctionnalité a été étendue dans Tableau 2026.3 pour inclure les images miniatures des classeurs nouvellement publiés, les courriels d’alerte de données et les exportations d’images pilotées par l’API REST.

Depuis Tableau Server 2026.3.1, cette fonctionnalité d’exportation étendue peut être utilisée pour les déploiements de Tableau Server et la prise en charge de la génération de sorties statiques pour les vues contenant des zones d’extension.Cette mise à jour active la génération de sorties statiques qui reflètent fidèlement les extensions, les zones Web, les applications de données et les objets d’image.Comme Tableau Cloud, elle prend en charge les téléchargements des utilisateurs, les abonnements, les images miniatures, les alertes basées sur les données et les sorties de l’API REST.

Dans certains cas, les sorties nouvellement générées affichent néanmoins des objets Web vides si la compatibilité ne répond pas aux exigences.

Si vos objets Web sont vides, vérifiez ces exigences de compatibilité :

**Types d’extensions :**

- **Tableau Cloud :** seules les extensions de confiance Tableau (disponibles dans Tableau Exchange) et les objets de tableau de bord Pulse sont pris en charge.Si le tableau de bord utilise une extension réseau, l’objet apparaît vide dans l’image de l’abonnement.
- **Tableau Server :** les objets de tableau de bord Pulse ne sont pas pris en charge et apparaissent vides.Les extensions réseau, les extensions auto-hébergées ou hébergées par un partenaire, les objets Page Web et les objets image Web sont pris en charge s’ils sont accessibles dans Tableau Server.Un objet apparaît vide si vos stratégies réseau ou vos paramètres de pare-feu bloquent l’accès à son contenu.Contactez votre administrateur de serveur pour confirmer l’accès.

**Disponibilité du service (Tableau Server) :** les extensions et le contenu Web dans les abonnements sont rendus par le service d’instantané de contenu Web.Lorsque le service est désactivé par un administrateur, ces objets restent vides : l’abonnement se rabat alors sur l’exportation héritée d’images.Contactez votre administrateur de serveur pour confirmer que le service est activé.

**Vues ou extensions lentes :** lorsque la durée de chargement des vues Tableau complexes ou du contenu Web est plus longue, le service d’instantané de contenu Web peut capturer l’image avant la fin du rendu.Les images instantanées peuvent alors afficher un indicateur de chargement ou des zones incomplètes.Pour éviter ce problème, optimisez la vue grâce aux méthodes standard de résolution des problèmes de performances pour réduire le temps de chargement.

**État de la vue :** les abonnements sont rendus en fonction de la version publiée de la vue ou d’une vue personnalisée enregistrée.Les modifications ou les sélections non enregistrées n’apparaissent pas dans le courriel d’abonnement.

**Format du fichier d’exportation :** les extensions et les objets Pulse ne sont rendus que dans les abonnements livrés sous forme d’image. Les pièces jointes PDF ne les prennent pas en charge actuellement.De plus, seul le format PNG est actuellement pris en charge dans les exportations via l’API REST contenant des zones d’extension. Les développeurs ne doivent pas spécifier le format SVG pour ces exportations.

**Enregistrement du classeur :** lorsqu’une extension de visualisation est ajoutée dans la création Web, enregistrez le classeur pour que le moteur d’abonnement accède au nouveau contenu.De même, si d’anciens classeurs publiés affichent des images miniatures vides, il suffit de les republier manuellement pour actualiser leurs images miniatures dans Tableau Cloud et Tableau Server.

## Impossible de s’abonner

Si vous visualisez une vue sur Tableau Server et que celle-ci dispose d’une icône d’abonnement (![Icône d’abonnement.](/tableau/current/fr-ca/online/fr-ca/Img/subscribe_icon.png)) dans le coin supérieur droit, vous pouvez vous y abonner.

Pour que vous puissiez vous abonner à une vue, la vue à laquelle vous vous abonnez doit avoir des identifiants intégrés pour sa source de données, ou ne pas s’appuyer du tout sur des identifiants.Un classeur qui se connecte à un extrait qui n’a pas été actualisé, par exemple, ou un classeur dont les données sont dans un fichier qui lui a été incorporé au moment de sa publication.L’intégration des informations d’identification se passe au niveau de Tableau Desktop (consultez l’[Aide de Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/publishing_sharing_authentication.htm) pour en savoir plus).

## Icône Sans abonnement

Il est possible de voir une vue mais sans pouvoir s’y abonner.Ce phénomène peut avoir

- **La vue utilise une connexion à la base de données en direct :** Les abonnements ne sont pas disponibles pour les vues avec connexions à la base de données en direct, où vous êtes invité à saisir vos identifiants pour la base de données lorsque vous cliquez sur la vue pour la première fois.Tout abonnement inclut une vue (ou un classeur), des données et une programmation.Afin d’être en mesure d’expédier les données requises pour la vue, Tableau Server doit disposer des identifiants intégrés pour la base de données, sauf si elle n’en exige pas.Tableau Server ne dispose pas de données d’identification pour les connexions de base de données en direct, seuls les utilisateurs en ont. C’est pour cette raison que vous pouvez vous abonner uniquement aux vues qui ne demandent pas de données d’identification ou qui les ont intégrées.
- **Une connexion de base de données en direct utilise l’authentification OAuth** : un utilisateur pourrait ne pas s’abonner à la vue si l’identifiant OAuth n’est pas intégré à la source de données en direct ou n’est pas enregistré dans le trousseau utilisateur, ou si le jeton d’actualisation OAuth a expiré.

## Pièces jointes manquantes

Vous pouvez ajouter une pièce jointe PDF à votre abonnement si votre administrateur l’a activé.Si la pièce jointe PDF est manquante dans l’abonnement, il est possible que la taille du PDF dépasse la limite de taille maximale du courriel.Dans Tableau Cloud, une taille maximale de courriel de 2 Mo est appliquée à chaque site.Pour plus de détails, consultez [Capacité de Tableau Cloud](https://help.tableau.com/current/online/fr-ca/to_site_capacity.htm)  

Depuis Tableau 2024.1, vous pouvez envoyer des courriels avec votre propre serveur d’envoi, ce qui vous permettra d’envoyer des pièces jointes d’une taille maximale de 10 Mo.

Pour activer cette fonctionnalité, accédez aux paramètres du site. Recherchez la section Personnaliser les notifications par courriel et cochez la case située à côté de Utilisez votre serveur SMTP.

Remarque : Si vous utilisez votre propre serveur d’envoi, Tableau tentera d’envoyer un courriel d’abonnement avec un sous-ensemble de la pièce jointe inférieur à la limite de 10 Mo, mais cela n’est pas garanti.Si Tableau ne parvient pas à envoyer la pièce jointe, vous verrez un message vous informant que la pièce jointe est trop volumineuse pour être envoyée.

## Abonnements suspendus

Par défaut, un abonnement est suspendu après 5 échecs consécutifs d’abonnement.

### Reprendre des abonnements suspendus

Les propriétaires d’abonnement peuvent reprendre les abonnements :

- depuis l’onglet Mon abonnement dans Paramètres de contenu
- depuis l’onglet Abonnements par classeur

Lorsqu’un abonnement reprend, le nombre d’échecs d’alerte revient à zéro.L’évaluation suivante de l’abonnement se produit lors de la prochaine évaluation programmée.

### Impossible de définir la fréquence d’abonnement sur « Lors de l’actualisation des données »

Vous pouvez configurer les abonnements pour qu’ils s’exécutent lors de l’actualisation d’un extrait si le classeur utilise une connexion à un extrait publié.Lors de la création ou de la modification d’un abonnement, vous ne verrez peut-être pas l’option Fréquence si le classeur utilise :

- Une actualisation d’extrait via Tableau Bridge
- Plusieurs actualisations d’extraits
- Une connexion de données en direct

**Remarque :** si la source de données d’un classeur contient plusieurs connexions, une connexion vers un extrait publié et l’autre connexion nécessitant Tableau Bridge, vous pourrez peut-être définir la fréquence d’abonnement sur Lors de l’actualisation des données.S’il est sélectionné, l’abonnement s’exécute sur l’actualisation d’extrait, et non l’actualisation Tableau Bridge.

## Avertissements sur la qualité des données ou étiquettes de sensibilité manquants

Des avertissements sur la qualité des données et des étiquettes de sensibilité sont inclus dans les courriels d’abonnement dans les cas suivants :

- Tableau Server ou Tableau Cloud est sous licence avec Gestion des données.Pour plus d’informations, consultez [À propos de Gestion des données](https://help.tableau.com/current/online/fr-ca/dm_overview.htm).
- Tableau Catalog est activé.Pour plus d’informations, consultez [Activer Tableau Catalog](https://help.tableau.com/current/online/fr-ca/dm_catalog_enable.htm).
- Dans les paramètres du site, la case à cocher sous Étiquettes de données à haute visibilité dans les abonnements aux vues et aux classeurs est sélectionnée.(Dans les versions antérieures, la case à cocher se trouve sous Avertissements sur la qualité des données dans les abonnements.)