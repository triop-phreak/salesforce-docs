---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7961864e90e207f5c905a2c3bffc5199cf652d125a4e7262e3c4f84b7032a80b
title: Résoudre les problèmes liés aux abonnements
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/subscribe_trouble.md
canonical_url: https://help.tableau.com/current/online/fr-fr/subscribe_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 32a40f8babaf335a2c9a989ae4d9d38a92db0dd4a90b38a24b471ac1d8752e30
description: Troubleshoot problems with subscription delivery, subscription images, and suspended subscriptions.
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes liés aux abonnements

## "L’instantané de la vue reçu dans cet email ne fonctionne pas normalement".

Plusieurs raisons peuvent expliquer la réception d’un abonnement avec ce message d’erreur :

- **Données d’identification manquantes** : certaines vues sont publiées avec des données d’identification intégrées. Le message d’erreur ci-dessus peut vous être envoyé si les données d’identification intégrées sont obsolètes ou si la vue a été republiée sans les données d’identification intégrées.
- **Base de données temporairement inactive** : Si la vue dispose d’une connexion à la base de données en direct et que cette dernière était temporairement inactive lors de la génération de l’abonnement, il est possible que vous receviez l’erreur ci-dessus.

## Impossible de voir les images dans un e-mail

Pour que les images de contenu s’affichent dans un e-mail d’abonnement, les utilisateurs abonnés aux vues, en plus des autorisations Afficher, doivent également disposer des autorisations Télécharger l’image/le PDF. Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/online/fr-fr/permissions.htm#permissioncapabilities).

## Impossible de voir les extensions ou les objets Pulse

À partir de Tableau Cloud 2026.1, vous pouvez télécharger des vues ou vous abonner à des vues qui incluent des extensions ou des objets de tableau de bord Pulse. Cette fonctionnalité a été étendue dans Tableau 2026.3 de manière inclure les images miniatures des classeurs nouvellement publiés, les e-mails d’alerte et les exportations d’images pilotées par l’API REST.

À partir de Tableau Server 2026.3.1, cette fonctionnalité d’exportation étendue est disponible pour les déploiements de Tableau Server afin de prendre en charge la génération de sorties statiques pour les vues contenant des zones d’extension. Cette mise à jour permet de générer des sorties statiques qui reflètent fidèlement les extensions, les zones Web, les applications de données et les objets d’image. Tout comme Tableau Cloud, elle prend en charge les téléchargements des utilisateurs, les abonnements, les images miniatures, les alertes basées sur les données et les sorties de l’API REST.

Dans certaines conditions, les sorties nouvellement générées peuvent continuer d’afficher ces objets Web comme vides si les exigences de compatibilité ne sont pas respectées.

Si vos objets Web sont vides, vérifiez ces exigences de compatibilité :

**Types d’extensions :**

- **Tableau Cloud :** seules les extensions Tableau approuvées (disponibles dans Tableau Exchange) et les objets de tableau de bord Pulse sont pris en charge. Si le tableau de bord utilise une extension réseau, l’objet apparaît vide dans l’image de l’abonnement.
- **Tableau Server :** les objets de tableau de bord Pulse ne sont pas pris en charge et s’affichent vides. Les extensions réseau, les extensions auto-hébergées ou hébergées par des partenaires, les objets Page Web et les objets Image Web sont pris en charge si Tableau Server peut y accéder. Un objet apparaît vide si vos stratégies réseau ou vos paramètres de pare-feu bloquent l’accès à son contenu. Contactez l’administrateur de serveur pour confirmer l’accès.

**Disponibilité du service (Tableau Server) :** le rendu des extensions et du contenu Web dans les abonnements est assuré par le service d’instantané de contenu Web. Si un administrateur a désactivé le service, ces objets apparaissent vides, car l’abonnement revient à l’exportation d’image héritée. Contactez l’administrateur de serveur pour vérifier que le service est activé.

**Vues ou extensions à exécution longue :** lorsque des vues Tableau complexes ou du contenu rendu sur le Web mettent plus de temps à se charger, le service d’instantané de contenu Web peut capturer l’image avant la fin du rendu. Il peut en résulter des images d’instantané affichant un indicateur de chargement ou des zones incomplètes. Pour éviter ce problème, optimisez la vue à l’aide des pratiques standard pour résoudre les problèmes de performances et réduire le temps de chargement.

**État de la vue :** le rendu des abonnements s’effectue en fonction de la version publiée de la vue ou d’une vue personnalisée enregistrée. Les modifications ou les sélections non enregistrées n’apparaissent pas dans l’e-mail d’abonnement.

**Format de fichier d’exportation :** les objets d’extension et Pulse ne s’affichent que lorsque les abonnements sont fournis au format image, et ils ne sont actuellement pas pris en charge dans les pièces jointes au format PDF. De plus, le format PNG est actuellement le seul format pris en charge pour les exportations de l’API REST contenant des zones d’extension. Les développeurs doivent éviter de spécifier le format SVG pour ces exportations.

**Enregistrement des classeurs :** assurez-vous que le classeur est enregistré après l’ajout d’une extension de visualisation dans la création Web afin que le moteur d’abonnement puisse accéder au nouveau contenu. De même, si d’anciens classeurs publiés affichent des miniatures vides, la republication manuelle actualise leurs miniatures dans Tableau Cloud et Tableau Server.

## Impossible de s’abonner

Si vous visualisez une vue sur Tableau Server et que celle-ci dispose d’une icône d’abonnement (![Icône d’abonnement.](/tableau/current/fr-fr/online/fr-fr/Img/subscribe_icon.png)) dans le coin supérieur droit, vous pouvez vous y abonner.

