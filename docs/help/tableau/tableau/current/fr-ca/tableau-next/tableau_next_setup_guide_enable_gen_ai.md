---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82c01494b4f04ef59c964cf7ccdbfa4331df9bef0ddeafecb5b53b43d5fd7be6
title: "Étape 3 : Activer l’IA générative"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/tableau-next/tableau_next_setup_guide_enable_gen_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_setup_guide_enable_gen_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83df2a5a0093dcd9fc52a86d0c265b7c13152b8bc7202c4965a73763f324c225
description: "Step 3 of Tableau Next setup: enable generative AI and Einstein Trust Layer."
products:
  - Tableau Next
---
[Passer au contenu principal](#main-content)

# Étape 3 : Activer l’IA générative

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

**Qui effectue cette étape?** Administrateur Salesforce

**À propos de cette étape :** Même si ce n’est pas obligatoire, plusieurs fonctionnalités intégrées de Tableau Next utilisent l’IA. Vous devez effectuer cette étape si vous envisagez d’utiliser l’Agent analytique, Data Pro, Concierge, la modélisation assistée par l’IA, ou si vous prévoyez de capturer des commentaires et des données d’audit.

**Remarque :** Cette étape est facultative, mais vivement recommandée pour profiter pleinement des fonctionnalités de Tableau Next.

## Configuration de l’IA générative Einstein

**Pourquoi?** Activez Einstein pour utiliser les fonctionnalités de l’IA générative dans Salesforce.

Comment s’y prendre

1. Dans « Configuration », dans la zone Recherche rapide, entrez Configuration d’Einstein et sélectionnez Configuration d’Einstein.
2. Sélectionnez Activer Einstein.

**Remarque :** Si « Configuration d’Einstein » n’apparaît pas, vérifiez que votre organisation remplit les conditions préalables requises pour les fonctionnalités d’IA générative que vous comptez utiliser. Pour obtenir plus d’aide, contactez votre responsable de compte Salesforce.

En savoir plus : [IA générative Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_enable.htm)

## Configuration de la couche de confiance Einstein

**Pourquoi?** La couche de confiance Einstein assure la confidentialité et la sécurité des fonctionnalités d’IA.

Comment s’y prendre

1. Dans « Configuration », dans la zone Recherche rapide, entrez `Einstein`, puis sélectionnez Couche de confiance Einstein. La page de configuration de la couche de confiance comprend deux onglets, l’un pour le masquage de données du GML et l’autre pour la sécurité du contenu.
2. Le masquage de données est activé par défaut. Dans l’onglet Masquage de données, activez le masquage des données s’il est désactivé pour permettre à la couche de confiance Einstein de détecter et de masquer les données sensibles. Pour comprendre les différentes options disponibles pour le masquage de données, consultez le contenu en haut de la page. Les différentes entités ou catégories peuvent être activées ou désactivées. L’application des modifications apportées peut prendre quelques minutes. Le masquage de données est désactivé pour les agents.

## Activer la collecte et le stockage des données de l’IA générative Einstein

**Pourquoi?** Nécessaire pour sauvegarder les commentaires et les données d’audit.

Comment s’y prendre

1. Dans « Configuration », dans la zone Recherche rapide, entrez `Einstein Audit`, puis sélectionnez Configuration de l’audit, de l’analytique et de la surveillance d’Einstein.
2. Sur la page Configuration de l’audit, de l’analytique et de la surveillance d’Einstein, activez Audit et commentaires.
3. Sélectionnez un [espace de données](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm) cible dans lequel stocker les données d’audit et de commentaires.
4. Si vous connectez vos organisations à Data Cloud à l’aide d’une connexion complémentaire Data Cloud One, vous ne verrez que les espaces de données partagés avec votre organisation complémentaire.
5. Vérifiez que les [rapports et tableaux de bord prédéfinis sont installés et disponibles](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm). L’installation sera terminée au bout de quelques minutes.
6. Si vous souhaitez protéger l’accès aux données collectées qui sont sensibles, consultez [Implémenter des autorisations de gouvernance des données pour les objets d’audit et de commentaires](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_data_governance.htm&type=5).

Vous pouvez désactiver la collecte et le stockage des données à tout moment. La désactivation de la collecte et du stockage de données interrompt le flux de données qui collecte les données.

Pour plus d’informations sur l’IA générative Einstein, consultez [Activer la collecte et le stockage des données de l’IA générative Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm).

## Activer Agentforce

**Pourquoi?** Pour commencer la création, la personnalisation, le test et le lancement des agents d’IA.

Comment s’y prendre

1. Dans « Configuration », dans la zone Recherche rapide, entrez Agent, puis sélectionnez Agents Agentforce. Si Agents n’apparaît pas dans « Configuration », vérifiez que l’IA générative Einstein est activée pour votre organisation.

1. Pour activer Agentforce, activez-le.

## Vous avez terminé!

Félicitations! Vous avez jeté les bases de la configuration des fonctionnalités d’IA dans Tableau Next.

_Passez à_ [Étape 4 : Activer les fonctionnalités d’IA dans Tableau Next](https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_setup_guide_enable_tua_ai.htm)

## Ressources

- [Activer l’IA générative Einstein pour Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_ai.htm&type=5)
- [Configuration de l’IA générative Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5)
- [Configuration de la couche de confiance Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_setup.htm&type=5)
- [Configuration de l’audit et des commentaires de l’IA générative Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5)
- [Activer Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5)