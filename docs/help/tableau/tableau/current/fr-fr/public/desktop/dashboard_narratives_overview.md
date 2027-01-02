---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cdea7f8c009f8713ab8a2b17bca4ca8d51f82dadc3b7c44a9ce6a8149017db18
title: Tableau Agent dans les tableaux de bord
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/dashboard_narratives_overview.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/dashboard_narratives_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0a5f211f11d36e9f9739ecc8762b5a6e139eefc46de022098c88bdee119934d
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Tableau Agent dans les tableaux de bord

**Remarque** : Tableau Agent dans les tableaux de bord est disponible dans Tableau Server à partir de la version 2026.3.Si vous vous connectez à votre fournisseur LLM à l’aide d’une passerelle personnalisée avec l’authentification OAuth, Tableau Agent dans les tableaux de bord n’est pas pris en charge.Pour utiliser Tableau Agent dans les tableaux de bord avec Tableau Server, vous devez accepter la version bêta.Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-fr/sites_gai_server.htm).

En tant qu’analyste de données, vous travaillez d’arrache-pied pour créer des tableaux de bord qui permettent aux utilisateurs métier de trouver rapidement des insights sur les données et d’agir ainsi sur ce qui compte le plus.Cependant, il faut parfois du temps à ces consommateurs pour trouver des insights pertinents, parcourir le tableau de bord et identifier les données sur lesquelles se concentrer, ou même déterminer si ce tableau de bord leur est destiné.

De plus, ils peuvent avoir des questions ou souhaiter approfondir la compréhension de certains points de données,d’où une éventuelle charge de travail supplémentaire pour vous, l’auteur.

Découvrez Tableau Agent dans les tableaux de bord, un assistant IA pour les consommateurs de vos tableaux de bord.Tableau Agent peut fournir une présentation des données d’un tableau de bord et obtenir rapidement des insights pertinents d’un simple clic sur un bouton.Les utilisateurs peuvent également poser des questions approfondies sur les données sous-jacentes en tapant simplement leur question en langage naturel dans une zone de texte.

Tableau Agent ne peut pas vous aider à créer un tableau de bord.Par contre, Il peut proposer un court résumé du tableau de bord, fournir des insights par graphique et répondre à des questions avec du texte et des tableaux.

![Tableau de bord avec le volet Tableau Agent ouvert et affichant une présentation, des insights et des réponses à des questions.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_all_264.1.png)

## Ce qui est inclus

Tableau Agent dans les tableaux de bord inclut 3 fonctionnalités :

- Présentation du tableau de bord
- Insights de tableau de bord
- Q&R de tableau de bord

