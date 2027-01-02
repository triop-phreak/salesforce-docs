---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91c3506e083a977bab68aa09ea9a144861eac74c093438c96a70f12f5cbf160b
title: Vos premiers pas avec Tableau Studio
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/tableau-studio.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/tableau-studio.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a12bc3af5d4b03ffb84456f3ef283008a949092f44454a2deeca7c50324b15f7
description: Tableau Studio apporte la puissance de Tableau Agent à l’expérience Tableau Desktop que vous connaissez et appréciez
---
[Passer au contenu principal](#main-content)

# Vos premiers pas avec Tableau Studio

Tableau Studio apporte la puissance de Tableau Agent à l’expérience Tableau Desktop que vous connaissez et appréciez.Conçu pour simplifier votre expérience de création, ce guide présente les principales fonctionnalités de la plate-forme : exploration de la page de démarrage repensée, connexion en toute fluidité à vos sources de données et utilisation de l’assistance IA avec Tableau Agent.Vous apprendrez également à optimiser votre espace de travail visuel à l’aide du mode Espace de travail et à étendre les fonctionnalités avec des extensions d’espace de travail et des packages personnalisés.

## Configuration générale requise

Assurez-vous de satisfaire aux exigences suivantes :

1. Téléchargez et installez Tableau Desktop version 2026.3.1 et assurez-vous que votre clé produit est provisionnée pour Tableau Studio.
2. Vérifiez que vous disposez des autorisations de site Creator ou supérieures.
3. Activez Tableau Agent pour votre site.
4. Connectez-vous à un site Tableau disposant d’une licence éligible :
    
    - **Tableau Cloud** : requiert Tableau Cloud+, Tableau+ ou un nouveau site d’évaluation Tableau Cloud.Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Cloud](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm).
    - **Tableau Server** (version 2026.3 et ultérieure) : requiert Tableau Server+.Si vous utilisez une passerelle personnalisée avec l’authentification OAuth, Tableau Agent dans les tableaux de bord n’est pas disponible.Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-fr/sites_gai_server.htm).

