---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: afce661a15ec17066db76b3765d90d24e5144a51a93bd836500c40e844b7e0de
title: IA dans Tableau et la confiance
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/tableau/tableau_gai_einstein_trust.md
canonical_url: https://help.tableau.com/current/tableau/fr-ca/tableau_gai_einstein_trust.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5fca6c140a366bc6116e0ad27fa57712a2c97f2c3dda1f8018c3468e1248458b
description: Explains Einstein Trust Layer security, PII masking, and data privacy principles governing AI features in Tableau.
---
[Passer au contenu principal](#main-content)

# IA dans Tableau et la confiance

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Il est important que vos données soient sécurisées pendant que vous innovez grâce aux nouvelles technologies.L’IA dans Tableau fait de la confiance sa valeur principale, et nous nous efforçons de garantir la sécurité de vos données tout en créant des expériences précises et sûres.

À partir de la version 2025.3, vous pourrez utiliser Tableau Agent dans Tableau Server.Tableau Agent dans Tableau Server nécessite que vous vous connectiez à votre propre fournisseur de grand modèle de langage (GML), comme OpenAI ou Azure OpenAI (disponible à partir de la version 2026.2).Lorsque vous utilisez votre propre fournisseur de GML, vos demandes ne transiteront pas par la couche de confiance Einstein ni n’utiliseront les ententes de fournisseur du grand modèle de langage (GML) de Salesforce.La gestion de toutes les données, y compris la protection des DPI, relève de votre fournisseur et des mesures que vous avez mises en place.Pour plus d’informations, consultez [Activer l’IA sur votre site Tableau Server.](https://help.tableau.com/current/server/fr-ca/sites_gai_server.htm)

Le contenu de cette rubrique porte principalement sur l’utilisation des fonctionnalités de l’IA dans Tableau dans Tableau Cloud.Les contenus sur l’utilisation des fonctionnalités de l’IA dans Tableau dans Tableau Server sont expressément indiqués.

## L’IA dans Tableau et vos données

Dans Tableau Cloud, pour garantir la sécurité de vos données, Salesforce a conclu des accords avec des fournisseurs de grands modèles de langage (GML), tels que Azure OpenAI.Les organisations peuvent exploiter les capacités de l’IA générative sans que leurs données privées soient utilisées pour former le GML.

Dans Tableau Server, vous vous connecterez à votre fournisseur de GML directement en utilisant votre propre clé API ou au moyen d’une passerelle personnalisée (version 2026.3 et versions ultérieures).Vérifiez que l’entente avec votre propre fournisseur de GML et les paramètres connexes sont conformes aux stratégies de sécurité des données de votre organisation.Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-ca/sites_gai_server.htm).

## IA générative de confiance

_S’applique uniquement à Tableau Cloud_

Les solutions d'IA générative Einstein de Salesforce sont conçues, développées et fournies sur la base de cinq principes pour une IA générative fiable.

- **Précision** : L’exactitude, la précision et le rappel de nos modèles constituent les piliers de tous nos travaux, et nous étayons les résultats de nos modèles par des explications et des sources chaque fois que cela est possible.Nous recommandons qu’une personne vérifie les résultats du modèle avant de les communiquer aux utilisateurs finaux.
- **Sécurité** : Nous nous efforçons de détecter et d’atténuer l’écart, la toxicité et les résultats dommageables des modèles utilisés dans nos produits grâce à des techniques de détection et d’atténuation de pointe.
- **Transparence** : Nous veillons à ce que nos modèles et nos fonctionnalités respectent la provenance des données et s’appuient sur vos données autant que possible.
- **Autonomisation** : Nous pensons que nos produits doivent accroître les capacités des individus et les rendre plus efficaces et plus utiles dans leur travail.
- **Durabilité** : Nous nous efforçons de créer des modèles de taille appropriée qui privilégient la précision et réduisent notre empreinte carbone.

Pour en savoir plus sur l’IA de confiance, consultez [Recherche Salesforce : IA de confiance](https://www.salesforceairesearch.com/trusted-ai)

## Langues et paramètres régionaux pris en charge par l’IA dans Tableau

Les fonctionnalités de l’IA dans Tableau prennent en charge l’anglais (en\_US).Depuis la version 2025.1 (version de février), un sous-ensemble de langues supplémentaires est pris en charge pour Tableau Agent et Tableau Pulse dans les domaines de fonctionnalités listées dans cette section.Présentement, la fonctionnalité Q et R de l’IA générative dans Tableau Catalog et dans Tableau Agent dans les tableaux de bord ne prend en charge que l’anglais (en\_US).

- Résumés des connaissance Tableau Pulse et meilleure correspondance sémantique pour Demander Q et R
- Tableau Agent dans Pulse (2025.2 et versions ultérieures)
- Tableau Agent dans la création Web Tableau Prep
- Tableau Agent dans Tableau Prep Builder (2025.2 et versions ultérieures)
- Tableau Agent dans la création de visualisations
- Tableau Agent dans les tableaux de bord - Présentation et connaissances (Tableau Cloud 2026.2.4 et versions ultérieures)
- Tableau Agent dans Tableau Desktop

### Prise en charge des DPI, de la sécurité des données et assistance multilingue

La prise en charge des DPI peut varier selon que vous utilisez Tableau Agent dans Tableau Cloud ou dans Tableau Server.

#### Tableau Cloud

La couche de confiance Einstein intègre des modèles de DPI spécifiques à chaque région et à chaque langue.Les fonctionnalités de l’IA dans Tableau connectées à Tableau Cloud héritent de la couche de confiance Einstein et des contrôles de sécurité pour les langues prises en charge.Certains langues ne prennent pas totalement en charge le masquage des données basé sur des modèles, la détection de la toxicité ou les données d'audit et de commentaires.

Pour plus d’informations sur les types de données pris en charge et la détection de la toxicité disponible par langue, ainsi que sur les types de données d’audit collectées pour l’IA générative, consultez [Prise en charge des régions et des langues de la couche de confiance Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5), [Données d’audit et de commentaires de l’IA générative](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5) et [Masquage des données des grands modèles de langage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5) dans l’aide de Salesforce.

#### Tableau Server (version 2025.3 et versions ultérieures)

Lorsqu’elles sont connectées à Tableau Server, les fonctionnalités de l’IA dans Tableau ne transitent pas par la couche de confiance Einstein.Vos requêtes sont plutôt envoyées à votre propre fournisseur de GML, directement ou au moyen d’une passerelle personnalisée.Cela inclut le masquage des DPI pour les différentes langues.Vous devez veiller à ce que leur service et votre entente détectent et protègent efficacement les DPI dans toutes les langues prises en charge par Tableau Agent.

La sécurité au niveau des lignes avec des filtres de source de données est respectée.

Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-ca/sites_gai_server.htm).

### Langues et paramètres régionaux par domaine de fonctionnalité

Lors de l’utilisation de Tableau Agent dans Tableau Cloud ou dans Tableau Server (version 2025.3 et versions ultérieures), la langue utilisée dans la réponse de l’IA générative est basée sur la langue définie dans les Paramètres de Mon compte.Dans Paramètres de Mon compte, si vous définissez le paramètre sur Non spécifié, le paramètre de langue du navigateur est utilisé à la place.

Lors de l’utilisation de Tableau Agent dans Tableau Desktop et dans Tableau Prep Builder, la langue utilisée dans la réponse de l’IA générative est basée sur la langue sélectionnée dans le menu Aide > Choisir une langue.

Les langues suivantes sont prises en charge actuellement.

#### Résumés des connaissances Tableau Pulse et Tableau Agent dans Pulse

**Remarque** : Le masquage via la couche de confiance Einstein prend en charge six langues principales; les autres langues pourraient donner des réponses moins précises.Les noms des métriques conservent leur langue d’origine.La détection de la langue utilisée pour vos questions peut varier selon les paramètres régionaux non pris en charge.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Langue</b></td><td><b>Code</b></td></tr><tr><td>Chinois (simplifié)</td><td>zh_CN</td></tr><tr><td>Chinois (traditionnel)</td><td>zh_TW</td></tr><tr><td>Néerlandais</td><td>nl_NL</td></tr><tr><td>Anglais (Royaume-Uni)</td><td>en_GB</td></tr><tr><td>Anglais (États-Unis)</td><td>en_US</td></tr><tr><td>Français (Canada)</td><td>fr_CA</td></tr><tr><td>Français (France)</td><td>fr_FR</td></tr><tr><td>Allemand</td><td>de_DE</td></tr><tr><td>Italien</td><td>it_IT</td></tr><tr><td>Japonais</td><td>ja_JP</td></tr><tr><td>Coréen</td><td>ko_KR</td></tr><tr><td>Portugais (Brésil)</td><td>pt_BR</td></tr><tr><td>Espagnol</td><td>es_ES</td></tr><tr><td>Suédois</td><td>sv_SE</td></tr><tr><td>Thaïlandais</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent dans la création Web Tableau Prep

**Remarque** : Le masquage des données basé sur des modèles et la détection de la toxicité ne sont pas pris en charge actuellement pour le français (Canada), le coréen et le portugais.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Langue</b></td><td><b>Code</b></td></tr><tr><td>Chinois (simplifié) Disponible à partir de la version&nbsp;2025.3</td><td>zh_CN</td></tr><tr><td>Chinois (traditionnel) Disponible à partir de la version&nbsp;2025.3</td><td>zh_TW</td></tr><tr><td>Néerlandais (disponible à partir de la version&nbsp;2025.3)</td><td>nl_NL</td></tr><tr><td>Anglais (Royaume-Uni)</td><td>en_GB</td></tr><tr><td>Anglais (États-Unis)</td><td>en_US</td></tr><tr><td>Français (Canada) Disponible à partir de la version&nbsp;2025.2</td><td>fr_CA</td></tr><tr><td>Français (France)</td><td>fr_FR</td></tr><tr><td>Allemand</td><td>de_DE</td></tr><tr><td>Italien</td><td>it_IT</td></tr><tr><td>Japonais</td><td>ja_JP</td></tr><tr><td>Coréen (disponible à partir de la version&nbsp;2025.2)</td><td>ko_KR</td></tr><tr><td>Portugais (Brésil)</td><td>pt_BR</td></tr><tr><td>Espagnol</td><td>es_ES</td></tr><tr><td>Suédois (disponible à partir de la version&nbsp;2025.3)</td><td>sv_SE</td></tr><tr><td>Thaïlandais (disponible à partir de la version&nbsp;2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent dans Tableau Prep Builder

Tableau Agent dans Tableau Prep Builder est disponible à partir de la version 2025.2

**Remarque** : Le masquage des données basé sur des modèles et la détection de la toxicité ne sont pas pris en charge actuellement pour le français (Canada), le coréen et le portugais.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Langue</b></td><td><b>Code</b></td></tr><tr><td>Chinois (simplifié) Disponible à partir de la version&nbsp;2025.3</td><td>zh_CN</td></tr><tr><td>Chinois (traditionnel) Disponible à partir de la version&nbsp;2025.3</td><td>zh_TW</td></tr><tr><td>Néerlandais (disponible à partir de la version&nbsp;2025.3)</td><td>nl_NL</td></tr><tr><td>Anglais (Royaume-Uni)</td><td>en_GB</td></tr><tr><td>Anglais (États-Unis)</td><td>en_US</td></tr><tr><td>Français (Canada) Disponible à partir de la version&nbsp;2025.2</td><td>fr_CA</td></tr><tr><td>Français (France)</td><td>fr_FR</td></tr><tr><td>Allemand</td><td>de_DE</td></tr><tr><td>Italien</td><td>it_IT</td></tr><tr><td>Japonais</td><td>ja_JP</td></tr><tr><td>Coréen (disponible à partir de la version&nbsp;2025.2)</td><td>ko_KR</td></tr><tr><td>Portugais (Brésil)</td><td>pt_BR</td></tr><tr><td>Espagnol</td><td>es_ES</td></tr><tr><td>Suédois (disponible à partir de la version&nbsp;2025.3)</td><td>sv_SE</td></tr><tr><td>Thaïlandais (disponible à partir de la version&nbsp;2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent - Présentation et connaissances de la création Web et des tableaux de bord

**Remarque** : Le masquage des données basé sur des modèles et la détection de la toxicité ne sont pas pris en charge actuellement pour le français (Canada), le coréen et le portugais.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Langue</b></td><td><b>Code</b></td></tr><tr><td>Chinois (simplifié) Disponible à partir de la version&nbsp;2025.3</td><td>zh_CN</td></tr><tr><td>Chinois (traditionnel) Disponible à partir de la version&nbsp;2025.3</td><td>zh_TW</td></tr><tr><td>Néerlandais (disponible à partir de la version&nbsp;2025.3)</td><td>nl_NL</td></tr><tr><td>Anglais (Royaume-Uni)</td><td>en_GB</td></tr><tr><td>Anglais (États-Unis)</td><td>en_US</td></tr><tr><td>Français (Canada) Disponible à partir de la version&nbsp;2025.2</td><td>fr_CA</td></tr><tr><td>Français (France)</td><td>fr_FR</td></tr><tr><td>Allemand</td><td>de_DE</td></tr><tr><td>Italien</td><td>it_IT</td></tr><tr><td>Japonais</td><td>ja_JP</td></tr><tr><td>Coréen (disponible à partir de la version&nbsp;2025.2)</td><td>ko_KR</td></tr><tr><td>Portugais (Brésil)</td><td>pt_BR</td></tr><tr><td>Espagnol</td><td>es_ES</td></tr><tr><td>Suédois (disponible à partir de la version&nbsp;2025.3)</td><td>sv_SE</td></tr><tr><td>Thaïlandais (disponible à partir de la version&nbsp;2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent dans Tableau Desktop

**Remarque** : Le masquage des données basé sur des modèles et la détection de la toxicité ne sont pas pris en charge actuellement pour le français (Canada), le coréen et le portugais.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Langue</b></td><td><b>Code</b></td></tr><tr><td>Chinois (simplifié) Disponible à partir de la version&nbsp;2025.3</td><td>zh_CN</td></tr><tr><td>Chinois (traditionnel) Disponible à partir de la version&nbsp;2025.3</td><td>zh_TW</td></tr><tr><td>Néerlandais (disponible à partir de la version&nbsp;2025.3)</td><td>nl_NL</td></tr><tr><td>Anglais (Royaume-Uni)</td><td>en_GB</td></tr><tr><td>Anglais (États-Unis)</td><td>en_US</td></tr><tr><td>Français (Canada) Disponible à partir de la version&nbsp;2025.2</td><td>fr_CA</td></tr><tr><td>Français (France)</td><td>fr_FR</td></tr><tr><td>Allemand</td><td>de_DE</td></tr><tr><td>Italien</td><td>it_IT</td></tr><tr><td>Japonais</td><td>ja_JP</td></tr><tr><td>Coréen (disponible à partir de la version&nbsp;2025.2)</td><td>ko_KR</td></tr><tr><td>Portugais (Brésil)</td><td>pt_BR</td></tr><tr><td>Espagnol</td><td>es_ES</td></tr><tr><td>Suédois (disponible à partir de la version&nbsp;2025.3)</td><td>sv_SE</td></tr><tr><td>Thaïlandais (disponible à partir de la version&nbsp;2025.3)</td><td>th_TH</td></tr></tbody></table>

## Sélection de GML et routage des requêtes de GML géolocalisées

_S’applique uniquement à Tableau Cloud_

Tableau Agent ne prend pas en charge la sélection d’un grand modèle de langage (GML) géré par Salesforce.Tableau teste et sélectionne plutôt le meilleur modèle à utiliser, en fonction des performances, de la précision et du coût.

Les modèles utilisés par Tableau Agent prennent en charge le routage géolocalisé via la plateforme d’IA générative Einstein.La proximité de l’instance Azure OpenAI la plus proche est déterminée par la zone géographique Data Cloud de votre organisation Salesforce connectée.Si un modèle n’est pas disponible dans votre zone géographique Data Cloud, ou si la capacité disponible est insuffisante, les requêtes sont redirigées vers la zone géographique États-Unis.

Pour plus d’informations sur certains modèles de GML actuellement utilisés dans votre version de Tableau Agent, consultez [IA dans Tableau et utilisation des données](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_data.htm).Pour plus d’informations sur le routage des demandes de GML géolocalisées, consultez [Routage des requêtes de GML géolocalisées sur la plateforme d’IA générative Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&type=5) et [Routage des modèles géolocalisés](https://developer.salesforce.com/docs/einstein/genai/guide/supported-models.html#geo-aware-models) dans l’aide de Salesforce.

## Utilisation pratique de la Couche de confiance Einstein

_S’applique uniquement à Tableau Cloud_

L’IA dans Tableau dans Tableau Cloud est optimisé par Einstein AI et hérite de la couche de confiance Einstein et de ses contrôles de sécurité.

### Tableau Pulse

Les résumés des connaissances sont basés sur des connaissances de modèles et des valeurs calculées à l’aide de modèles statistiques déterministes.Tableau Pulse est également basé sur une couche de métriques qui délimite et sécurise un espace pour la détection des découvertes.Tableau Pulse utilise l’IA générative pour améliorer et synthétiser le langage des découvertes générées par Tableau.Le résultat est un résumé des découvertes dans des termes simples qui facilitent rapidement l’interaction de l’utilisateur.

Une meilleure correspondance sémantique pour la fonctionnalité Demander Q et R améliore la correspondance sémantique pour n’importe quelle langue.Les questions et les textes de connaissances sont envoyés à OpenAI dans le cadre du processus de calcul de la correspondance sémantique.Tous les appels à OpenAI passent par la Couche de confiance Einstein.

Tableau Agent dans Pulse utilise des algorithmes statistiques pour examiner des métriques groupées et mettre en évidence des connaissances pertinentes, intéressantes et qui méritent d’être approfondies.Tableau Agent dans Pulse utilise l’IA générative pour générer des connaissances clés intuitives, des visualisations pertinentes, des références sources et des questions de suivi suggérées.Parce qu’elle est alimentée par l’IA dans Tableau, vous pouvez lui poser des questions en utilisant vos propres mots pour obtenir des réponses en langage naturel sur vos données.

Tableau Agent dans Pulse offre un support multilingue pour les questions et réponses, compatible avec les langues disponibles dans Tableau Cloud.Les questions suggérées, les questions de suivi et les résumés des connaissances s’adaptent à la langue définie dans les paramètres du site.Tableau Agent dans Pulse détecte la langue utilisée par les utilisateurs pour leurs questions et renvoie parfaitement des réponses générées par le GML dans cette même langue, indépendamment de la langue du site ou des données.Pour plus de clarté et de cohérence, les noms de métriques et les filtres s’affichent toujours dans la langue dans laquelle ils ont été créés.

**Remarque** : Le masquage via la couche de confiance Einstein prend en charge six langues principales; les autres langues pourraient donner des réponses moins précises.Les noms des métriques conservent leur langue d’origine.La détection de la langue utilisée pour vos questions peut varier selon les paramètres régionaux non pris en charge.

Tableau Agent dans Pulse, via la couche de confiance Einstein, utilise des techniques avancées de recherche de schémas et d’apprentissage automatique pour détecter les données sensibles dans les requêtes.Les données personnelles identifiables (DPI), comme les noms et les adresses de courriel, sont automatiquement masquées à l’aide de l’apprentissage automatique.Pour des résultats optimaux, pensez à structurer vos données avec des identificateurs d’entité clairs et des étiquettes de champ cohérentes afin de minimiser l’ambiguïté et de garantir des résultats précis lors de l’application du masquage.

### Tableau Agent

**Remarque** : Le traitement de vos données présente quelques différences selon que vous utilisez Tableau Agent avec Tableau Cloud ou avec Tableau Server.Pour plus d’informations, consultez [Tableau Agent en action dans Tableau Server (version 2025.3 et versions ultérieures)](#Tableau).Peu importe la connexion utilisée, le résultat provenant d’un GML est une visualisation, un calcul, une planification de flux Prep ou une description de la ressource pour que vous puissiez l’examiner.

Pour permettre à Tableau Agent de générer une visualisation, analyser un tableau de bord, créer ou expliquer un calcul, nettoyer et transformer un flux (ou proposer des suggestions de nettoyage) ou proposer une description de ressource, il faut d’abord ancrer Tableau Agent dans vos données.

Lorsque vous lancez Tableau Agent, nous interrogeons la source de données à laquelle vous êtes connecté et créons un résumé qui contient les métadonnées des champs, comme les sous-titres des champs, leurs descriptions issues des commentaires (premiers 150 caractères) dans Tableau Desktop ou dans Tableau Catalog, les rôles des données et les types de données.Il échantillonne également jusqu’à 1 000 valeurs de champ uniques si le type de données est une chaîne (texte).Ce résumé est envoyé au grand modèle de langage (GML) pour créer des plongements vectoriels permettant à Tableau Agent de comprendre le contexte de vos données.Les résumés sont créés dans Tableau et les données contextuelles des résumés sont oubliées par le GML une fois les plongements vectoriels créés.

Depuis la version 2026.3.1, Tableau Agent échantillonne automatiquement vos données au démarrage, ce qui améliore les réponses de la fonctionnalité « Q et R de tableau de bord ».Pour plus d’informations, consultez [Q et R de tableau de bord](https://help.tableau.com/current/pro/desktop/fr-ca/dashboard-narratives.htm#dashboard-qa).

Lorsque vous entrez une question ou une demande dans le volet de conversation, une invite combinée comprenant l’entrée de l’utilisateur, les métadonnées décrivant l’état actuel de la visualisation (création Web) ou le flux Tableau Prep et le contexte historique du volet de conversation, transite par la couche de confiance Einstein jusqu’au GML.

Si vous utilisez Tableau Agent dans Tableau Cloud, l’invite transite par la couche de confiance Einstein avant d’atteindre le GML.

La Couche de confiance Einstein peut être utilisée pour masquer les données personnelles identifiables (DPI) avant qu’elles ne soient envoyées au GML, grâce à des techniques de masquage des données basés sur les tendances.À l’aide de techniques d’apprentissage automatique et de filtrage par motif, les DPI détectées dans les requêtes sont remplacées par des jetons génériques, puis démasquées avec les valeurs d’origine dans la réponse.Pour plus d’informations sur le masquage des données personnelles identifiables (DPI), consultez [Prise en charge linguistique de la région de la couche de confiance Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5) dans l’aide de Salesforce.

La réponse repasse par la couche de confiance Einstein pour déterminer la toxicité et démasquer toutes les données masquées.En raison de nos politiques de conservation des données zéro mises en place avec nos fournisseurs de GML tiers, toutes les données envoyées au GML ne sont pas conservées et sont supprimées après le renvoi d’une réponse.

Des techniques comme celle-ci garantissent que nos produits adoptent l’IA générative d’une manière permettant une relation de confiance.Parallèlement, vos données clients ne servent pas à entraîner un modèle global.

Vous souhaitez en savoir plus sur la Couche de confiance Einstein?Consultez [Couche de confiance Einstein : conçue pour la confiance](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm&type=5) dans l’aide de Salesforce, ou suivez le module [Couche de confiance Einstein](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer) sur Salesforce Trailhead.

## Tableau Agent en action dans Tableau Server (version 2025.3 et versions ultérieures)

**Remarque** : Tableau Agent dans Tableau Server est disponible pour les fonctionnalités de création de visualisations et de préparation de données dans Tableau Prep.Depuis la version 2026.3, Tableau Agent dans les tableaux de bord est disponible en version bêta avec Tableau Server+.

Si vous utilisez Tableau Agent dans Tableau Server, vous utiliserez un fournisseur de GML de votre organisation comme OpenAI ou Azure OpenAI (disponible à partir de Tableau Server version 2026.2).Depuis la version 2026.3, vous pouvez également vous connecter à une passerelle personnalisée pour utiliser n’importe quel modèle.

Quand vous formulez une question ou une demande dans le volet de conversation, l’invite n’utilise pas la couche de confiance Einstein.Par conséquent, les fonctionnalités intégrées de Tableau permettant de masquer les informations personnelles et de gérer les données ne seront pas actives.Tableau enverra plutôt votre question utilisateur et un petit échantillon aléatoire de valeurs par champ à votre GML.

Vous êtes responsable de la protection des données ou du masquage des DPI gérés par votre fournisseur.Vérifiez que l’entente avec votre propre fournisseur de GML et les paramètres connexes sont conformes aux stratégies de sécurité des données de votre organisation.

Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-ca/sites_gai_server.htm).

## Tableau Agent en action dans Tableau Studio

**Remarque** : Pour utiliser Tableau Agent dans Tableau Studio, il faut disposer de Tableau Desktop version 2026.3.1 ou plus récente, d’une autorisation de site Creator ou supérieure, et être connecté à un site Tableau avec une licence admissible.Pour plus d’informations, consultez [Utiliser Tableau Agent pour Tableau Studio.](https://help.tableau.com/current/pro/desktop/fr-ca/tableau-studio-agent.htm)  
Le traitement de vos données varie selon que vous vous connectez à un site Tableau Cloud ou Tableau Server.Dans les deux cas, le GML produit par exemple une visualisation, un calcul ou une extension que vous devez examiner.

### Ancrer Tableau Agent dans vos données

Lorsque vous vous connectez à une source de données et que vous ouvrez Tableau Agent, Tableau Studio interroge la source de données et crée un résumé.Le résumé est envoyé au GML pour créer des intégrations vectorielles permettant à Tableau Agent de comprendre le contexte de vos données.Le GML ignore le résumé une fois les intégrations créées.

### Envoyer une requête

Lorsque vous entrez une demande dans le volet Tableau Agent, Tableau Studio regroupe votre entrée avec les métadonnées de l’état actuel du classeur et avec les messages précédents, pour former une seule requête.

- **Tableau Cloud :** la requête passe par la couche de confiance Einstein, puis est transmise au GML.Si vous êtes connecté à une organisation Salesforce configurée, la couche de confiance Einstein masque les DPI avec des tendances avant l’envoi de la requête, puis il les rétablit dans la réponse.Le GML ne conserve pas vos données, qui ne sont pas utilisées pour entraîner des modèles globaux.
- Tableau Server : la requête n’utilise pas la couche de confiance Einstein.Tableau Studio transmet directement votre requête ainsi qu’un petit échantillon aléatoire de valeurs choisies pour chaque champ au fournisseur de GML de votre organisation.La protection des DPI, la conservation des données et la sécurité sont régies par l’entente conclue avec ce fournisseur.

Si vous utilisez la configuration par défaut de Tableau Agent sans connecter d’organisation Salesforce personnalisée, vous êtes connecté à une organisation Salesforce partagée dans laquelle la couche de confiance Einstein est déjà activée.

### Informations stockées sur votre ordinateur

Tableau Agent enregistre l’historique du clavardage et mémorise certains détails comme vos préférences.Les mémoires sont enregistrées dans Mon référentiel Tableau/Tableau Agent/.memories.

### Vérifier les résultats

Vérifiez les créations de Tableau Agent avant de les utiliser ou de les partager.Modifier un message dans le clavardage n’annule pas les modifications apportées à votre classeur.Pour les rétablir, utilisez Annuler.

## Examen des résultats de l’IA générative

L’IA dans Tableau est un outil qui vous aide à découvrir rapidement des aperçus, à prendre des décisions métier plus intelligentes et à être plus productif.Cette technologie ne remplace pas l’indispensable jugement humain.Vous êtes en fin de compte responsable de tous les résultats générés par le GML que vous intégrez dans votre analyse de données et que vous partagez avec vos utilisateurs.

Qu’il s’agisse de suggérer des procédures ou de générer des calculs à utiliser dans un flux Tableau Prep, de résumer des connaissances pour les métriques que vous suivez, de créer des visualisations à partir de vos données ou de rédiger des descriptions pour vos actifs de données, il est important de vérifier systématiquement que les résultats du GML sont exacts et pertinents.

Focalisez-vous sur l’exactitude et la sécurité du contenu avant de l’intégrer dans vos flux, vos visualisations et vos analyses.

- **Précision** : L’IA générative peut parfois « halluciner » : produire des résultats qui ne sont pas étayés par des faits ou qui ne sont pas fondés sur des sources existantes.Avant d’intégrer des suggestions, vérifiez que les principaux détails sont corrects.Par exemple, la syntaxe proposée pour un calcul est-elle prise en charge par Tableau?
- **Préjugés et toxicité** : Parce que l’IA est créée par des humains et formée sur des données générées par des humains, elle peut également contenir des préjugés contre des groupes traditionnellement marginalisés.Dans de rares cas, certaines sorties peuvent contenir un langage dommageable.Vérifiez que les sorties que vous générez conviennent à vos utilisateurs.
- **Préparer vos données** : optimisez vos données pour l’IA afin de tirer le meilleur parti de Tableau Agent.Appliquez ces [meilleures pratiques](https://help.tableau.com/current/online/fr-ca/web_author_einstein_best_practice.htm) ou téléversez les préférences métier dans vos classeurs pour aider Tableau Agent dans les tableaux de bord à comprendre votre activité.Si vous utilisez Tableau Knowledge, Tableau Agent dans les tableaux de bord peut également utiliser les préférences métier globales pour traiter les requêtes des utilisateurs et y répondre.Pour plus d’informations, consultez [Améliorer la qualité des réponses pour les Q et R de tableau de bord](https://help.tableau.com/current/pro/desktop/fr-ca/dashboard-narratives.htm#improve-response-quality-for-dashboard-qa) et [À propos de Tableau Knowledge](https://help.tableau.com/current/online/fr-ca/tableau_knowledge_about.htm).

Si les résultats ne vous conviennent pas ou ne répondent pas aux besoins de votre entreprise, vous n’êtes pas obligé de les utiliser.Certaines fonctionnalités vous permettent de modifier la réponse directement avant de l’appliquer à vos données. Vous pouvez également essayer de reprendre à zéro pour générer un autre résultat.Pour nous aider à améliorer le résultat, faites-nous connaître le problème en utilisant les boutons pouce en haut et pouce en bas, le cas échéant, et donnez-nous votre avis.