Pour que vous puissiez vous abonner à une vue, la vue à laquelle vous vous abonnez doit avoir des informations d’identification intégrées pour sa source de données, ou ne pas s’appuyer du tout sur des informations d’identification. Un classeur qui se connecte à un extrait qui n’a pas été actualisé, par exemple, ou un classeur dont les données sont dans un fichier qui lui a été incorporé au moment de sa publication. L’intégration des informations d’identification se passe au niveau de Tableau Desktop (consultez l’[Aide de Tableau](https://help.tableau.com/current/pro/desktop/fr-fr/publishing_sharing_authentication.htm) pour en savoir plus).

## Icône Sans abonnement

Il est possible de voir une vue mais sans pouvoir s’y abonner. Ce phénomène peut avoir  :

- **La vue utilise une connexion à la base de données en direct** : les abonnements ne sont pas disponibles pour les vues avec connexions à la base de données en direct, où vous êtes invité à saisir vos identifiants pour la base de données lorsque vous cliquez sur la vue pour la première fois. Tout abonnement inclut une vue (ou un classeur), des données et une programmation. Afin d’être en mesure d’expédier les données requises pour la vue, Tableau Server doit disposer des identifiants intégrés pour la base de données, sauf si elle n’en exige pas. Tableau Server ne dispose pas de données d’identification pour les connexions de base de données en direct, seuls les utilisateurs en ont. C’est pour cette raison que vous pouvez vous abonner uniquement aux vues qui ne demandent pas de données d’identification ou qui les ont intégrées.
- **Une connexion de base de données en direct utilise l’authentification OAuth** : un utilisateur peut ne pas être en mesure de s’abonner à la vue si les informations d’identification OAuth ne sont pas intégrées avec la source de données en direct ou enregistrées avec le trousseau utilisateur, ou si le jeton d’actualisation OAuth a expiré.

## Pièces jointes manquantes

Vous pouvez ajouter une pièce jointe PDF à votre abonnement si votre administrateur l’a activé. Si la pièce jointe PDF est manquante dans l’abonnement, il est possible que la taille du PDF dépasse la limite de taille maximale d’email. Dans Tableau Cloud, une taille maximale d’e-mail de 2 Mo est appliquée à chaque site. Pour plus de détails, consultez [Capacité Tableau Cloud](https://help.tableau.com/current/online/fr-fr/to_site_capacity.htm).  

Depuis Tableau 2024.1, vous pouvez envoyer des e-mails avec votre propre serveur d’envoi, ce qui vous permet d’envoyer des pièces jointes d’une taille maximale de 10 Mo.

Pour activer cette fonctionnalité, accédez aux paramètres du site, recherchez la section Personnaliser les notifications par e-mail et cochez la case à côté de Utiliser votre serveur SMTP.

Remarque : si vous utilisez votre propre serveur d’envoi, Tableau tentera d’envoyer un e-mail d’abonnement avec un sous-ensemble de la pièce jointe inférieur à la limite de 10 Mo, mais cela n’est pas garanti. Si Tableau ne parvient pas à envoyer la pièce jointe, vous verrez un message vous informant qu’elle est trop volumineuse pour être envoyée.

## Abonnements suspendus

Par défaut, un abonnement est suspendu après 5 échecs consécutifs d’abonnement.

### Reprendre des abonnements suspendus

Les propriétaires d’abonnement peuvent reprendre les abonnements :

- depuis l’onglet Mon abonnement dans Paramètres de contenu
- depuis l’onglet Abonnements par classeur

Lorsqu’un abonnement reprend, le nombre d’échecs d’alerte revient à zéro. L’évaluation suivante de l’abonnement se produit lors de la prochaine évaluation programmée.

### Impossible de définir la fréquence d’abonnement sur « Lors de l’actualisation des données »

Vous pouvez définir les abonnements à exécuter lorsqu’un extrait est actualisé si le classeur utilise une connexion à un extrait publié. Lors de la création ou de la modification d’un abonnement, il se peut que vous ne voyiez pas l’option Fréquence si le classeur utilise :

- Une actualisation d’extrait via Tableau Bridge
- Plusieurs actualisations d’extraits
- Une connexion de données en direct

**Remarque** : si la source de données d’un classeur contient plusieurs connexions dont une connexion est à un extrait publié et que l’autre connexion nécessite Tableau Bridge, vous pourrez peut-être définir la fréquence d’abonnement sur Lors de l’actualisation des données. S’il est sélectionné, l’abonnement s’exécute sur l’actualisation d’extrait, et non l’actualisation Tableau Bridge.

## Avertissements sur la qualité des données ou étiquettes de sensibilité manquants

Des avertissements sur la qualité des données et des étiquettes de sensibilité sont inclus dans les e-mails d’abonnement dans les cas suivants :

- Tableau Server ou Tableau Cloud est sous licence avec Data Management. Pour plus d’informations, consultez [À propos de Data Management](https://help.tableau.com/current/online/fr-fr/dm_overview.htm).
- Tableau Catalog est activé. Pour plus d’informations, consultez [Activer Tableau Catalog](https://help.tableau.com/current/online/fr-fr/dm_catalog_enable.htm).
- Dans les paramètres du site, la case à cocher sous Étiquettes de données à haute visibilité dans les abonnements aux vues et aux classeurs est sélectionnée. (Dans les versions antérieures, la case à cocher se trouve sous Avertissements sur la qualité des données dans les abonnements.)