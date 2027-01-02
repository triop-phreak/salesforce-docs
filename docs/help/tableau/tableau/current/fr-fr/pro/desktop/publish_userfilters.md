---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eeba1d7072bb3c5090eaaa75f0a0d5da69e4f7cba540a0d5a17de0172cc52c52
title: Restreindre l’accès aux données avec les filtres utilisateur et la sécurité au niveau de la ligne
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/publish_userfilters.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/publish_userfilters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7bf3e819f8a9efa17e81cfe312e0635cb32d728288be30a84b4589530c60c2ae
description: Restrict data access at the row level using user filters and row-level security.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Restreindre l’accès au niveau des lignes de données

Lorsque vous partagez des classeurs avec d’autres utilisateurs en les publiant sur Tableau Server ou Tableau Cloud, par défaut, tous les utilisateurs qui ont accès aux classeurs peuvent voir toutes les données affichées dans les vues. Vous pouvez remplacer ce comportement en appliquant un type de filtre qui vous permet de spécifier les « lignes » de données qu’une personne connectée au serveur peut voir dans la vue.

Cette approche de la sécurisation des données au niveau des lignes s’applique aux sources de données avec des connexions en direct et aux sources de données d’extrait dont les tables sont stockées en tant que tables multiples. Pour plus d’informations sur le stockage des données d’extraits à l’aide de tables multiples, consultez [Extraire vos données](https://help.tableau.com/current/pro/desktop/fr-fr/extracting_data.htm#storage).

**Remarque :** pour plus d’informations sur les alternatives que vous pouvez utiliser pour implémenter la sécurité au niveau des lignes dans Tableau, consultez [Présentation des options de sécurité au niveau des lignes dans Tableau](https://help.tableau.com/v2021.4/server/fr-fr/rls_options_overview.htm) dans l’aide de Tableau Server.  
  
Pour plus d’informations connexes, consultez le livre blanc [Meilleures pratiques pour la sécurité au niveau des lignes avec les tables de droits](https://www.tableau.com/fr-fr/learn/whitepapers/row-level-security-entitlements-tables).

## Fonctionnement du filtrage basé sur un utilisateur

Supposons que vous avez créé un rapport commercial trimestriel pour un ensemble de produits sur plusieurs années, dans différentes régions géographiques.

Lorsque vous publiez ce rapport, vous souhaitez autoriser chaque responsable régional à voir uniquement les données pertinentes pour sa région. Plutôt que de créer une vue distincte pour chaque responsable, vous pouvez définir un _filtre utilisateur_ qui limite l’accès aux données en fonction des caractéristiques de l’utilisateur, par exemple son rôle.

Ce type de restriction de l’accès aux données est appelé _Sécurité au niveau de la ligne_ (RLS). Tableau propose les approches suivantes de la sécurité au niveau de la ligne :

- [Créer un filtre utilisateur et associer les utilisateurs à des valeurs manuellement](https://help.tableau.com/current/pro/desktop/fr-fr/publish_userfilters_create.htm#create-user-filter).
    
    Cette méthode est pratique mais nécessite beaucoup de maintenance, et la sécurité peut être hypothétique. Elle doit être effectuée au niveau de chaque classeur, et vous devez mettre à jour le filtre et republier la source de données lorsque votre base d’utilisateurs change.
- [Créer un filtre dynamique en utilisant un champ de sécurité dans les données](https://help.tableau.com/current/pro/desktop/fr-fr/publish_userfilters_create.htm#dynamic).
    
    Cette méthode vous permet de créer un champ calculé qui automatise le processus d’association des utilisateurs à des valeurs de données. Cette méthode exige que les données sous-jacentes incluent les informations de sécurité que vous souhaitez utiliser pour le filtrage.
    
    La manière la plus courante consiste à utiliser une table de référence (« look-up », « entitlements » ou « security ») contenant ces informations. Par exemple, si vous souhaitez filtrer une vue de manière à ce que seuls les responsables puissent la voir, les données sous-jacentes doivent inclure les noms d’utilisateur et spécifier le rôle de chaque utilisateur.
    
    Le filtrage étant défini au niveau des données et automatisé par le champ calculé, cette méthode est plus sûre que d’associer les utilisateurs à des valeurs de données manuellement.

### Ajout de filtres utilisateur à des sources de données

Les deux méthodes de la précédente section décrivent comment ajouter des filtres aux données intégrées dans les classeurs. Si plusieurs classeurs se connectent aux mêmes données, au lieu d’accumuler les filtres sur chaque classeur, vous pouvez filtrer la source de données, puis connecter les classeurs à la source de données après l’avoir publiée.

Les classeurs qui se connectent à votre source de données filtrée exposent uniquement les données que l’utilisateur connecté au serveur est autorisé à voir. En outre, tous les classeurs connectés affichent les actualisations de données à mesure qu’elles ont lieu.

### Extraits vs. connexions en direct avec les filtres utilisateur

En général, lorsque vous utilisez l’une des méthodes décrites ci-dessus, RLS avec les extraits est plus rapide à créer et offre de meilleures performances que RLS avec les sources de données utilisant des connexions en direct.

Exigences pour RLS avec des sources de données d’extrait

Comme mentionné précédemment, la première exigence d’utilisation de RLS avec des extraits est que les données de l’extrait soient stockées à l’aide de plusieurs tables physiques. Vous pouvez configurer votre extrait de manière à ce que les données soient stockées à l’aide de plusieurs tables physiques en suivant les instructions de la section [Extraire vos données](https://help.tableau.com/current/pro/desktop/fr-fr/extracting_data.htm#storage).

Outre les exigences ci-dessus, vous devez prendre en considération plusieurs points supplémentaires si vous comptez utiliser RLS avec votre extrait. Comme les données d’extrait stockées à l’aide de plusieurs tables ne prennent pas en charge les filtres d’extrait et certaines autres fonctionnalités qui aident à réduire la quantité de données dans l’extrait, il est recommandé d’envisager l’une des suggestions suivantes :

- Connectez-vous aux données à l’aide de SQL personnalisé
- Connectez-vous à une vue de base de données qui affiche déjà le niveau de filtrage approprié

Pour plus d’informations sur ces suggestions, consultez [Extraire vos données](https://help.tableau.com/current/pro/desktop/fr-fr/extracting_data.htm#normalized_altfilter).

**Pratiques recommandées pour RLS avec les sources de données d’extrait**

Pour une exécution efficace de RLS avec des extraits, Tableau recommande de conserver le nombre de deux tables (ou vues de base de données ou requêtes SQL personnalisées) dans vos extraits. En d’autres termes, Tableau recommande que les tables dans votre extrait comportent les types de tables suivants :

- Une table de données : il s’agit de la table « object » (objet) qui contient toutes les données que vous souhaitez afficher.
- Une table de référence—il s’agit de la table « look-up » (recherche) ou « entitlements » (autorisations) qui contient les informations utilisateur et les groupes de sécurité auxquels les utilisateurs appartiennent.

En réduisant à deux le nombre de tables dans votre extrait, vous vous assurez que la seule jointure que Tableau doit effectuer se trouve entre ces deux tables et vous évitez toute duplication des données ou « explosion de jointure ».

## Voir également

- [Sécurité des données](https://help.tableau.com/current/server/fr-fr/security_data.htm) dans l’aide de Tableau Server
- [Présentation des options de sécurité au niveau des lignes dans Tableau](https://help.tableau.com/current/server/fr-fr/rls_options_overview.htm) dans l’aide de Tableau Server

## Autres articles de cette section