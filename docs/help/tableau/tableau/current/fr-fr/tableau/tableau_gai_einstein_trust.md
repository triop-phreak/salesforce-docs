---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47250823b7b5f2f366dea946cb24a3e0d4af232ddba5b95244963dfdce9bc260
title: IA dans Tableau et la confiance
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/tableau/tableau_gai_einstein_trust.md
canonical_url: https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2331e59d617a34d4f0d3901b02527eb6dffeac9bf2e4df8bf50bee874f71d740
description: Explains Einstein Trust Layer security, PII masking, and data privacy principles governing AI features in Tableau.
---
[Passer au contenu principal](#main-content)

# IA dans Tableau et la confiance

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Il est important d’assurer la sécurité de vos données pendant que vous innovez avec les nouvelles technologies.Avec IA dans Tableau, la confiance demeure notre valeur n°1 et nous faisons tout notre possible pour garantir la sécurité de vos données tout en créant des expériences précises et sûres.

À partir de la version 2025.3, vous pouvez utiliser Tableau Agent dans Tableau Server.Tableau Agent dans Tableau Server nécessite que vous vous connectiez à votre propre fournisseur de modèle de langage de grande taille (LLM), tel qu’OpenAI ou Azure OpenAI (disponible à partir de la version 2026.2).Lorsque vous utilisez votre propre fournisseur LLM, vos demandes ne passent pas par la couche de confiance Einstein et n’utilisent pas les contrats de fournisseur LLM de Salesforce.Le traitement de données, y compris la protection des données à caractère personnel, est intégralement régi par votre propre fournisseur et toutes les dispositions que vous avez mises en place.Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-fr/sites_gai_server.htm).

Le contenu de cette rubrique se concentre principalement sur l’utilisation des fonctionnalités IA dans Tableau pour Tableau Cloud.Tout contenu lié à l’utilisation des fonctionnalités d’IA dans Tableau pour Tableau Server est mentionné spécifiquement.

## IA dans Tableau et vos données

Dans Tableau Cloud, pour sécuriser vos données, Salesforce a conclu des accords avec des fournisseurs de modèle de langage de grande taille (LLM) tels qu’Azure OpenAI.Les organisations peuvent exploiter les capacités de l’IA générative sans que leurs données privées soient utilisées pour entraîner le LLM.

Dans Tableau Server, vous vous connecterez directement à votre propre LLM à l’aide de votre propre clé d’API ou via une passerelle personnalisée (version 2026.3 et ultérieure).Assurez-vous que le contrat de votre fournisseur LLM et les paramètres associés sont conformes aux stratégies de sécurité des données de votre organisation.Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-fr/sites_gai_server.htm).

## IA générative de confiance

_S’applique à Tableau Cloud uniquement_

Les solutions d’IA générative Einstein de Salesforce sont conçues, développées et fournies sur la base de cinq principes qui promeuvent une IA générative de confiance.

- **Précision** : nous donnons la priorité à l’exactitude, à la précision et au rappel dans nos modèles, et nous étayons les résultats de nos modèles avec des explications et des sources chaque fois que possible.Nous recommandons qu’une vérification humaine de la sortie du modèle avant tout partage avec les utilisateurs finaux.
- **Sécurité** : nous nous efforçons de détecter et d’atténuer les biais, la toxicité et les résultats nocifs des modèles utilisés dans nos produits grâce à des techniques de détection et d’atténuation de pointe.
- **Transparence** : nous veillons à ce que nos modèles et fonctionnalités respectent la provenance des données et soient ancrés dans vos données autant que possible.
- **Autonomisation** : nous sommes convaincus que nos produits doivent augmenter les capacités des individus et les rendre plus efficaces et plus utiles dans leur travail.
- **Durabilité** : nous nous efforçons de créer des modèles de taille adaptée qui privilégient la précision et réduisent notre empreinte carbone.

