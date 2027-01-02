---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a98932f65eb31bdbc11573ee0546f0db919cbf22254ca4306d672c074e513202
title: "Étape 3 : Activer l’IA générative"
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/tableau-next/tableau_next_setup_guide_enable_gen_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/fr-fr/tableau_next_setup_guide_enable_gen_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e22371fc65713e63f7f45e55da0bd63ae1891f57bb988767c178eca66bf2fe0
description: "Step 3 of Tableau Next setup: enable generative AI and Einstein Trust Layer."
products:
  - Tableau Next
---
[Passer au contenu principal](#main-content)

# Étape 3 : Activer l’IA générative

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

**Qui effectue cette étape ?** Administrateur Salesforce

**À propos de cette étape :** bien que cela ne soit pas obligatoire, de nombreuses fonctionnalités intégrées de Tableau Next utilisent l’IA. Cette étape doit être effectuée si vous envisagez d’utiliser l’Agent analytique, Data Pro, Concierge, la modélisation assistée par l’IA, ou si vous prévoyez de capturer des commentaires et des données d’audit.

**Remarque :** cette étape est facultative mais vivement recommandée pour toutes les fonctionnalités de Tableau Next.

## Configurer l’IA générative Einstein

**Pourquoi :** activez Einstein pour utiliser les fonctionnalités de l’IA générative dans Salesforce.

Comment procéder

1. Depuis Configuration, dans la zone Recherche rapide, saisissez Configuration d’Einstein et sélectionnez Configuration d’Einstein.
2. Cochez Activer Einstein.

**Remarque :** si vous ne trouvez pas la configuration d’Einstein, assurez-vous que votre entreprise remplit les conditions préalables pour les fonctionnalités d’IA générative que vous envisagez d’utiliser. Pour obtenir davantage d’aide, adressez-vous à votre responsable de compte Salesforce.

En savoir plus : [IA générative Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5)

## Configurer la couche de confiance Einstein

**Pourquoi** : la couche de confiance Einstein assure la confidentialité et la sécurité des fonctionnalités d’IA.

Comment procéder

1. Dans Configuration, dans la zone Recherche rapide, tapez `Einstein`, puis sélectionnez Couche de confiance Einstein. La page de configuration de la couche de confiance comprend deux onglets, l’un pour le masquage des données LLM et l’autre pour la sécurité du contenu.
2. Le masquage des données est activé par défaut. Dans l’onglet Masquage des données, activez le masquage des données s’il est désactivé pour permettre à la couche de confiance Einstein de détecter et de masquer les données sensibles. Pour comprendre les différentes options disponibles pour le masquage des données, consultez le contenu en haut de la page. Les entités ou catégories individuelles peuvent être activées ou désactivées. Il peut s’écouler quelques minutes avant que les modifications prennent effet. Le masquage des données est désactivé pour les agents.

## Activer la collecte et le stockage des données de l’IA générative Einstein

**Pourquoi :** nécessaire pour sauvegarder les données de commentaires et d’audit.

Comment procéder

1. Depuis Configuration, dans la zone Recherche rapide, tapez `Einstein Audit`, puis sélectionnez Configuration de l’audit, de l’analytique et de la surveillance Einstein.
2. Dans la page Configuration de l’audit, de l’analytique et de surveillance Einstein, activez Audit et commentaires.
3. Sélectionnez un [espace de données](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&type=5) cible dans lequel stocker les données d’audit et de commentaires.
4. Si vous utilisez la connexion complémentaire Data Cloud One pour connecter vos organisations à Data Cloud, vous ne verrez que les espaces de données partagés avec votre organisation complémentaire.
5. Vérifiez que [les rapports et tableaux de bord prédéfinis sont installés et disponibles](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm&type=5). L’installation peut demander quelques minutes.
6. Si vous souhaitez protéger l’accès aux données collectées sensibles, consultez [Implémentation d’autorisations de gouvernance des données pour des objets Audit et Commentaires](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_data_governance.htm&type=5).

Vous pouvez désactiver la collecte et le stockage des données à tout moment. Lorsque vous désactivez la collecte et le stockage des données, le flux de données qui collecte les données s’interrompt.

Pour plus d’informations sur l’IA générative Einstein, consultez [Activation de la collecte et du stockage de données IA générative Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5).

## Activer Agentforce

**Pourquoi** : pour commencer à créer, personnaliser, tester et lancer des agents d’IA.

Comment procéder

1. Dans Configuration, dans la zone Recherche rapide, tapez Agent, puis sélectionnez Agents Agentforce. Si vous ne voyez pas d’agents dans la configuration, vérifiez que l’IA générative Einstein est activée pour votre organisation.

1. Pour activer Agentforce, cochez l'option Agentforce.

## Mission accomplie !

Félicitations ! Vous avez préparé le terrain pour la configuration des fonctionnalités d’IA dans Tableau Next.

_Passez à l’_[Étape 4 : Activer les fonctionnalités IA de Tableau Next](https://help.tableau.com/current/tableau-next/fr-fr/tableau_next_setup_guide_enable_tua_ai.htm)

## Ressources

- [Activation de l’IA générative Einstein pour Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_ai.htm&type=5)
- [Configuration de l’IA générative Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5)
- [Configuration de la couche de confiance Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_setup.htm&type=5)
- [Configurer l’audit et les commentaires sur l’IA générative Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5)
- [Activation d’Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5)