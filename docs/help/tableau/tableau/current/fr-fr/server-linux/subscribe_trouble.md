---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: adf62f9158dbdd965d39d300beef27fee00554c65373b036c8b02f8cff53904e
title: Résoudre les problèmes liés aux abonnements
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/subscribe_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/subscribe_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f06d3f498a29a3423befee50f4757cb2ab68a6f289878a432ced728c9ccac3e0
description: Troubleshoot problems with subscription delivery, subscription images, and suspended subscriptions.
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes liés aux abonnements

## "L’instantané de la vue reçu dans cet email ne fonctionne pas normalement".

Plusieurs raisons peuvent expliquer la réception d’un abonnement avec ce message d’erreur :

- **Données d’identification manquantes** : certaines vues sont publiées avec des données d’identification intégrées. Le message d’erreur ci-dessus peut vous être envoyé si les données d’identification intégrées sont obsolètes ou si la vue a été republiée sans les données d’identification intégrées.
- **Base de données temporairement inactive** : Si la vue dispose d’une connexion à la base de données en direct et que cette dernière était temporairement inactive lors de la génération de l’abonnement, il est possible que vous receviez l’erreur ci-dessus.
- **Délai d’expiration du processus d’arrière-plan** : par défaut, le processus d’arrière-plan qui gère les abonnements a une valeur de délai d’expiration de 30 minutes par vue pour le rendu d’une vue. Si le rendu d’une vue dépasse cette limite temporelle, la vue suivante dans le classeur se traduit par la défaillance du travail suite à l’expiration du délai. Dans la plupart des cas, cette durée par défaut est largement suffisante. Toutefois, si le processus d’arrière-plan gère un tableau de bord particulièrement grand et complexe, cela peut ne pas être suffisant. Pour vérifier si c’est le cas, vérifiez la vue d’administrateur [Tâches d’arrière-plan pour les non-extraits](https://help.tableau.com/current/server-linux/fr-fr/adminview_backgrnd_nonextract.htm). Pour augmenter la temporisation d’expiration, utilisez l’option `tsm configuration set` `[subscriptions.timeout](https://help.tableau.com/current/server-linux/fr-fr/cli_configuration-set_tsm.htm#subscriptions_timeout)`.

## Impossible de voir les images dans un e-mail

Pour que les images de contenu s’affichent dans un e-mail d’abonnement, les utilisateurs abonnés aux vues, en plus des autorisations Afficher, doivent également disposer des autorisations Télécharger l’image/le PDF. Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/server-linux/fr-fr/permissions.htm#permissioncapabilities).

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

Si vous visualisez une vue sur Tableau Server et que celle-ci dispose d’une icône d’abonnement (![Icône d’abonnement.](/tableau/current/fr-fr/server-linux/fr-fr/Img/subscribe_icon.png)) dans le coin supérieur droit, vous pouvez vous y abonner.

Pour que vous puissiez vous abonner à une vue, Tableau Server doit être correctement configuré (décrit dans [Gérer les abonnements](https://help.tableau.com/current/server/fr-fr/subscribe.htm)) et la vue à laquelle vous vous abonnez doit avoir des informations d’identification intégrées pour sa source de données, ou ne pas s’appuyer du tout sur des informations d’identification. Un classeur qui se connecte à un extrait qui n’a pas été actualisé, par exemple, ou un classeur dont les données sont dans un fichier qui lui a été incorporé au moment de sa publication. L’intégration des informations d’identification se passe au niveau de Tableau Desktop (consultez l’[Aide de Tableau](https://help.tableau.com/current/pro/desktop/fr-fr/publishing_sharing_authentication.htm) pour en savoir plus).

## Icône Sans abonnement

Il est possible de voir une vue mais sans pouvoir s’y abonner. Ce phénomène peut avoir plusieurs causes :

- **Aucun abonnement n’a été programmé** : si aucun abonnement n’a été programmé ou si tous les abonnements ont été désactivés, l’icône d’abonnement n’apparaît pas. Pour définir une programmation d’abonnements, consultez [Créer ou modifier une programmation](https://help.tableau.com/current/server/fr-fr/schedule_manage_create.htm).
- **La vue utilise une connexion à la base de données en direct** : les abonnements ne sont pas disponibles pour les vues avec connexions à la base de données en direct, où vous êtes invité à saisir vos identifiants pour la base de données lorsque vous cliquez sur la vue pour la première fois. Tout abonnement inclut une vue (ou un classeur), des données et une programmation. Afin d’être en mesure d’expédier les données requises pour la vue, Tableau Server doit disposer des identifiants intégrés pour la base de données, sauf si elle n’en exige pas. Tableau Server ne dispose pas de données d’identification pour les connexions de base de données en direct, seuls les utilisateurs en ont. C’est pour cette raison que vous pouvez vous abonner uniquement aux vues qui ne demandent pas de données d’identification ou qui les ont intégrées.

- **Tableau Server est configuré pour l’authentification de confiance** : il est également possible qu’une vue soit visible sans que vous puissiez vous y abonner (pas d’icône d’abonnement) si Tableau Server est configuré pour l’authentification de confiance. Pour plus d’informations, consultez la rubrique [Garantir l’accès aux abonnements](https://help.tableau.com/current/server/fr-fr/subscribe_alert_access.htm).

- **Une connexion de base de données en direct utilise l’authentification OAuth** : un utilisateur peut ne pas être en mesure de s’abonner à la vue si les informations d’identification OAuth ne sont pas intégrées avec la source de données en direct ou enregistrées avec le trousseau utilisateur, ou si le jeton d’actualisation OAuth a expiré.

## Réceptions d’abonnements non valides ou "invalide" abonnements

Si vous avez configuré des abonnements sur des instances de test ou de développement de Tableau Server en plus de votre instance en cours de production, désactivez les abonnements sur vos instances de non production. Le fait de conserver des abonnements activés sur toutes les instances peut entraîner la réception d’abonnements en apparence valides, mais qui ne fonctionnent pas, ou la réception d’un abonnement même si l’utilisateur s’est désabonné de la vue ou du classeur.

## Pièces jointes manquantes

Vous pouvez ajouter une pièce jointe PDF à votre abonnement si votre administrateur l’a activé. Si la pièce jointe PDF est manquante dans l’abonnement, il est possible que la taille du PDF dépasse soit la limite de taille du serveur de messagerie, soit la limite de taille maximale fixée par les administrateurs du serveur. Dans Tableau Server, la taille maximale des pièces jointes PDF pour les abonnements peut être ajustée à l’aide de l’option tsm configuration `subscriptions.max_attachment_size_megabytes`. Pour plus d’informations, consultez [Configurer la notification d’événement serveur](https://help.tableau.com/current/server-linux/fr-fr/email.htm) et [Configurer un site pour les abonnements](https://help.tableau.com/current/server-linux/fr-fr/subscribe.htm).

Depuis Tableau 2024.1, vous pouvez envoyer des e-mails avec votre propre serveur d’envoi, ce qui vous permet d’envoyer des pièces jointes d’une taille maximale de 10 Mo.

Pour activer cette fonctionnalité, accédez aux paramètres du site, recherchez la section Personnaliser les notifications par e-mail et cochez la case à côté de Utiliser votre serveur SMTP.

Remarque : si vous utilisez votre propre serveur d’envoi, Tableau tentera d’envoyer un e-mail d’abonnement avec un sous-ensemble de la pièce jointe inférieur à la limite de 10 Mo, mais cela n’est pas garanti. Si Tableau ne parvient pas à envoyer la pièce jointe, vous verrez un message vous informant qu’elle est trop volumineuse pour être envoyée.

## Abonnements suspendus

Par défaut, un abonnement est suspendu après 5 échecs consécutifs d’abonnement. Pour modifier le nombre de seuil d’échecs qui peuvent avoir lieu avant suspension de l’abonnement, utilisez l’option tsm configuration set `backgrounder.subscription_failure_threshold_for_run_prevention`. Ceci définit le seuil pour le nombre d’échecs consécutifs d’abonnements nécessaires avant la suspension de l’abonnement. Ce paramètre s’applique au niveau du serveur.

Seuls les administrateurs du serveur peuvent configurer le nombre de seuil des échecs d’abonnement avant la suspension d’un abonnement. Pour plus d’informations sur la définition de ce seuil, consultez [Configurer un serveur pour les abonnements](https://help.tableau.com/current/server/fr-fr/subscribe.htm#suspended-subscriptions).

Par défaut, les administrateurs ne reçoivent pas d’e-mail lorsqu’un abonnement est suspendu, mais peuvent choisir de recevoir les e-mails de suspension par site via **Paramètres de Mon compte**.

### Reprendre des abonnements suspendus

Les administrateurs et les propriétaires d’abonnements peuvent reprendre les abonnements de plusieurs manières :

- depuis l’onglet Mon abonnement dans Paramètres de contenu
- depuis l’onglet Abonnements par classeur
- depuis l’onglet Abonnements sous Tâches (administrateurs de serveur uniquement)

Lorsqu’un abonnement reprend, le nombre d’échecs d’alerte revient à zéro. L’évaluation suivante de l’abonnement se produit lors de la prochaine évaluation programmée.

### Impossible de définir la fréquence d’abonnement sur « Lors de l’actualisation des données »

Vous pouvez définir les abonnements à exécuter lorsqu’un extrait est actualisé si le classeur utilise une connexion à un extrait publié. Lors de la création ou de la modification d’un abonnement, il se peut que vous ne voyiez pas l’option Fréquence si le classeur utilise :

- Plusieurs actualisations d’extraits
- Une connexion de données en direct

## Abonnements non remis (« Erreur d’envoi d’email. Impossible d’envoyer la commande à l’hôte SMTP. »)

L’Observateur d’événements Windows peut afficher le message d’erreur ci-dessus si vos abonnements n’arrivent pas et que votre serveur SMTP utilise des sessions cryptées (TLS). Pour envoyer des abonnements à un serveur SMTP configuré avec TLS, vous devez configurer SMTP sécurisé sur Tableau Server. Consultez [Configurer les paramètres SMTP](https://help.tableau.com/current/server-linux/fr-fr/config_smtp.htm#conf). (Si vous rencontrez cette erreur, notez que Tableau Server continuera d’indiquer que les abonnements sont envoyés dans la vue administrative [Tâches d’arrière-plan hors extraits](https://help.tableau.com/current/server/fr-fr/adminview_backgrnd_nonextract.htm).)

## Avertissements sur la qualité des données ou étiquettes de sensibilité manquants

Des avertissements sur la qualité des données et des étiquettes de sensibilité sont inclus dans les e-mails d’abonnement dans les cas suivants :

- Tableau Server ou Tableau Cloud est sous licence avec Data Management. Pour plus d’informations, consultez [À propos de Data Management](https://help.tableau.com/current/server-linux/fr-fr/dm_overview.htm).
- Tableau Catalog est activé. Pour plus d’informations, consultez [Activer Tableau Catalog](https://help.tableau.com/current/server-linux/fr-fr/dm_catalog_enable.htm).
- Dans les paramètres du site, la case à cocher sous Étiquettes de données à haute visibilité dans les abonnements aux vues et aux classeurs est sélectionnée. (Dans les versions antérieures, la case à cocher se trouve sous Avertissements sur la qualité des données dans les abonnements.)