Pour en savoir plus sur l’IA de confiance, consultez [Recherche Salesforce : IA de confiance](https://www.salesforceairesearch.com/trusted-ai) (en anglais).

## Langues et paramètres régionaux pris en charge par IA dans Tableau

IA dans Tableau prend en charge l’anglais (en\_US).Depuis la version 2025.1 (version de février), un sous-ensemble de langues supplémentaires est pris en charge pour Tableau Agent et Tableau Pulse dans les domaines de fonctionnalités répertoriés dans cette section.Actuellement, l’IA générative dans Tableau Catalog et la fonctionnalité Q&R de tableau de bord de Tableau Agent ne prennent en charge que l’anglais (en\_US).

- Résumé d’insights Tableau Pulse et amélioration de correspondance sémantique dans la fonctionnalité Demander Q&R
- Tableau Agent dans Pulse (2025.2 et ultérieur)
- Tableau Agent dans la création Web Tableau Prep
- Tableau Agent dans Tableau Prep Builder (2025.2 et versions ultérieures)
- Tableau Agent dans la création de visualisations
- Tableau Agent dans les tableaux de bord - Présentation et insights (Tableau Cloud version 2026.2.4 et versions ultérieures)
- Tableau Agent dans Tableau Desktop

### Prise en charge des données à caractère personnel, de la sécurité des données et de plusieurs langues

La prise en charge des données à caractère personnel peut varier selon que vous utilisez Tableau Agent dans Tableau Cloud ou dans Tableau Server.

#### Tableau Cloud

La couche de confiance Einstein est conçue en tenant compte des modèles spécifiques aux paramètres régionaux et aux langues en matière de données à caractère personnel.Lorsqu’elles sont connectées à Tableau Cloud, les fonctionnalités d’IA dans Tableau héritent de la couche de confiance Einstein et des contrôles de sécurité pour les langues prises en charge.Certaines langues peuvent ne pas prendre entièrement en charge le masquage des données basé sur des modèles, la détection de toxicité ou les données d’audit et de commentaires.

Pour plus d’informations concernant les types de données pris en charge et la détection de la toxicité disponible par langue, ainsi que les types de données d’audit collectées pour l’IA générative, consultez [Région de la couche Trust Einstein et prise en charge des langues](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5), [Données d’audit et de commentaires sur l’IA générative Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5) et [Masquage des données de grand modèle de langue](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5) dans l’aide de Salesforce.

#### Tableau Server (à partir de la version 2025.3)

Lorsqu’elles sont connectées à Tableau Server, les fonctionnalités d’IA dans Tableau ne passent pas par la couche de confiance Einstein.Au lieu de cela, vos demandes sont envoyées à votre propre fournisseur LLM, soit directement, soit via une passerelle personnalisée.y compris le masquage des données à caractère personnel pour différentes langues.C’est à vous de veiller à ce que leur service et votre contrat puissent détecter et protéger efficacement les données à caractère personnel dans toutes les langues prises en charge par Tableau Agent.

La sécurité au niveau des lignes avec des filtres de source de données est respectée.

Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-fr/sites_gai_server.htm).

### Langues et paramètres régionaux par domaine de fonctionnalité

Lorsque vous utilisez Tableau Agent dans Tableau Cloud ou Tableau Server (à partir de la version 2025.3), la langue utilisée dans la réponse de l’IA générative est basée sur la Langue définie dans Paramètres de Mon compte.Si le paramètre dans Paramètres de Mon compte est défini sur Indéterminé, le paramètre de langue du navigateur est utilisé à la place.

Lorsque vous utilisez Tableau Agent dans Tableau Desktop et Tableau Prep Builder, la langue utilisée dans la réponse de l’IA générative est basée sur la langue sélectionnée dans le menu Aide > Choisir la langue.

Voici les langues actuellement prises en charge.

#### Résumés d’insights Tableau Pulse et Tableau Agent dans Pulse

**Remarque** : le masquage de la couche de confiance Einstein prend en charge 6 langues principales. L’utilisation d’autres langues peut dégrader la qualité de la réponse.Les noms des métriques restent dans leur langue d’origine.La détection de la langue d’entrée peut varier dans les paramètres régionaux non pris en charge.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Langue</b></td><td><b>Code</b></td></tr><tr><td>Chinois (simplifié)</td><td>zh_CN</td></tr><tr><td>Chinois (traditionnel)</td><td>zh_TW</td></tr><tr><td>Néerlandais</td><td>nl_NL</td></tr><tr><td>Anglais (Royaume-Uni)</td><td>en_GB</td></tr><tr><td>Anglais (États-Unis)</td><td>en_US</td></tr><tr><td>Français (Canada)</td><td>fr_CA</td></tr><tr><td>Français (France)</td><td>fr_FR</td></tr><tr><td>Allemand</td><td>de_DE</td></tr><tr><td>Italien</td><td>il_IT</td></tr><tr><td>Japonais</td><td>Ja_JP</td></tr><tr><td>Coréen</td><td>ko_KR</td></tr><tr><td>Portugais (Brésil)</td><td>pt_BR</td></tr><tr><td>Espagnol</td><td>es_ES</td></tr><tr><td>Suédois</td><td>sv_SE</td></tr><tr><td>Thaïlandais</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent dans la création Web Tableau Prep