**Remarque** : si vous n’avez pas Tableau+, Tableau Cloud+ ou Tableau Server+, vous pouvez utiliser une version d’évaluation d’un nouveau site Tableau Cloud pour explorer Tableau Studio.La version d’évaluation crée un nouveau site Tableau Cloud distinct de tout site existant.Pour commencer, [inscrivez-vous à une version d’évaluation](https://www.tableau.com/fr-fr/products/trial).Connectez-vous ensuite au site d’évaluation en tant qu’administrateur de site et activez Tableau Agent.Pour plus d’informations, consultez [Activer IA dans Tableau avec une version d’évaluation sur un nouveau site Tableau Cloud.](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site-trial)  
Si vous êtes un utilisateur de Tableau+, Tableau Cloud+ ou Tableau Server+, vous n’avez pas besoin d’une version d’évaluation.Téléchargez la dernière version de Tableau Desktop et connectez-vous à l’aide de vos identifiants.Les administrateurs de site doivent activer le paramètre de site Tableau Agent pour tous les utilisateurs.

## Page de démarrage

Lorsque vous ouvrez Tableau Studio, la nouvelle page de démarrage est ce qui apparaît en premier.Son design a été actualisé et visuellement modernisé pour simplifier la prise en main et s’articuler autour du champ Tableau Agent.

La page de démarrage reflète l’approche de Tableau axée sur la conversation en matière de création.L’objectif est d’offrir une nouvelle expérience de création qui ne laisse aucune fonctionnalité de côté et permet aux utilisateurs expérimentés d’accéder directement à l’interface Tableau complète qu’ils connaissent déjà.

À partir de là, vous pouvez utiliser le langage naturel pour travailler avec vos données via Tableau Agent.L’agent s’appuie sur votre source de données connectée pour suggérer, créer et appliquer des modifications directement dans Tableau Studio.

### Se connecter aux données

Lorsque vous sélectionnez Connexion dans Tableau Studio, le nouveau menu Connexion propose une interface actualisée et simplifiée qui facilite l’accès à vos données.Au lieu d’une longue liste de types de fichiers et de serveurs, vous avez le choix entre quatre options claires : Sources de données publiées, Fichiers, Connecteurs et Sources de données enregistrées.Chaque option comprend une icône et une brève description qui vous renseigne sur son action avant de la sélectionner.

Le menu Connexion reflète le même objectif que le reste de la nouvelle expérience : une nouvelle façon de démarrer qui ne laisse aucune fonctionnalité de côté.Les types de fichiers et les bases de données que vous aviez l’habitude de trouver dans le volet Connexion sont toujours disponibles.Vous pouvez désormais y accéder depuis Fichiers et Connecteurs, où vous pouvez lancer une recherche dans la liste complète des sources.

À partir de là, vous pouvez vous connecter aux données publiées sur votre serveur, ouvrir un fichier sur votre ordinateur, vous connecter à un serveur ou à une base de données cloud, ou vous reconnecter à une source de données que vous avez enregistrée.Une fois que vous êtes connecté, Tableau Agent peut immédiatement travailler avec votre source de données.

## Tableau Agent

Tableau Agent est un assistant de création piloté par l’IA et intégré à Tableau Studio qui vous permet de créer et d’affiner des visualisations grâce à une conversation naturelle.Au lieu de configurer manuellement des graphiques, des champs calculés et des feuilles de calcul en partant de zéro, vous décrivez ce que vous souhaitez et Tableau Agent se charge du reste, en s’appuyant sur votre source de données connectée pour suggérer, créer et appliquer des modifications directement dans Tableau Studio.

### Utilisation des compétences Studio

Les compétences Tableau Studio sont des fonctionnalités sélectionnées et des workflows analytiques réutilisables qui enrichissent les fonctionnalités de Tableau Agent tout en conservant les contrôles de création essentiels, notamment l’espace de travail principal, l’interface de conversation et les commandes slash.Elles fournissent des instructions étape par étape pour des tâches spécialisées (par exemple auditer la qualité des données, résoudre des problèmes de calcul ou examiner les classeurs) sans que vous ayez à les ouvrir ou à les exécuter manuellement.

Bien que similaires à l’assistance générale d’un agent, les compétences Tableau présentent les différences suivantes :

- **Fiabilité d’exécution :** l’assistance générale s’appuie sur les connaissances étendues du modèle et des formulations ouvertes, tandis que les compétences installées suivent des workflows testés, étape par étape, adaptés à des tâches spécifiques.
- **Mécanisme de déclenchement** : les invites générales nécessitent des explications descriptives, tandis que les compétences s’activent automatiquement via de courtes phrases de déclenchement ou des commandes slash.
- **Portée de la source** : les compétences intégrées sont préinstallées avec Tableau Studio, tandis que les compétences personnalisées peuvent être créées ou téléchargées depuis Tableau Exchange pour s’adapter à des workflows spécialisés.

Pour en savoir plus sur les compétences, consultez la rubrique [Ajout de compétences Tableau Studio](https://help.tableau.com/current/pro/desktop/fr-fr/tableau-studio-skills.htm).

### Extensions basées sur le vibe coding

Avec le « vibe coding » (programmation conversationnelle), la création d’une extension Tableau ne nécessite plus l’expertise d’un développeur.Vous pouvez facilement créer des extensions en décrivant simplement vos besoins en langage simple.

Tableau Agent gère l’échafaudage, la lecture, l’application de correctifs, la validation et la publication des extensions, même dans les espaces personnels.En sélectionnant automatiquement la surface et le mode d’hébergement appropriés, ses fonctionnalités de création prennent en charge les extensions de visualisation, de tableau de bord et d’espace de travail.

## Mode Espace de travail

Le mode Espace de travail agrandit votre espace de travail visuel tout en conservant les commandes de création essentielles, notamment la barre d’outils principale (commandes Annuler/Rétablir, Présentation, Focus, Montre-moi et Tableau Agent), l’onglet Source de données et la barre d’état inférieure.Il masque l’onglet Données, les étagères Lignes et Colonnes, ainsi que les fiches Repères, Filtres et Pages.

Bien que similaire au mode Présentation, le mode Espace de travail diffère sur les points suivants :

- **Persistance de l’état :** les paramètres du mode Présentation sont enregistrés dans le fichier .twb et restaurés lors de la réouverture.L’état du mode Espace de travail n’est pas enregistré, il est donc réinitialisé à la réouverture du classeur.
- Visibilité de la barre d’outils principale : la barre d’outils principale reste visible en mode Espace de travail alors qu’elle est masquée en mode Présentation.

- **Onglet Source de données et barre d’état :** en mode Espace de travail, ils restent tous deux accessibles, alors qu’ils sont masqués en mode Présentation.

## Extensions d’espace de travail

Les extensions d’espace de travail sont un type d’extension Tableau qui s’exécute au niveau de l’espace de travail et n’est donc pas lié à un seul classeur.Elles ajoutent des applications de volet latéral personnalisées à Tableau Studio.Elles sont chargées localement depuis le répertoire Mon dossier Tableau.

1. Pour ajouter une extension d’espace de travail, téléchargez le fichier .trex de l’extension et placez-le dans votre référentiel Tableau.
2. Dans Tableau Studio, sélectionnez Extensions, puis Ajouter une extension d’espace de travail.
3. Dans la boîte de dialogue qui apparaît, accédez à votre référentiel Tableau et sélectionnez l’extension que vous souhaitez charger.

Remarque : les extensions d’espace de travail ne peuvent pas être incluses dans un .twbx.Si l’une d’eux se présente sous la forme d’un package importé, utilisez Importer le package.

Pour plus d’informations sur les extensions d’espace de travail, consultez [Utilisation des extensions d’espace de travail](https://help.tableau.com/current/pro/desktop/fr-fr/tableau-studio-workspace-extensions.htm).

## Packages

Les packages vous permettent de regrouper un contenu Web avec des extensions (telles que des extensions d’espace de travail, de visualisation et de tableau de bord) directement dans un fichier .twbx afin de simplifier le partage.

Pour personnaliser les packages, vous pouvez les modifier à l’aide de Tableau Agent ou décompresser les fichiers source pour les modifier dans un IDE.

L’accès et la distribution sont gérés par des autorisations : les autorisations standard du classeur régissent l’utilisation, la publication nécessite des droits de publication et les administrateurs de site contrôlent la disponibilité globale, le comportement des fenêtres contextuelles et les sources de téléchargement.

Les administrateurs peuvent activer les packages sur un site en accédant à Paramètres et en sélectionnant Packages.

## Autres articles de cette section