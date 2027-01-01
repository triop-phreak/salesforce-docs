---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 4a8f3fee183064470b5a2b770850df203c8c14240ae34a5033be449700b8f081
title: Bases de l'architecture
collection: architect
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/architect/next/fr-fr/fundamentals/guides/architecture-basics.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/architecture-basics.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 476db7c932a3fc20427e8f4ff458af945f858d0344ed58da66a6d054855aa9ab
products:
  - Fondamentaux
  - Architect Site Content Repo
updated_at: 2022-08-01T00:00:00Z
---
# Introduction

La Salesforce Customer 360 Platform fournit une puissante [architecture multitenante pilotée par les métadonnées](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/platform-multitenant-architecture) à chaque instance Salesforce (également appelée « org »). Ce document de base sur l'architecture présente une vue d'ensemble des domaines dans lesquels l'architecture sous-jacente de Salesforce Platform crée une considération clé pour les architectures de solutions élaborées sur la plate-forme.

Il existe trois domaines essentiels à comprendre lors de la conception d'architectures sur Salesforce Platform :

- [Transactions](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/architecture-basics#transactions)
- [Métadonnées par rapport aux données](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/architecture-basics#m%C3%A9tadonn%C3%A9es-par-rapport-aux-donn%C3%A9es)
- [API de plateforme](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/architecture-basics#api-de-plate-forme)

## Transactions

Sur Salesforce Platform, une transaction peut être instanciée par une exécution de code et/ou une opération de base de données. Une compétence fondamentale pour l'architecture dans Salesforce est de comprendre comment la plate-forme définit et contrôle les transactions pour les locataires. Afin de préserver les ressources de tous les locataires, Salesforce impose à chaque locataire des limites calculées par transaction et par organisation.

Au niveau transactionnel, Salesforce définit des [limites de gouvernance et](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm) d'exécution afin d'éviter que des instances individuelles d'exécution de code et de transactions de base de données monopolisent les ressources de calcul partagées. Au niveau de l'organisation, Salesforce définit des limites basées sur l'[édition et le type](https://help.salesforce.com/s/articleView?id=sf.overview_limits_general.htm&type=5) de fonctionnalité. Les limites à l'échelle de l'organisation comprennent également un calcul progressif de l'utilisation d'API dans toutes les transactions de l'organisation, qui sont soumises à des [limites en API](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm).

Examinons de plus près deux parties importantes des transactions sur Salesforce Platform : contexte d'exécution et manipulation de la base de données.

### Contexte d'exécution

Salesforce calcule les limites transactionnelles en fonction d'un concept de [contexte d'exécution](https://trailhead.salesforce.com/content/learn/modules/apex_basics_dotnet/execution_context). Il est important de comprendre que pour les applications Salesforce, cela n'est pas exclusif aux exécutions de code personnalisé dans une seule organisation Salesforce. Le contexte d'exécution est basé sur le moteur d'exécution de la plate-forme et sur tout le code disponible pour un locataire particulier. Cela signifie que le code personnalisé défini dans l'organisation d'un locataire, le code des packages installés avec cette organisation, ainsi que le code contenu dans les services de plate-forme Salesforce peuvent tous instancier une transaction. La plateforme distingue les différents types de code Apex et calcule les limites du gouverneur en fonction de ces distinctions.

Voir le guide du développeur Apex pour en savoir plus sur les [limites de transaction Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm).

### Manipulation de la base de données

Lorsqu'une transaction implique une manipulation de la base de données, un [ordre d'exécution](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_order_of_execution.htm) intégré définit le comportement des différentes parties de la configuration et du code de votre organisation. Pour comprendre comment utiliser correctement l'ordre d'exécution dans vos applications Salesforce, il est essentiel de comprendre l'intégrité des données robuste que ce comportement fournit à vos applications Salesforce.

<a href="https://architect.salesforce.com/ns-assets/legacy/salesforce-order-of-execution-diagram.png" target="_blank">
    <image style="width:100%;border:1px solid #e5e5e5;margin-top:1rem;margin-bottom:1rem" src="https://architect.salesforce.com/ns-assets/legacy/salesforce-order-of-execution-diagram.png" alt="Salesforce Order of Execution Diagram">
</a>

La plate-forme expose des variables de contexte pour l'état des opérations de base de données sous la forme de [variables de contexte](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_context_variables.htm) de déclenchement. Il est important de comprendre que ces variables de contexte de déclencheur décrivent les états d'exécution de toutes les transactions de base de données dans l'organisation Salesforce, que des déclencheurs Apex personnalisés aient été définis ou non dans cette organisation. Ils sont disponibles pour les outils déclaratifs tels que Salesforce Flow.

Dans Salesforce, les données ne sont pas validées (et les transactions de données ne sont pas finalisées) tant que les comportements de déclenchement final _après_ décrits dans l'ordre d'exécution n'ont pas réussi. Cela signifie que toute erreur fatale ou comportement disqualifiant pendant une transaction de données qui se produit dans des contextes _antérieurs_ ou _postérieurs_ entraîne l'annulation par la plate-forme de toutes les opérations de données dans la transaction. Les modifications demandées aux données d'enregistrement ne sont pas engagées dans la base de données et aucune logique post-engagement n'est exécutée. (Apex expose les [méthodes de base](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_transaction_control.htm) de données pour permettre un contrôle plus précis des points d'enregistrement et du comportement d'annulation.)

Un anti-pattern clé à éviter dans votre architecture Salesforce est de tenter de contourner ou de remplacer le comportement d'ordre d'exécution intégré de la plate-forme.

Pour un examen approfondi de la logique qui sous-tend ces comportements d'intégrité des données intégrés, consultez [Inside and Out: Transactions](https://engineering.salesforce.com/inside-and-out-transactions-b9535faa5924) sur le blog Salesforce Engineering.

## Métadonnées par rapport aux données

Lors du choix de la personnalisation et de l'extension dans une organisation Salesforce, il est important de comprendre ce qui sera considéré comme des données et ce qui sera considéré comme des métadonnées du point de vue de Salesforce Platform. Pour une exploration approfondie de l'architecture sous-jacente derrière cette distinction données/métadonnées, consultez le document [Platform Multitenant Architecture](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/platform-multitenant-architecture#la-couche-de-donn%C3%A9es-de-la-plate-forme) basics doc.

Cette distinction affectera de nombreux aspects du cycle de développement de votre application, notamment : si un artefact sera copié ou non dans des [environnements de développement](https://help.salesforce.com/s/articleView?id=sf.create_test_instance.htm&type=5) sandbox, comment il peut être migré vers d'autres environnements, s'il peut faire partie d'un [package](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/sharing_apps.htm) ou non.

Le tableau ci-dessous présente une comparaison rapide des performances des données par rapport aux métadonnées en ce qui concerne les principales parties du cycle de vie de l'application :

<table>
    <tbody>
        <tr>
            <th scope="colgroup" colspan="1">Comportement</th>
            <th scope="colgroup" colspan="1">Données</th>
            <th scope="colgroup" colspan="1">Métadonnées</th>
        </tr>
        <tr>
            <td>Copié depuis la production vers des environnements sandbox</td>
            <td>Non*</td>
            <td>Oui</td>
        </tr>
        <tr>
            <td>Migration par API de métadonnées</td>
            <td>Non</td>
            <td>Oui**</td>
        </tr>
        <tr>
            <td>Migrer par chargement de données</td>
            <td>Oui</td>
            <td>Non</td>
        </tr>
        <tr>
            <td>Peut être inclus dans des packages</td>
            <td>Non</td>
            <td>Oui**</td>
        </tr>
        <tr>
            <td>Est imputé sur les limites de stockage de données.</td>
            <td>Oui</td>
            <td>Non</td>
        </tr>
        <tr>
         <td colspan="3">* Les sandbox Full copy et Partial copy permettent la réplication des données depuis la production.<br/>**Certains types de métadonnées ne peuvent pas être utilisés avec l'API de métadonnées et/ou des packages. Vous trouverez des exceptions dans le <a href=https://developer.salesforce.com/docs/metadata-coverage>Metadata Coverage Report</a>.</td>
        </tr>
    </tbody>
</table>

Cette distinction est parfois assez évidente. Par exemple, les enregistrements individuels d'une organisation Salesforce sont des données. Les divers [sObjects](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_SObjects.htm) d'une organisation sont des métadonnées.

Les distinctions peuvent être plus complexes en ce qui concerne les fonctionnalités de configuration de l'organisation. Un exemple clé est [Paramètres personnalisés](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_customsettings.htm) par rapport aux [Types de métadonnées personnalisées](https://help.salesforce.com/s/articleView?id=sf.custommetadatatypes_about.htm&type=5). Ces deux fonctionnalités permettent de configurer des informations dans une organisation pour qu'elles soient facilement disponibles à l'exécution, et qu'elles puissent être manipulées et gérées de manière similaire aux enregistrements de base de données. Les deux fonctionnalités sont conçues pour permettre des modèles de conception peu couplés et très flexibles dans le code et l'automatisation. Cependant, les paramètres personnalisés sont stockés en tant que données dans une organisation et les types de métadonnées personnalisées sont stockés en tant que métadonnées.

Vous pouvez déterminer si des métadonnées sont affichées dans le [Rapport de couverture](https://developer.salesforce.com/docs/metadata-coverage) des métadonnées. Ce rapport présente également les principaux comportements de développement et de déploiement d'un type particulier de métadonnées.

## API de plate-forme

Il existe de nombreuses [Salesforce Platform APIs](https://help.salesforce.com/s/articleView?id=sf.integrate_what_is_api.htm&type=5). Les API Salesforce Platform prennent en charge différents formats et protocoles de données, divers types d'opération et calendriers. Certaines API permettent d'interagir avec les données d'une organisation Salesforce, tandis que d'autres prennent en charge les interactions avec les métadonnées d'une organisation donnée. Certaines API sont spécialement conçues pour gérer les [volumes de transactions](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/asynch_api_intro.htm) importants, d'autres non. Salesforce met à jour le numéro de version de _toutes_ les API Salesforce Platform à chaque version.

Un élément clé d'une architecture d'application saine est de s'assurer que les développeurs d'applications [utilisent l'API](https://help.salesforce.com/s/articleView?id=sf.integrate_what_is_api.htm&type=5) (et la version d'API) appropriée pour un cas d'utilisation donné. Vous devez tenir compte des [limites en API](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm) intégrées pour vos organisations Salesforce, dont beaucoup sont déterminées par l'activation de l'édition et de la fonctionnalité. Les API Salesforce Platform prennent en charge l'utilisation [rétrocompatible](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_support_policy.htm), ce qui signifie que les implémentations avec une version particulière doivent fonctionner avec stabilité et cohérence, même lorsque de nouvelles versions d'API sont publiées. Si vous souhaitez incorporer une fonctionnalité nouvelle ou modifiée à partir d'une nouvelle version d'API, il peut être nécessaire de refactoriser votre application avant de mettre à niveau les références à la nouvelle version d'API.

Les nombreuses API Salesforce Platform différentes, ainsi que la vitesse des versions d'API Salesforce, ajoutent une complexité importante au cycle de vie de toutes les applications qui utilisent des API Salesforce. Vous devrez planifier des évaluations régulières des références d'API Salesforce Platform dans vos applications et prioriser les cycles de maintenance d'API planifiés afin de garantir l'exécution prévisible et correcte des applications.