**Remarque** : le masquage des données basé sur des modèles et la détection de toxicité ne sont actuellement pas pris en charge pour le coréen, le français (Canada) et le portugais.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Langue</b></td><td><b>Code</b></td></tr><tr><td>Chinois (simplifié) Disponible à partir de la version 2025.3</td><td>zh_CN</td></tr><tr><td>Chinois (traditionnel) Disponible à partir de la version 2025.3</td><td>zh_TW</td></tr><tr><td>Néerlandais (disponible à partir de la version 2025.3)</td><td>nl_NL</td></tr><tr><td>Anglais (Royaume-Uni)</td><td>en_GB</td></tr><tr><td>Anglais (États-Unis)</td><td>en_US</td></tr><tr><td>Français (Canada) Disponible à partir de la version 2025.2</td><td>fr_CA</td></tr><tr><td>Français (France)</td><td>fr_FR</td></tr><tr><td>Allemand</td><td>de_DE</td></tr><tr><td>Italien</td><td>il_IT</td></tr><tr><td>Japonais</td><td>Ja_JP</td></tr><tr><td>Coréen (disponible à partir de la version 2025.2)</td><td>ko_KR</td></tr><tr><td>Portugais (Brésil)</td><td>pt_BR</td></tr><tr><td>Espagnol</td><td>es_ES</td></tr><tr><td>Suédois (disponible à partir de la version 2025.3)</td><td>sv_SE</td></tr><tr><td>Thaï (disponible à partir de la version 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent dans Tableau Prep Builder

Tableau Agent dans Tableau Prep Builder est disponible à partir de la version 2025.2

**Remarque** : le masquage des données basé sur des modèles et la détection de toxicité ne sont actuellement pas pris en charge pour le coréen, le français (Canada) et le portugais.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Langue</b></td><td><b>Code</b></td></tr><tr><td>Chinois (simplifié) Disponible à partir de la version 2025.3</td><td>zh_CN</td></tr><tr><td>Chinois (traditionnel) Disponible à partir de la version 2025.3</td><td>zh_TW</td></tr><tr><td>Néerlandais (disponible à partir de la version 2025.3)</td><td>nl_NL</td></tr><tr><td>Anglais (Royaume-Uni)</td><td>en_GB</td></tr><tr><td>Anglais (États-Unis)</td><td>en_US</td></tr><tr><td>Français (Canada) Disponible à partir de la version 2025.2</td><td>fr_CA</td></tr><tr><td>Français (France)</td><td>fr_FR</td></tr><tr><td>Allemand</td><td>de_DE</td></tr><tr><td>Italien</td><td>il_IT</td></tr><tr><td>Japonais</td><td>Ja_JP</td></tr><tr><td>Coréen (disponible à partir de la version 2025.2)</td><td>ko_KR</td></tr><tr><td>Portugais (Brésil)</td><td>pt_BR</td></tr><tr><td>Espagnol</td><td>es_ES</td></tr><tr><td>Suédois (disponible à partir de la version 2025.3)</td><td>sv_SE</td></tr><tr><td>Thaï (disponible à partir de la version 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent - Création Web, présentation et insights de tableaux de bord

**Remarque** : le masquage des données basé sur des modèles et la détection de toxicité ne sont actuellement pas pris en charge pour le coréen, le français (Canada) et le portugais.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Langue</b></td><td><b>Code</b></td></tr><tr><td>Chinois (simplifié) Disponible à partir de la version 2025.3</td><td>zh_CN</td></tr><tr><td>Chinois (traditionnel) Disponible à partir de la version 2025.3</td><td>zh_TW</td></tr><tr><td>Néerlandais (disponible à partir de la version 2025.3)</td><td>nl_NL</td></tr><tr><td>Anglais (Royaume-Uni)</td><td>en_GB</td></tr><tr><td>Anglais (États-Unis)</td><td>en_US</td></tr><tr><td>Français (Canada) Disponible à partir de la version 2025.2</td><td>fr_CA</td></tr><tr><td>Français (France)</td><td>fr_FR</td></tr><tr><td>Allemand</td><td>de_DE</td></tr><tr><td>Italien</td><td>il_IT</td></tr><tr><td>Japonais</td><td>Ja_JP</td></tr><tr><td>Coréen (disponible à partir de la version 2025.2)</td><td>ko_KR</td></tr><tr><td>Portugais (Brésil)</td><td>pt_BR</td></tr><tr><td>Espagnol</td><td>es_ES</td></tr><tr><td>Suédois (disponible à partir de la version 2025.3)</td><td>sv_SE</td></tr><tr><td>Thaï (disponible à partir de la version 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent dans Tableau Desktop

**Remarque** : le masquage des données basé sur des modèles et la détection de toxicité ne sont actuellement pas pris en charge pour le coréen, le français (Canada) et le portugais.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Langue</b></td><td><b>Code</b></td></tr><tr><td>Chinois (simplifié) Disponible à partir de la version 2025.3</td><td>zh_CN</td></tr><tr><td>Chinois (traditionnel) Disponible à partir de la version 2025.3</td><td>zh_TW</td></tr><tr><td>Néerlandais (disponible à partir de la version 2025.3)</td><td>nl_NL</td></tr><tr><td>Anglais (Royaume-Uni)</td><td>en_GB</td></tr><tr><td>Anglais (États-Unis)</td><td>en_US</td></tr><tr><td>Français (Canada) Disponible à partir de la version 2025.2</td><td>fr_CA</td></tr><tr><td>Français (France)</td><td>fr_FR</td></tr><tr><td>Allemand</td><td>de_DE</td></tr><tr><td>Italien</td><td>il_IT</td></tr><tr><td>Japonais</td><td>Ja_JP</td></tr><tr><td>Coréen (disponible à partir de la version 2025.2)</td><td>ko_KR</td></tr><tr><td>Portugais (Brésil)</td><td>pt_BR</td></tr><tr><td>Espagnol</td><td>es_ES</td></tr><tr><td>Suédois (disponible à partir de la version 2025.3)</td><td>sv_SE</td></tr><tr><td>Thaï (disponible à partir de la version 2025.3)</td><td>th_TH</td></tr></tbody></table>

## Sélection de modèle LLM et routage des requêtes LLM géolocalisées

_S’applique à Tableau Cloud uniquement_

Tableau Agent ne prend pas en charge la sélection d’un modèle de langage de grande taille (LLM) géré par Salesforce.Au lieu de cela, Tableau teste et sélectionne le meilleur modèle à utiliser, en fonction des performances, de la précision et du coût.

Les modèles utilisés par Tableau Agent prennent en charge l’acheminement géolocalisé des modèles via la plate-forme d’IA générative Einstein.La proximité de l’instance Azure OpenAI la plus proche est déterminée par la région Data Cloud de votre organisation Salesforce connectée.Si un modèle n’est pas disponible dans votre région Data Cloud, ou si la capacité disponible est insuffisante, les requêtes sont acheminées vers la région États-Unis.

Pour des informations sur les modèles LLM spécifiques actuellement utilisés dans votre version de Tableau Agent, consultez [L’IA dans Tableau et l’utilisation des données](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_data.htm).Pour plus d’informations sur le routage des requêtes LLM géo-sensibles, consultez [Acheminement des requêtes LLM géosensibles sur la plate-forme IA générative Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&type=5) et [Routage pour les modèles géosensibles](https://developer.salesforce.com/docs/einstein/genai/guide/supported-models.html#geo-aware-models) dans l’aide de Salesforce.

## La Couche de confiance Einstein en action

_S’applique à Tableau Cloud uniquement_

La fonctionnalité IA dans Tableau est optimisée par l’IA Einstein et hérite de la couche de confiance Einstein et des contrôles de sécurité.

### Tableau Pulse

Les résumés d’insights sont basés sur des insights modélisés et des valeurs calculées à l’aide de modèles statistiques déterministes.Tableau Pulse est également basé sur une couche de métriques qui fournit un espace limité et sécurisé pour la détection des insights.Tableau Pulse utilise l’IA générative pour améliorer et synthétiser le langage des insights générés par Tableau.Le résultat est un résumé d’insights dans un langage facile à comprendre avec lequel l’utilisateur peut interagir rapidement.

La correspondance sémantique améliorée pour Q&R améliore la correspondance sémantique dans n’importe quelle langue.Les questions et les textes des insights sont envoyés à OpenAI dans le cadre du processus de calcul de la correspondance sémantique.Tous les appels à OpenAI passent par la Couche de confiance Einstein.

Tableau Agent dans Pulse utilise des algorithmes statistiques pour examiner des métriques regroupées et découvrir des insights pertinents, intéressants et méritant d’être analysés.Il utilise l’IA générative pour générer des insights clés intuitifs, des visualisations pertinentes, des références de sources et des questions de suivi suggérées.Du fait qu’elle est optimisée par IA dans Tableau, vous pouvez poser des questions avec vos propres mots pour obtenir des réponses sur vos données.

Tableau Agent dans Pulse prend désormais en charge les questions et réponses dans plusieurs langues, selon les langues prises en charge par Tableau Cloud.Les questions suggérées, les questions de suivi et les résumés d’insights s’adaptent au contexte linguistique du site.Tableau Agent dans Pulse détecte la langue d’entrée lorsque les utilisateurs posent des questions et renvoie de manière transparente les réponses LLM dans cette langue, même si elle diffère de la langue du site ou des données.Pour plus de clarté et de cohérence, les noms de métriques et les filtres restent toujours dans leur langue d’origine.

**Remarque** : le masquage de la couche de confiance Einstein prend en charge 6 langues principales. L’utilisation d’autres langues peut dégrader la qualité de la réponse.Les noms des métriques restent dans leur langue d’origine.La détection de la langue d’entrée peut varier dans les paramètres régionaux non pris en charge.

Tableau Agent dans Pulse, via la Couche de confiance Einstein, utilise des techniques avancées de correspondance de modèles et de machine learning pour détecter les données sensibles dans les invites.Les données personnelles identifiables (DPI), telles que les noms et les adresses e-mail, sont automatiquement masquées à l’aide du machine learning.Pour des résultats optimaux, envisagez de structurer vos données avec des identificateurs d’entité clairs et des étiquettes de champ cohérentes afin de minimiser l’ambiguïté et de garantir des résultats précis lors de l’application du masquage.

### Tableau Agent

**Remarque** : en matière de traitement de vos données, il existe quelques différences selon que vous utilisez Tableau Agent avec Tableau Cloud ou avec Tableau Server.Pour plus d’informations, consultez [Tableau Agent en action dans Tableau Server (à partir de la version 2025.3)](#Tableau)Quelle que soit la connexion que vous utilisez, le résultat renvoyé par le LLM est une visualisation, un calcul, un plan de flux Prep ou une description de la ressource que vous pouvez alors d’emblée analyser.

Pour que Tableau Agent puisse retourner une visualisation, analyser un tableau de bord, créer ou expliquer un calcul, nettoyer et transformer un flux ou faire des suggestions de nettoyage pour ce flux, ou suggérer une description de ressource, nous devons d’abord ancrer Tableau Agent dans vos données.

Lorsque vous lancez Tableau Agent, nous interrogeons la source de données à laquelle vous êtes connecté et créons un résumé incluant les métadonnées des champs, par exemple les légendes de champ, les descriptions de champ à partir des commentaires (les 150 premiers caractères) dans Tableau Desktop ou depuis Tableau Catalog, les rôles des données et les types de données.Il échantillonne également jusqu’à 1 000 valeurs de champ uniques si le type de données est une chaîne (texte).Ce résumé est envoyé au modèle de langage de grande taille (LLM) pour créer des intégrations vectorielles afin que Tableau Agent puisse comprendre le contexte de vos données.La création du résumé s’effectue dans Tableau et les données contextuelles du résumé sont oubliées par le LLM dès que les intégrations vectorielles sont créées.

À partir de la version 2026.3.1, afin d’améliorer les réponses pour Q&R de tableau de bord, Tableau Agent échantillonne automatiquement vos données lorsque vous le démarrez.Pour plus d’informations, consultez [Q&R de tableau de bord](https://help.tableau.com/current/pro/desktop/fr-fr/dashboard-narratives.htm#dashboard-qa).

Lorsque vous tapez une question ou une requête dans le volet de conversation, une invite combinée composée de la saisie de l’utilisateur, des métadonnées décrivant l’état actuel de la visualisation (création Web), du flux Tableau Prep et du contexte historique du volet de conversation transite par la couche de confiance Einstein jusqu’au modèle LLM.

Si vous utilisez Tableau Agent dans Tableau Cloud, l’invite transite par la couche de confiance Einstein jusqu’au LLM.

La couche de confiance Einstein peut être utilisée pour masquer les données à caractère personnel (PII) avant qu’elles ne soient envoyées au LLM.À l’aide de techniques de machine learning et de correspondance de modèles, les données à caractère personnel dans les invites sont remplacées par des jetons génériques, puis affichées avec les valeurs d’origine dans la réponse.Pour plus d’informations sur le masquage des informations à caractère personnel, consultez [Prise en charge linguistique de la région de la couche de confiance Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5) dans l’aide de Salesforce.

La réponse revient via la couche de confiance Einstein pour vérifier la toxicité et révéler toutes les données masquées.En raison de nos règles de zéro conservation des données en vigueur avec nos fournisseurs LLM tiers, aucune des données envoyées au LLM n’est conservée. Elles sont supprimées après le renvoi d’une réponse.

Ce type de techniques garantit que nos produits adoptent l’IA générative de manière fiable.Dans le même temps, vos données client ne sont pas utilisées pour entraîner un modèle global.

Vous souhaitez en savoir plus sur la Couche de confiance Einstein ?Consultez [Couche de confiance Einstein : conçue pour la confiance](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm&type=5) dans l’aide de Salesforce, ou utilisez le module [Couche de confiance Einstein](https://trailhead.salesforce.com/fr/content/learn/modules/the-einstein-trust-layer) sur Salesforce Trailhead.

## Tableau Agent en action dans Tableau Server (à partir de la version 2025.3)

**Remarque** : Tableau Agent dans Tableau Server est disponible pour les fonctionnalités de création de visualisations et de préparation des données Tableau Prep.À partir de la version 2026.3, Tableau Agent dans les tableaux de bord est disponible en version bêta avec Tableau Server+.

Si vous utilisez Tableau Agent dans Tableau Server, vous utiliserez le fournisseur LLM de votre entreprise, par exemple OpenAI ou Azure OpenAI (disponible dans Tableau Server version 2026.2).À compter de la version 2026.3, vous pouvez également vous connecter à une passerelle personnalisée pour utiliser n’importe quel modèle.

Lorsque vous saisissez ou posez une question dans le volet de conversation, l’invite n’utilise pas la couche de confiance Einstein.Cela signifie que les fonctionnalités intégrées de Tableau permettant de masquer les données à caractère personnel et de gérer les données ne fonctionneront pas.Au lieu de cela, Tableau envoie votre question d’utilisateur et un petit échantillon aléatoire de valeurs par champ à votre compte LLM.

Vous êtes responsable de la protection des données ou du masquage des données à caractère personnel qui se produit du côté de votre fournisseur.Assurez-vous que votre propre contrat de fournisseur LLM et les paramètres associés respectent les stratégies de sécurité des données de votre organisation.

Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-fr/sites_gai_server.htm).

## Tableau Agent en action dans Tableau Studio

**Remarque** : Tableau Agent dans Tableau Studio exige Tableau Desktop version 2026.3.1 ou ultérieure, une autorisation de site Creator ou supérieure, et que vous soyez connecté à un site Tableau avec une licence éligible.Pour plus d’informations, consultez [Utiliser Tableau Agent pour Tableau Studio.](https://help.tableau.com/current/pro/desktop/fr-fr/tableau-studio-agent.htm)  
La manière dont vos données sont traitées varie selon que vous vous connectez à un site Tableau Cloud ou Tableau Server.Quelle que soit l’option que vous utilisez, le résultat renvoyé par le LLM est un élément que vous pouvez analyser, comme une visualisation, un calcul ou une extension.

### Ancrer Tableau Agent dans vos données

Lorsque vous vous connectez à une source de données et que vous ouvrez Tableau Agent, Tableau Studio interroge la source de données et crée un résumé.Le résumé est envoyé au LLM pour créer des intégrations vectorielles afin que Tableau Agent comprenne le contexte de vos données.Le LLM oublie le résumé dès que les intégrations sont créées.

### Envoyer une demande

Lorsque vous saisissez une demande dans la fenêtre Tableau Agent, Tableau Studio combine votre entrée, les métadonnées sur l’état actuel de votre classeur et les messages précédents de la conversation en une seule invite.

- **Tableau Cloud :** l’invite transite par la couche de confiance Einstein jusqu’au LLM.Si vous êtes connecté à une organisation Salesforce configurée, la couche de confiance Einstein masque les données à caractère personnel (PII) en utilisant le masquage des données basé sur des modèles avant l’envoi de l’invite, et les affiche dans la réponse.Le LLM ne conserve pas vos données et vos données ne sont pas utilisées pour entraîner des modèles globaux.
- Tableau Server : l’invite n’utilise pas la couche de confiance Einstein.Tableau Studio envoie votre demande ainsi qu’un petit échantillon aléatoire de valeurs par champ directement au fournisseur LLM de votre organisation.La protection des données à caractère personnel, la rétention des données et la sécurité sont régies par le contrat que vous avez conclu avec ce fournisseur.

Si vous utilisez la configuration par défaut de Tableau Agent sans connecter une organisation Salesforce personnalisée, vous êtes connecté à une organisation Salesforce partagée sur laquelle la couche de confiance Einstein est préactivée.

### Informations stockées sur votre ordinateur

Tableau Agent enregistre l’historique des conversations et mémorise des détails tels que vos préférences.Les souvenirs sont enregistrés dans My Tableau Repository/Tableau Agent/.memories.

### Examiner les résultats

Examinez tout ce que Tableau Agent crée avant de l’utiliser ou de le partager.Modifier un message dans la conversation n’annule pas les modifications apportées à votre classeur.Pour les annuler, utilisez Annuler.

## Vérification des résultats de l’IA générative

L’IA dans Tableau est un outil qui vous aide à découvrir rapidement des insights, à prendre des décisions métier plus intelligentes et à améliorer votre productivité.Cette technologie ne remplace pas le jugement humain.Au bout du compte, vous êtes responsable de tous les résultats générés par LLM que vous intégrez à votre analyse de données et que vous partagez avec vos utilisateurs.

Qu’il s’agisse de générer des calculs à utiliser dans un flux Tableau Prep, de résumer les insights sur les métriques que vous suivez, de créer des visualisations pour vous à partir de vos données ou de rédiger des descriptions de vos ressources de données, il est important de toujours vérifier que la sortie LLM est exacte et appropriée.

Concentrez-vous sur l’exactitude et la sécurité du contenu avant de l’intégrer dans vos flux, visualisations et analyses.

- **Précision**’ l’IA générative peut parfois « halluciner », c’est-à-dire fabriquer des résultats qui ne sont pas fondés sur des faits ou des sources existantes.Avant d’intégrer des suggestions, vérifiez que les détails clés sont corrects.Par exemple, la syntaxe proposée pour un calcul est-elle prise en charge par Tableau ?
- **Biais et toxicité** : parce que l’IA est créée par des humains et entraînée sur des données créées par des humains, elle peut également contenir des biais à l’encontre de groupes historiquement marginalisés.Dans de rares cas, certaines sorties peuvent contenir un langage dommageable.Vérifiez vos sorties pour vous assurer qu’elles conviennent à vos utilisateurs.
- **Préparation de vos données** : tirez le meilleur parti de Tableau Agent en optimisant vos données pour l’IA.Appliquez ces [meilleures pratiques](https://help.tableau.com/current/online/fr-fr/web_author_einstein_best_practice.htm) ou, pour aider Tableau Agent dans les tableaux de bord à comprendre votre entreprise, vous pouvez charger des préférences d’entreprise dans vos classeurs.Si vous utilisez Tableau Knowledge, Tableau Agent dans les tableaux de bord peut également utiliser des préférences d’entreprise globales pour traiter les demandes des utilisateurs et y répondre.Pour plus d’informations, consultez [Améliorer la qualité des réponses pour Q&R de tableau de bord](https://help.tableau.com/current/pro/desktop/fr-fr/dashboard-narratives.htm#improve-response-quality-for-dashboard-qa) et [À propos de Tableau Knowledge](https://help.tableau.com/current/online/fr-fr/tableau_knowledge_about.htm).

Si le résultat ne répond pas à vos normes ou aux besoins de votre entreprise, rien ne vous oblige à l’utiliser.Certaines fonctionnalités vous permettent de modifier la réponse directement avant de l’appliquer à vos données, et vous pouvez également faire une nouvelle tentative pour générer une autre sortie.Pour nous aider à améliorer le résultat, faites-nous savoir ce qui n’allait pas en utilisant les boutons pouce vers le haut et pouce vers le bas lorsqu’ils sont disponibles et faites-nous part de vos commentaires.