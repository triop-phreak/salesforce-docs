---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c541a64eb4189509711dd9e6f74234db7d4a84a53bee9af9cfa6a9af2644f974
title: Prise en main de Tableau Studio
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/tableau-studio.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/tableau-studio.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec07f5554b09d05f3e3f10d78fcccafb45212ff49984c00083333e4f3595c7c6
description: Tableau Studio met la puissance de Tableau Agent au service de l’expérience Tableau Desktop que vous connaissez et appréciez
---
[Passer au contenu principal](#main-content)

# Prise en main de Tableau Studio

Tableau Studio met la puissance de Tableau Agent au service de l’expérience Tableau Desktop que vous connaissez et appréciez.Conçu pour simplifier votre expérience de création, ce guide présente les fonctionnalités clés de la plateforme : navigation dans la page de démarrage repensée, connexion transparente à vos sources de données et utilisation de l’assistance IA avec Tableau Agent.Vous apprendrez également à optimiser votre espace de travail visuel grâce au mode Canevas et à étendre ses fonctionnalités avec des extensions et des packages personnalisés pour l’espace de travail.

## Configuration générale requise

Assurez-vous de respecter les exigences suivantes :

1. Téléchargez et installez Tableau Desktop version 2026.3.1, et assurez-vous que votre clé produit est mise en service pour Tableau Studio.
2. Vérifiez que vous disposez des autorisations de site de niveau Creator ou supérieur.
3. Activez Tableau Agent pour votre site.
4. Connectez-vous à un site Tableau disposant d’une licence admissible :
    
    - **Tableau Cloud** : nécessite Tableau Cloud+, Tableau+ ou une version d’évaluation d’un nouveau site Tableau Cloud.Pour plus d’informations, consultez [Activer l’IA dans Tableau dans votre site Cloud](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm).
    - **Tableau Server** (2026.3 et versions ultérieures) : nécessite Tableau Server+.Si vous utilisez une passerelle personnalisée avec l’authentification OAuth, Tableau Agent dans les tableaux de bord n’est pas disponible.Pour plus d’informations, consultez [Activer l’IA sur votre site Tableau Server.](https://help.tableau.com/current/server/fr-ca/sites_gai_server.htm)

**Remarque** : Si vous n’avez pas Tableau+, Tableau Cloud+ ou Tableau Server+, vous pouvez utiliser une version d’évaluation du nouveau site Tableau Cloud pour explorer Tableau Studio.La version d’évaluation crée un nouveau site Tableau Cloud, distinct de tout site existant.Pour commencer, [inscrivez-vous à une version d’évaluation](https://www.tableau.com/fr-ca/products/trial).Ensuite, connectez-vous au site de la version d’évaluation en tant qu’administrateur de site et activez Tableau Agent.Pour plus d’informations, consultez [Activer l’IA dans Tableau avec une version d’évaluation du nouveau site Tableau Cloud.](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site-trial)  
Si vous êtes un utilisateur de Tableau+, de Tableau Cloud+ ou de Tableau Server+, vous n’avez pas besoin d’une version d’évaluation.Téléchargez la dernière version de Tableau Desktop et connectez-vous avec vos identifiants.Les administrateurs de site doivent activer le paramètre de site Tableau Agent pour tous les utilisateurs.

## Page de démarrage

Lorsque vous ouvrez Tableau Studio, la nouvelle page de démarrage est le premier élément qui s’affiche.Il s’agit d’une nouvelle conception dotée de visuels actualisés. Elle simplifie la prise en main et met le champ Tableau Agent au cœur de l’expérience.

La page de démarrage illustre l’approche de Tableau qui place le clavardage au centre de la création.L’objectif est d’offrir une nouvelle expérience de création qui ne sacrifie aucune fonctionnalité et qui permet aux utilisateurs expérimentés d’accéder directement à l’interface complète de Tableau qu’ils maîtrisent déjà.

Vous pouvez ensuite interagir avec vos données en langage naturel grâce à Tableau Agent.L’agent s’appuie sur votre source de données connectée pour suggérer, créer et appliquer des modifications directement dans Tableau Studio.

### Se connecter aux données

Lorsque vous sélectionnez Connexion dans Tableau Studio, le nouveau menu Connexion présente une conception actualisée et simplifiée qui facilite l’accès à vos données.Fini la longue liste de types de fichiers et de serveurs, vous choisissez parmi quatre options claires : sources de données publiées, fichiers, connecteurs et sources de données enregistrées.Chaque option est accompagnée d’une icône et d’une courte description qui précisent sa fonction avant même de la sélectionner.

Le menu Connexion s’inscrit dans la même vision que le reste de la nouvelle expérience : une nouvelle façon de commencer qui ne sacrifie aucune fonctionnalité.Les types de fichiers et les bases de données que vous trouviez auparavant dans le volet Connexion sont toujours disponibles.Vous pouvez désormais y accéder à partir de Fichiers et connecteurs, où les rechercher dans la liste complète des sources.

Vous pouvez ensuite accéder à des données publiées sur votre serveur, ouvrir un fichier de votre ordinateur, vous connecter à un serveur ou à une base de données de nuage, ou rétablir la connexion à une source de données enregistrée.Une fois connecté, Tableau Agent peut immédiatement travailler avec votre source de données.

## Tableau Agent

Tableau Agent est un assistant de création optimisé par l’IA et intégré à Tableau Studio qui vous permet de créer et d’affiner des visualisations grâce à une conversation naturelle.Au lieu de configurer manuellement des graphiques, des champs calculés et des feuilles de calcul à partir de zéro, vous décrivez ce que vous voulez — et Tableau Agent se charge du reste, en s’appuyant sur votre source de données connectée pour suggérer, créer et appliquer des modifications directement dans Tableau Studio.

### Utiliser les compétences Studio

Les compétences Tableau Studio sont des fonctionnalités sélectionnées avec soin et des flux de travail analytiques réutilisables qui étendent les fonctionnalités de Tableau Agent tout en conservant les commandes de création principales, notamment l’espace de travail principal, l’interface de clavardage et les commandes à barre oblique.Ils vous guident étape par étape dans des tâches spécialisées, comme la vérification de la qualité des données, la résolution des problèmes de calcul ou l’examen des classeurs, sans ouverture ni exécution manuelle.

Même si elles ressemblent à l’assistance générale de l’agent, les compétences Tableau s’en distinguent toutefois sur les points suivants :

- **Fiabilité d’exécution :** l’assistance générale s’appuie sur les connaissances étendues du modèle et sur des formulations libres, alors que les compétences installées suivent des flux de travail éprouvés, étape par étape, conçus pour des tâches précises.
- **Mécanisme de déclenchement** : les requêtes générales nécessitent des explications détaillées, tandis que les compétences s’activent automatiquement grâce à de brèves phrases déclencheuses ou des commandes à barre oblique.
- **Portée de la source** : les compétences intégrées sont préinstallées avec Tableau Studio, tandis que les compétences personnalisées peuvent être créées ou téléchargées depuis Tableau Exchange pour s’adapter à des flux de travail spécialisés.

Pour plus d’informations sur les compétences, consultez [Ajouter des compétences Tableau Studio.](https://help.tableau.com/current/pro/desktop/fr-ca/tableau-studio-agent-skills.htm)

### Extensions développées par programmation intuitive

La programmation intuitive permet de créer une extension Tableau sans être un développeur chevronné.Il vous suffit de décrire vos besoins en langage courant pour créer une extension facilement.

Tableau Agent gère la structure, la lecture, l’application de correctifs, la validation et la publication des extensions, jusque dans les espaces personnels.Il choisit automatiquement la surface et le mode d’hébergement appropriés, et ses fonctions de création prennent en charge les extensions de visualisation, de tableau de bord et d’espace de travail.

## Mode Canevas

Le mode Canevas agrandit votre espace de travail visuel sans sacrifier les commandes essentielles de création : la barre d’outils principale (annuler/rétablir, présentation, focus, Montrez-moi et commandes Tableau Agent), l’onglet de la source de données et la barre d’état en bas de l’écran.Il masque l’onglet Données, les étagères Lignes et Colonnes, ainsi que les fiches Repères, Filtres et Pages.

Même s’il ressemble au mode Présentation, le mode Canevas s’en distingue sur les points suivants :

- **Conservation de l’état :** les paramètres du mode Présentation sont enregistrés dans le fichier .twb et rétablis à la réouverture.L’état du mode Canevas n’est pas enregistré, il se réinitialise donc à la réouverture du classeur.
- Visibilité de la barre d’outils principale : la barre d’outils principale reste visible dans le mode Canevas et masquée dans le mode Présentation.

- **Onglet Source de données et barre d’état :** les deux sont accessibles dans le mode Canevas et masqués dans le mode Présentation.

## Extensions d’espace de travail

Les extensions d’espace de travail sont un type d’extension Tableau qui s’exécute au niveau de l’espace de travail et non dans un seul classeur.Elles permettent d’intégrer des applications personnalisées dans le volet latéral de Tableau Studio.Elles sont chargées localement depuis le répertoire Mon référentiel Tableau.

1. Pour ajouter une extension d’espace de travail, téléchargez le fichier .trex de l’extension et déposez-le dans votre référentiel Tableau.
2. Dans Tableau Studio, sélectionnez Extensions, puis Ajouter une extension d’espace de travail.
3. Dans la boîte de dialogue qui apparaît, accédez à votre référentiel Tableau et sélectionnez l’extension que vous souhaitez charger.

Remarque : Les extensions d’espace de travail ne peuvent pas être intégrées dans un fichier .twbx.Si une extension se trouve dans un package importé, utilisez Importer un package.

Pour plus d’informations sur les extensions d’espace de travail, consultez [Utiliser les extensions d’espace de travail](https://help.tableau.com/current/pro/desktop/fr-ca/tableau-studio-workspace-extensions.htm).

## Packages

Les packages vous permettent de regrouper du contenu Web et des extensions, comme les extensions d’espace de travail, de visualisation et de tableau de bord, directement dans un fichier .twbx, ce qui simplifie le partage.

Pour personnaliser les packages, vous pouvez les modifier à l’aide de Tableau Agent ou en extraire les fichiers sources pour les modifier dans un IDE.

Les autorisations encadrent l’accès et la distribution : l’utilisation relève des autorisations standard des classeurs, la publication requiert des droits de publication, et les administrateurs de site contrôlent la disponibilité générale, le comportement des fenêtres contextuelles et les sources de téléchargement.

Les administrateurs peuvent activer des packages sur un site en accédant à Paramètres, puis en choisissant Packages.

## Autres articles de cette section