Toutes ces fonctionnalités préservent votre sécurité en adhérant strictement à la sécurité au niveau des lignes, aux autorisations Tableau et aux contrôles d’accès existants.Les utilisateurs pourront uniquement accéder aux données que vous souhaitez qu’ils voient.Pour utiliser pleinement toutes ces fonctionnalités, les utilisateurs doivent se voir attribuer les autorisations Accès à l’IA et Requête sur les données complètes.Pour plus d’informations, consultez [Conditions préalables](#Prerequisites).

### Présentation du tableau de bord

_Pris en charge dans Tableau Cloud (avec Tableau Cloud+ ou Tableau+) et dans Tableau Server à partir de la version 2026.3 (avec Tableau Server+)_

La présentation du tableau de bord analyse les visualisations d’un tableau de bord et renvoie un résumé qui décrit au Viewer le sujet du tableau de bord.Les consommateurs du tableau de bord peuvent ainsi comprendre le contexte du tableau de bord, l’intégrer rapidement et déterminer si le tableau de bord répond à leurs besoins.

En tant qu’auteur de tableau de bord, vous pouvez activer ou désactiver cette fonctionnalité pour chaque tableau de bord.L’option permettant de configurer les fonctionnalités de Tableau Agent dans les tableaux de bord est disponible dans Tableau Desktop ainsi que sur le Web dans Tableau Cloud et Tableau Server.

![Tableau de bord Tableau avec Tableau Agent ouvert et affichant un résumé du tableau de bord.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_overview_264.1.png)

### Insights de tableau de bord

_Pris en charge dans Tableau Cloud (avec Tableau Cloud+ ou Tableau+) et dans Tableau Server à partir de la version 2026.3 (avec Tableau Server+)_

Les insights de tableau de bord créent un ensemble d’insights récapitulatifs basés sur les visualisations du tableau de bord.Ils n’accèdent pas aux champs inutilisés de votre source de données et n’en incluent pas dans les insights créés.Avec les Insights de tableau de bord, les consommateurs de tableau de bord peuvent rapidement se concentrer sur les insights les plus importants, visualisation par visualisation.

En tant qu’auteur, vous pouvez activer ou désactiver les narrations de tableau de bord pour les consommateurs, pour chaque tableau de bord individuellement.Vous pouvez également configurer la narration de tableau de bord de manière à inclure ou exclure certaines feuilles de calcul, ou à vous concentrer uniquement sur certains types d’insights.

L’option permettant de configurer les fonctionnalités de Tableau Agent dans les tableaux de bord est disponible dans Tableau Desktop ainsi que sur le Web dans Tableau Cloud et Tableau Server.

![Tableau de bord Tableau avec Tableau Agent ouvert et affichant des insights par visualisation.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_insights_264.1.png)

Tableau Agent peut créer les types d’insights suivants :

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td><b>Type d’insight</b></td><td><b>Définition</b></td></tr><tr><td>Contribution concentrée</td><td>S’affiche lorsqu’un petit nombre de membres de dimension constituent la majorité (50&nbsp;% ou plus) de la contribution à une métrique.</td></tr><tr><td>Principaux facteurs contributeurs</td><td>Affiche les valeurs des membres de dimension qui ont le plus changé dans le même sens que la modification observée dans la métrique.</td></tr><tr><td>Tendance actuelle</td><td>Affiche les tendances actuelles pour communiquer le taux de changement, la direction et les fluctuations de la valeur de la métrique.</td></tr><tr><td>Changement de tendance</td><td>Affiche les nouvelles tendances qui s’écartent considérablement de la tendance actuelle.Ces insights communiquent le taux de changement, la direction et les fluctuations de la valeur de la métrique.</td></tr><tr><td>Contributeurs ayant le moins d’impact</td><td>Affiche les valeurs les plus basses d’une dimension pour une métrique dans une plage de temps donnée.</td></tr><tr><td>Principaux facteurs inverses</td><td>Affiche les valeurs des membres de dimension qui ont le plus changé dans la direction opposée à la modification observée dans la métrique.</td></tr><tr><td>Valeurs inattendues (valeurs atypiques)</td><td>Indique quand la valeur d’une métrique pour une plage de temps donnée est supérieure ou inférieure à la plage attendue en fonction des observations historiques de la métrique.</td></tr></tbody></table>

### Q&R de tableau de bord

Pris en charge dans Tableau Cloud (avec Tableau Cloud+ ou Tableau+) et dans Tableau Server à partir de la version 2026.3 (avec Tableau Server+)

Que vous ayez une question sur votre tableau de bord ou que vous souhaitiez simplement approfondir l’analyse des données, la fonctionnalité Q&R de tableau de bord est la solution.Avec les autorisations appropriées, même les utilisateurs dotés du rôle Viewer peuvent saisir une question sur leurs données et Tableau Agent interrogera la source de données sous-jacentes.

Avec la fonctionnalité Q&R de tableau de bord, vous pouvez poser des questions de type « Quoi » et « Pourquoi » en langage naturel.Par exemple : « Quels établissements de Californie classés comme soins d’urgence affichent un temps d’attente moyen > 90 minutes ? ».« Pourquoi « Client A » affiche-t-il un profit négatif important ? ».

Tableau Agent peut répondre à ces questions en utilisant la source de données du classeur, qu’elle soit publiée ou intégrée.

Tableau Agent peut répondre avec du texte et des tableaux, ou même une visualisation, et vous pouvez examiner en détail la réponse pour voir comment elle a été trouvée.La fonctionnalité Q&R de tableau de bord montre toutes les étapes du raisonnement que Tableau Agent a suivies pour trouver sa réponse, ainsi qu’un résumé des données utilisées. Vous avez ainsi l’assurance que la réponse est exacte.

En tant qu’auteur de tableau de bord, vous pouvez activer ou désactiver cette fonctionnalité pour chaque tableau de bord.L’option permettant de configurer les fonctionnalités de Tableau Agent dans les tableaux de bord est disponible dans Tableau Desktop ainsi que sur le Web dans Tableau Cloud et Tableau Server.

Vous pouvez également améliorer la qualité des réponses de Tableau Agent en chargeant les préférences d’entreprise de votre organisation, telles que la façon dont votre entreprise utilise des données spécifiques ou la terminologie propre à votre entreprise.Le chargement des préférences d’entreprise n’est actuellement pris en charge que dans Tableau Cloud.

De plus, si votre organisation utilise Tableau Knowledge, Tableau Agent dans Q&R du tableau de bord se connecte directement à votre graphe de connaissances.Il évalue les préférences d’entreprise globales définies dans l’ensemble du graphe pour guider ses réponses, tout en ingérant automatiquement toutes les préférences d’entreprise au niveau du classeur que vous chargez.Pour plus d’informations, consultez [Améliorer la qualité des réponses pour Q&R de tableau de bord](https://help.tableau.com/current/pro/desktop/fr-fr/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A) et [À propos de Tableau Knowledge](https://help.tableau.com/current/online/fr-fr/tableau_knowledge_about.htm).

**Remarque** : Tableau Knowledge est actuellement pris en charge dans Tableau Cloud et n’est pas disponible lors de la connexion à Tableau Server.

![Tableau de bord Tableau montrant une réponse de Tableau Agent.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_Q_A_264.1.png)

## Tableau Agent et la confiance

_S’applique à Tableau Cloud uniquement_

Tableau Agent repose sur la [couche de confiance Einstein](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust_layer.htm) et hérite de toutes ses fonctionnalités de sécurité, gouvernance et confiance.Lorsque vous interagissez avec Tableau Agent, les données envoyées au modèle de langage de grande taille (LLM, ou Large Language Model) ne sont pas enregistrées dans le LLM et aucune donnée client n’est jamais utilisée pour entraîner le modèle.

La couche de confiance Einstein peut être utilisée pour masquer les données à caractère personnel (PII), en utilisant le masquage des données basé sur un modèle, avant qu’elles ne soient envoyées au LLM.À l’aide de techniques de machine learning et de correspondance de modèles, les données à caractère personnel dans les invites sont remplacées par des jetons génériques, puis affichées avec les valeurs d’origine dans la réponse.Pour plus d’informations sur la configuration du masquage des données, consultez [Sélection des données à masquer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) dans l’aide de Salesforce.Pour une couche de protection supplémentaire, la couche de confiance Einstein garantit qu’après avoir traité l’invite et la réponse, le LLM oublie à la fois l’un et l’autre.

### Tableau Server (à partir de la version 2026.3)

Lorsqu’elles sont connectées à Tableau Server, les fonctionnalités d’IA dans Tableau ne passent pas par la couche de confiance Einstein.Au lieu de cela, vos demandes sont envoyées à votre propre fournisseur LLM, soit directement, soit via une passerelle personnalisée.y compris le masquage des données à caractère personnel pour différentes langues.C’est à vous de veiller à ce que leur service et votre contrat puissent détecter et protéger efficacement les données à caractère personnel dans toutes les langues prises en charge par Tableau Agent.

## Considérations sur la facturation de Tableau Agent

**Remarque** : à compter d’octobre 2025, la fonctionnalité IA dans Tableau ne consomme plus de crédits Requêtes Einstein pour l’utilisation de l’IA.D’autres services, tels que les services Data 360, peuvent, quant à eux, continuer à consommer d’autres types de crédits.Les crédits Data 360 incluent les crédits de services de données et les crédits Flex.Le type et le nombre de crédits consommés varient en fonction du modèle de crédit que vous avez choisi pour votre organisation Salesforce.Pour plus d’informations, consultez [FAQ sur les mises à jour de la grille tarifaire des requêtes Einstein et des crédits flexibles](https://help.salesforce.com/s/articleView?id=005197697&type=1) et [Considérations relatives à la facturation pour l’audit et les commentaires](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) dans le Centre d’aide de Salesforce.

Lorsque vous utilisez les fonctionnalités d’IA générative en étant connecté à Tableau Cloud, elles peuvent consommer des crédits Data 360 si vous utilisez la fonctionnalité Collecte et stockage des données Einstein (également appelée Piste d’audit) dans le cadre de votre configuration d’IA dans Tableau.Pour plus d’informations, consultez [Utilisation d’IA dans Tableau](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_usage.htm).

Vous pouvez afficher votre consommation de crédits dans votre organisation Salesforce à l’aide de tableaux de bord prédéfinis et du portefeuille numérique. Vous pouvez aussi vous connecter à vos données Data 360 depuis Tableau et créer des visualisations à l’aide des données des tables du portefeuille numérique. Pour plus d’informations, consultez [Afficher la consommation de crédits](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_usage_view.htm).

Lorsque vous vous connectez à Tableau Agent dans Tableau Server, vous utilisez votre propre instance de fournisseur LLM.Étant donné que vos données passent par cette connexion dédiée, vos demandes ne transitent pas par la couche de confiance Einstein et n’entraînent aucune facturation associée.Votre utilisation sera facturée directement, conformément à votre contrat de fournisseur LLM spécifique.

## Conditions préalables

Avant de pouvoir utiliser Tableau Agent dans les tableaux de bord Tableau, vous devez vous assurer que les conditions préalables suivantes sont remplies :

- Connectez-vous à un site Tableau Cloud avec Tableau Cloud+ ou Tableau+, à un site d’évaluation de Tableau Cloud ou à Tableau Server (à partir de la version 2026.3) avec Server+.
- (Administrateur) Assurez-vous que le paramètre de site IA dans Tableau pour Tableau Agent dans les tableaux de bord est activé.Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Cloud](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm).
- (Administrateur, responsable de projet ou propriétaire de contenu) Accordez aux utilisateurs des autorisations Accès à l’IA et Requête sur les données complètes pour les utilisateurs de votre tableau de bord.Si l’option est activée, les utilisateurs de Tableau Cloud peuvent également demander l’accès directement depuis Tableau Agent dans le classeur.Pour plus d’informations, consultez [Configurer IA dans Tableau](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm#configure-ai-in-tableau) et [Autorisations](https://help.tableau.com/current/online/fr-fr/permissions.htm#DashboardAgent).
- (Auteur) Utilisez la [Liste de contrôle des meilleures pratiques](https://help.tableau.com/current/online/fr-fr/web_author_einstein_best_practice.htm) de Tableau Agent pour vous assurer que votre source de données, vos classeurs et votre tableau de bord sont optimisés pour Tableau Agent.
- (Auteur) Créez un fichier .txt ou .md de préférences d’entreprise pour aider Tableau Agent à mieux comprendre les données, les pratiques et la terminologie de votre entreprise.Pour plus d’informations, consultez [Améliorer la qualité des réponses pour Q&R de tableau de bord](https://help.tableau.com/current/pro/desktop/fr-fr/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A).

## Qui peut le faire ?

Votre rôle sur le site affectera ce que vous pouvez faire avec Tableau Agent dans les tableaux de bord.

- **Creator** et **Administrateur de site - Creator** : affichez et utilisez Tableau Agent dans les tableaux de bord en mode de création et de visualisation.Configurez les paramètres en mode de création.
- **Explorer (peut publier)** et **Administrateur de site - Explorer** : affichez et utilisez Tableau Agent dans les tableaux de bord en mode de création et de visualisation.Configurez les paramètres en mode de création.
- **Explorer** : affichez et utilisez Tableau Agent dans les tableaux de bord en mode de visualisation.
- **Viewer** : affichez et utilisez Tableau Agent dans les tableaux de bord en mode de visualisation.Les autorisations Accès à l’A et Requête sur les données complètes sont requises.

## Autres articles de cette section