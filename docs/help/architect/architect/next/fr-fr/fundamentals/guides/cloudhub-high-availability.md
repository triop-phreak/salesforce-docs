---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 886aa25857fc7b82b201db31ef626b1e100645a458e2b961c71904b874dc9a46
title: Haute disponibilité et reprise après sinistre de CloudHub 2.0
collection: architect
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/architect/next/fr-fr/fundamentals/guides/cloudhub-high-availability.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/cloudhub-high-availability.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 78eabd4f71de1bfed734720665f5ea83ade81ee05c8745cffb9ab89ae82bdd63
products:
  - Fondamentaux
  - Architect Site Content Repo
updated_at: 2026-03-01T00:00:00Z
---
# Vue d'ensemble

Ce document présente les options actuelles de déploiement d'applications vers CloudHub 2.0 pour répondre aux exigences de haute disponibilité et de reprise après sinistre. Il utilise la région des États-Unis comme exemple et peut être appliqué à d'autres régions.

CloudHub 2.0 est une plate-forme d'intégration native entièrement gérée dans le cloud qui élimine les surcoûts d'infrastructure en automatisant le déploiement, la mise à l'échelle et la gestion des API et des intégrations MuleSoft dans le cloud. C'est la plate-forme de déploiement cloud moderne de MuleSoft, exécutée sur l'infrastructure Amazon AWS.

## Exigences de reprise après sinistre

Dans la plupart des cas, les paramètres par défaut Haute disponibilité (HA) et Reprise après sinistre (DR) fournis par CloudHub 2.0 sont suffisants. CloudHub 2.0 fournit la haute disponibilité (HA) et la reprise après sinistre (DR) au niveau régional (pour plus de détails, consultez [Scénarios de panne CloudHub 2.0](#scénarios-de-panne-de-cloudhub-20)). [La section Considérations clés](#considérations-clés-relatives-à-cloudhub-20) relatives à CloudHub 2.0 fournit plus de détails sur les HA et DR pris en charge par CloudHub-2.0.

Les conditions qui imposent une conception au-delà de la disponibilité par défaut de CloudHub 2.0 comprennent :

- Une application ne doit garantir aucune perte de données dans un scénario catastrophe (par exemple, une région d'Amazonie en déclin).
- Une application dépend de la boutique d'objets et doit assurer la continuité si la zone de déploiement est en panne.

## Hypothèses

- Les systèmes back-end sont configurés pour une disponibilité équivalente. CloudHub 2.0 peut parfois fournir de la fiabilité via des files d'attente ou des mécanismes similaires, mais que l'intégration soit en temps réel ou asynchrone, les systèmes back-end doivent prendre en charge un niveau comparable de HA et DR.
- Lorsqu'une panne au niveau de la région AWS affecte des systèmes back-end, leur reprise est supposée être exécutée parallèlement à la reprise CloudHub 2.0.
- La configuration de l'espace privé est terminée dans plusieurs régions.

## Hors champ

Les options de conception de ce guide se concentrent sur les solutions de disponibilité des applications dans CloudHub 2.0 lorsqu'une zone ou une région AWS Availability complète n'est plus disponible.

Le présent guide n'aborde **pas** les scénarios de rétablissement ci-dessous, bien qu'il en fasse état, le cas échéant :

- Récupération de systèmes back-end, d'applications, de bases de données, de composants réseau et de centres de données gérés et provisionnés hors d'Anypoint CloudHub, sur site ou dans le cloud.
- Récupération des liens VPN entre CloudHub 2.0 et le centre de données privé du client (par exemple, tunnels IPsec et passerelles VPN). Certaines options de reprise après sinistre proposées dans ce guide peuvent répondre partiellement à ces scénarios.
- Les modifications apportées à MuleSoft entraînent la sortie des adresses IP pendant la reprise après sinistre lorsque la liste d'autorisations IP est utilisée pour des intégrations. Certaines options de reprise après sinistre proposées dans ce guide peuvent répondre partiellement à ces scénarios.
- Systèmes de messagerie externes utilisés dans les solutions clients, qu'ils soient fournis par MuleSoft (tel que Anypoint MQ) ou d'autres fournisseurs (tels que AWS MSK ou Heroku Kafka).

## Considérations clés relatives à CloudHub 2.0

Lors de l'évaluation des [exigences de reprise](#exigences-de-reprise-après-sinistre) après sinistre de CloudHub 2.0, tenez compte des considérations ci-dessous.

**Dépendance de CloudHub 2.0 par rapport à la disponibilité régionale AWS**

- CloudHub 2.0 fonctionne sur AWS. Sa disponibilité est liée aux régions AWS.
- Les déploiements et la disponibilité des applications sont organisés par région. Ces régions correspondent aux régions AWS.

Si une région AWS entière échoue, les applications de cette région ne sont pas disponibles et ne sont pas automatiquement répliquées ailleurs.

**Haute disponibilité des applications (HA) et gestion des répliques**

- CloudHub 2.0 redéploie automatiquement les applications dans la même région en cas de défaillance matérielle, mais une application avec une seule réplique peut rencontrer des temps d'arrêt.
- Les applications qui contiennent plusieurs répliques sont déployées par défaut dans des zones de disponibilité séparées, ce qui fournit une AP entre les zones.
- Si la zone de disponibilité d'une application à réplique unique échoue, l'application est automatiquement affichée dans une autre zone de disponibilité dans la même région.

**Impact spécifique à la région Est des États-Unis**

- En cas de panne dans la région Est des États-Unis :
  - L'interface utilisateur de gestion CloudHub 2.0 et les services REST de déploiement ne sont pas disponibles, et les nouvelles applications ne peuvent pas être déployées.
  - Dans la plupart des cas, les applications dans d'autres régions ne sont pas affectées. Ces applications continuent de fonctionner normalement; cependant, les capacités de surveillance et de gestion via le plan de contrôle ne seront pas disponibles pendant la panne.
  - Les modules Core CloudHub 2.0 (tels que les paramètres d'application) sont conservés dans l'est des États-Unis. Par conséquent, les paramètres ne peuvent pas être modifiés pendant la panne.

**Surveillance et alertes**

- Configurez des alertes en cas de défaillance de la zone de disponibilité ou de la région via [status.mulesoft.com](http://status.mulesoft.com).
- Utilisez un mécanisme de contrôle d'intégrité et d'alerte séparé hors de CloudHub 2.0 afin de notifier les équipes en cas d'échec des répliques ou d'arrêt de la réponse des applications.

**Persistance des données (Object Store V2)**

- La boutique d'objets V2 est liée à la région où l'application a été déployée pour la _première fois_.
- Si vous déplacez l'application vers une autre région, Object Store V2 reste dans la région d'origine pour éviter la perte de données.
- Si la région dans laquelle le magasin d'objets V2 est déployé échoue, le magasin d'objets n'est pas disponible.

**Contrôleurs d'entrée et espaces privés**

- Les contrôleurs d'entrée de CloudHub 2.0 sont hautement disponibles au niveau régional.
- Dans un espace partagé, si une région échoue, un contrôleur d'entrée dans une autre région reste disponible, mais peut servir uniquement les applications déployées dans cette région.
- Dans un espace privé, en cas de défaillance d'une région, les contrôleurs d'entrée d'autres régions ne sont pas disponibles, sauf s'ils y ont été configurés à l'avance.
- La configuration de l'espace privé est régionale. Si une région échoue, l'espace privé n'est pas disponible, sauf si une autre région a été configurée.

## Scénarios de panne de CloudHub 2.0

CloudHub 2.0 offre une résilience à plusieurs niveaux : réplique, zone de disponibilité et région. Cette section décrit les responsabilités de Salesforce et les options client pour chaque scénario de panne.

### Pannes de réplique / de zone de disponibilité / de région

#### Responsabilité de Salesforce

| Statut du composant           | Responsabilité de Salesforce                                                                                                                                                                                                                                                                                                                                                        |
| -------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Réplique en panne**           | **Action**: CloudHub 2.0 redémarre automatiquement la réplique dans une autre zone de disponibilité en cas de problème avec la zone de disponibilité actuelle. Cependant, l'application sera hors ligne jusqu'au démarrage complet de la nouvelle réplique. **Condition**: Configuration par défaut. **Durée**: Environ 2-15 minutes selon la complexité de l'application et la taille de la réplique. |
| **Zone de disponibilité en panne** | **Action**: Comme pour la panne de la réplique. **Condition**: Configuration par défaut. **Durée**: Comme pour la panne de la réplique. **Notification**: Comme pour la panne de la réplique.                                                                                                                                                                                                                |
| **Région en panne**            | **Action**: Aucune récupération automatique. Une conception de basculement doit être en place.                                                                                                                                                                                                                                                                                                           |

#### Responsabilité du client

| Statut du composant           | Responsabilité du client                                                                                                                                                                                                                                                                                                                                      |
| -------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Réplique en panne**           | **Notification**: Effectuez des contrôles d'intégrité périodiques en utilisant un mécanisme de battements cardiaques intégré aux API. **Mitigation**: Déployez l'application dans plusieurs répliques dans la même région. **Test / Simulation :** Levez un ticket avec le support MuleSoft et ils prendront en charge un test de basculement pour vérifier si une nouvelle réplique tourne dans une autre zone AZ en 1 à 15 minutes. |
| **Zone de disponibilité en panne** | **Notification**: Comme pour la panne de la réplique. **Mitigation**: Déployez l'application dans plusieurs répliques dans la même région ou dans différentes régions. **Test / Simulation :** Le scénario de défaillance d'une zone de disponibilité est difficile à simuler. Il nécessite l'implication de MuleSoft Engineering pour prendre en charge les scénarios de test possibles.                                                |
| **Région en panne**            | **Notification**: Comme pour la panne de la réplique. Consultez également les mises à jour de statut sur [https://status.aws.amazon.com](https://status.aws.amazon.com). **Atténuation**: Comme pour la panne de la zone de disponibilité. Plan d'urgence de reprise après sinistre : 2 espaces privés avec la même configuration dans différentes régions. **Test / Simulation :** Comme pour la panne de la zone de disponibilité.                                     |

### Pannes de la passerelle VPN et des contrôleurs d'entrée

#### Responsabilité de Salesforce

| Statut du composant                            | Responsabilité de Salesforce                                                                                                                                                                                                                                                                                                                                                               |
| :------------------------------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Panne de la passerelle VPN**                        | **Statut de réplique**: En cours d’exécution, mais pas en mesure de se connecter à des ressources hébergées dans des locaux et accessibles via le tunnel VPN. **Action**: Aucune récupération automatique. Une conception de basculement doit être en place.                                                                                                                                                                                    |
| **Contrôleur Ingress (espace partagé) en panne**  | **Statut de réplique**: Le contrôleur Ingress est une configuration en cluster avec plusieurs instances, similaire aux répliques d'application. Si une réplique d'application échoue, une autre est automatiquement créée et démarrée. Si une instance de contrôleur d'entrée échoue, les applications restent disponibles via l'autre instance. Si le Contrôleur Ingress est en panne, la région est considérée comme en panne. |
| **Contrôleur Ingress (espace privé) en panne** | **Statut de réplique :** Identique à Contrôleur Ingress (espace partagé) en panne.                                                                                                                                                                                                                                                                                                                    |

#### Responsabilité du client

| Statut du composant                        | Responsabilité du client                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| :-------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Panne de la passerelle VPN                        | **Notification**: Effectuez des contrôles d'intégrité périodiques en utilisant un mécanisme de battements cardiaques intégré aux API. **Mitigation**: Les passerelles VPN CloudHub 2.0 prennent en charge la haute disponibilité via une architecture double tunnel avec basculement automatique entre les tunnels. Un client doit configurer ce schéma. **Test / Simulation :** Le scénario de panne de la passerelle VPN est difficile à simuler. Nécessite l'implication de MuleSoft Engineering pour prendre en charge les scénarios de test possibles. |
| Contrôleur d'entrée (espace partagé) vers le bas  | **Notification**: Identique à la panne de la passerelle VPN. **Mitigation**: Identique à la région en panne. Migrez des applications vers un espace en attente ou actif dans une autre région. **Test / Simulation :** Identique à la panne de la passerelle VPN.                                                                                                                                                                                                                                                    |
| Contrôleur d'entrée (espace privé) vers le bas | **Notification**: Identique à la panne de la passerelle VPN. **Mitigation**: Identique à la région en panne. Migrez des applications vers un espace privé en attente ou actif dans une autre région, en coordination avec la configuration AWS Route 53 (ou équivalente). **Test / Simulation :** Identique à la panne de la passerelle VPN.                                                                                                                                                                           |

### Magasins d'objets et files d'attente permanentes

**Vue d'ensemble du scénario de panne des services de plateforme – Magasin d'objets**

<table>
  <thead>
    <tr>
      <th colspan="1"></th>
      <th>Magasin d'objets en mémoire</th>
      <th>Magasin d'objets persistants v2</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Emplacement des données</strong></td>
      <td>Local uniquement à l'application.</td>
      <td>Dans la région où l'application MuleSoft a été déployée pour la première fois. </td>
    </tr>
    <tr>
      <td><strong>Partagé entre les répliques ?</strong></td>
      <td>Non</td>
      <td>Oui</td>
    </tr>
    <tr>
      <td><strong>Récupération du magasin d'objets dans les applications</strong></td>
      <td>Les données sont perdues. Toutes les données en mémoire sont perdues au redémarrage de l'application, lors d'un nouveau déploiement ou lors d'un échec de réplique.</td>
      <td>Les données ne sont pas perdues. sauf si l'application est supprimée.</td>
    </tr>
    <tr>
      <td><strong>Récupération du magasin d'objets dans la région</strong></td>
      <td>Les données sont perdues (identique à ci-dessus).</td>
      <td>Les données ne sont pas perdues (identique à ci-dessus).</td>
    </tr>
    <tr>
      <td><strong>Récupération régionale</strong></td>
      <td>Comme ci-dessus.</td>
      <td>Les données ne sont pas disponibles. Même avec une configuration DR actif-actif, Object Store est disponible uniquement dans la région de déploiement d'origine.</td>
    </tr>
    <tr>
      <td><strong>Mitigation</strong></td>
      <td>Externalisez les données pour la récupération régionale.</td>
      <td>Les données restent disponibles tant que la zone de déploiement d'origine est disponible. Pour une HA ou DR inter-régions, externalisez les données hors du magasin d'objets.</td>
    </tr>
  </tbody>
</table>

## Haute disponibilité par rapport à la reprise après sinistre

**Haute disponibilité** (HA) est la mesure de la capacité d'un système à rester accessible en cas de défaillance d'un composant système. Généralement, la haute disponibilité est implémentée en intégrant plusieurs niveaux de tolérance aux pannes et/ou des capacités d'équilibrage de charge dans un système. Il s'agit généralement d'une configuration Actif-Actif et n'entraîne qu'un impact limité ou nul pour les services métier.

La **reprise après sinistre** (DR) est le processus par lequel un système est restauré dans un état acceptable antérieur après un scénario de catastrophe, soit naturel (comme des inondations, des tornades, des tremblements de terre ou des incendies), soit d'origine humaine (comme des pannes de courant, des pannes de serveur ou des configurations incorrectes). DR est généralement une configuration Actif-Passif et entraîne un certain impact pour les services métier.

## Disponibilité régionale dans CloudHub 2.0

Si la Haute disponibilité régionale ou la Reprise après sinistre régionale est souhaitée pour réduire les impacts métiers en cas d'échec régional AWS, tenez compte des points suivants lors de la conception de votre solution dans MuleSoft CloudHub 2.0 :

- Les répliques CloudHub 2.0 et les capacités associées (espaces privés, contrôleurs d'entrée et destinations Anypoint MQ) sont spécifiques à la région.
- Si une région AWS entière échoue, toutes les répliques et tous les services associés dans cette région ne sont plus disponibles.
- Lorsqu'une région se rétablit, les configurations sont restaurées. Vous devez redémarrer les applications.
- Si la région Est des États-Unis échoue, les services Anypoint Platform (par exemple, Gestion de l'accès et Gestionnaire d'exécution) ne sont pas disponibles.
- MuleSoft fournit un accord de niveau de service de 99,95 % pour la disponibilité des services de plate-forme, y compris les répliques CloudHub 2.0 dans une configuration active-active dans une région. Pour plus d'informations, consultez le dernier accord de niveau de service d'offre Cloud MuleSoft.
- CloudHub 2.0 ne prend pas en charge la haute disponibilité ou la reprise après sinistre multirégion prêtes à l'emploi. La disponibilité est fournie uniquement dans une seule région.

## Consignes de conception communes

Ces consignes de conception s'appliquent quelle que soit la configuration choisie.

**Configuration d'espaces privés multirégions**

Toutes les options décrites dans les sections suivantes nécessitent que les applications soient déployées dans des régions séparées. Cela est possible uniquement si la configuration de l'espace privé est terminée à l'avance, avant une catastrophe. La configuration des espaces privés est régionale. Par conséquent, une stratégie DR nécessite au moins deux espaces privés (un par région) et un mécanisme pour basculer le trafic vers le point de terminaison VPN approprié.

**Configuration de l'espace privé hautement disponible dans une région**

CloudHub 2.0 n'offre pas le basculement automatique lorsqu'un espace privé dans une région échoue. Une solution de contournement est une configuration active-passive dans plusieurs environnements, qui nécessite&nbsp;:

- Configuration de plusieurs passerelles VPN dans l’espace privé.
- Établir des environnements séparés dans la région CloudHub 2.0, chacun avec son propre espace privé.
- Désignant l'un de ces environnements comme passif (où les applications ne sont pas initialement déployées, mais affichées si l'espace privé principal échoue).

Si une configuration à haute disponibilité sans passerelle VPN est un point de défaillance unique est une exigence difficile, le déploiement dans deux régions est la meilleure option. Dans ce scénario, un échec de la passerelle VPN peut être résolu en basculant la région affectée vers la région alternative où l’espace privé est déjà configuré.

**Zéro perte de messages**

Pour éviter toute perte de messages lorsqu'une région entière échoue, une application doit empêcher la perte de données et traiter les points suivants :

- Utilisez la messagerie externe pour garantir la fiabilité des messages.
- Assurez-vous que Object Store n'est pas utilisé pour des données transactionnelles en vol de nature transactionnelle. Si la région de déploiement dans laquelle l'application MuleSoft a été déployée pour la première fois est en panne, la boutique d'objets n'est pas disponible.
- Encapsulez tous les accès Magasin d'objets dans un flux ou une section séparé qui continue de fonctionner (pour le traitement des exceptions et le comportement) lorsque les opérations de lecture ou d'écriture de Magasin d'objets échouent.

**Note**. Dans la plupart des cas, les exigences DR n'ont pas besoin d'assurer une perte de message nulle en cas de catastrophe et doivent s'assurer que la perte de données est inférieure à la valeur de données d'une période donnée (par exemple, 1 heure).

**Garder l'intégration sans état**

En tant que principe général de conception, il est toujours important de garantir que les intégrations sont de nature apatride. Cela signifie qu'aucune information transactionnelle n'est partagée entre diverses invocations ou exécutions de clients (en cas de services planifiés). Si certaines données doivent être gérées par le middleware en raison d'une limitation système, elles doivent être conservées dans un magasin externe, par exemple une base de données ou une file d'attente de messagerie, pas dans l'infrastructure ou la mémoire MuleSoft. Il est important de noter qu'à mesure que nous évoluons, en particulier dans le cloud, l'état et les ressources utilisés par chaque réplique doivent être indépendants des autres répliques. Ce modèle garantit de meilleures performances, évolutivité et fiabilité.

## Considérations supplémentaires pour la reprise après sinistre dans un déploiement multi-régional :

**Réseautage et gestion du trafic**

- Les domaines de vanité sont requis pour la disponibilité régionale. Ils agissent comme un DNS global pour tous les contrôleurs d'entrée dans les régions.
- Un **équilibreur de charge global** achemine le trafic entre les espaces privés de la région principale et de la région DR. Les clients fournissent ce composant. Utilisez AWS Route 53 ou un CDN global avec des stratégies d'acheminement pour acheminer le trafic à travers les régions.
- Configurez des contrôleurs de pénétration dans les régions principales et DR avec un domaine de vanité personnalisé.
- Planifiez et gérez les règles de pare-feu et le tunnel VPN de sorte que les applications sur site soient accessibles à partir des espaces privés de la région principale et de la région DR.
- **La maintenance des certificats TLS** doit couvrir les espaces privés dans les régions principale et DR pour une récupération transparente.

**Déploiement et configuration d'applications**

- Les **noms d'application** doivent être uniques dans toutes les régions. Par exemple, un pipeline CI/CD peut ajouter le nom de la région (ou un code de région) aux noms d'application avant le déploiement afin de préserver l'unicité entre les régions principales et DR.
- Configurez le pipeline CI/CD pour déployer des applications dans les régions principale et DR afin que toutes les applications soient disponibles dans les deux régions.

**Infrastructure et capacité**  
Les performances sont optimales lorsque tous les aspects de l'infrastructure bénéficient d'une capacité identique dans la région principale et dans la région DR. Les performances se dégradent lorsque ces aspects de l'infrastructure ne sont pas identiques.

**Persistance et stockage des données**

- **Le stockage permanent** doit être synchronisé périodiquement entre les deux régions. Les clients sont responsables de la réplication du stockage. MuleSoft ne la fournit pas. Un magasin partagé unique entre les VPC dans les régions principale et DR est possible, mais le stockage partagé doit être hautement disponible ou il devient un point de défaillance unique pour les deux régions.
- **Object Store V2** est régional et disponible uniquement dans la région où l'application Mule a été initialement déployée. Si l'application est déplacée vers une autre région, Object Store V2 reste dans la région d'origine pour éviter la perte de données. Utilisez un autre stockage permanent pour des stratégies de RD multi-régions.

**Procédures de test et opérationnelles**

Adoptez une stratégie formelle de test DR et effectuez des exercices DR périodiques. Pour DR actif-actif, utilisez une stratégie de déploiement de canari pour valider les deux régions.

**Accords de niveau de performance et de service (SLA)**

Une dégradation des performances peut se produire, car la région DR peut être plus éloignée des utilisateurs finaux ou des systèmes back-end que la région principale. Définissez et communiquez un SLA DR aux parties prenantes.

**Comportement du mode de récupération (Note contextuelle)**

En mode actif-actif, le basculement depuis la région principale vers l'espace privé de la région DR est rapide : L'équilibreur de charge global détecte que le primaire est en panne et achemine le trafic vers la région saine (DR). En mode actif-passif, vous devez déployer l'application dans l'espace privé de la région DR en cas de sinistre.

## Options de disponibilité régionale

Il existe 3 options pour atteindre un niveau de disponibilité DR plus élevé :

[**Configuration active-active**](https://docs.mulesoft.com/cloudhub-2/ch2-ha-dr#use-case-1-active-active-configuration)

Une configuration active-active est basée sur des travailleurs actifs répartis entre les régions, en utilisant un équilibreur de charge externe pour acheminer le trafic entre les deux instances.

[**Configuration en veille chaude**](https://docs.mulesoft.com/cloudhub-2/ch2-ha-dr#use-case-2-warm-standby-configuration)  
Une configuration active-passive serait basée sur un travailleur actif dans une région et un travailleur passif dans une autre région. La région passive serait mise en route en cas de besoin.

Certains éléments de la zone passive doivent rester actifs pour le basculement ou être configurés au préalable, notamment les espaces privés, les VPN et les pièces jointes de la passerelle de transit.

[**Configuration de secours à froid**](https://docs.mulesoft.com/cloudhub-2/ch2-ha-dr#use-case-3-cold-standby-configuration)

Comme précédemment, les répliques et les contrôleurs Ingress sont provisionnés dans une deuxième région via un processus DevOps entièrement automatisé lors du basculement. Certains éléments de la région passive doivent rester actifs pour le basculement, notamment les espaces privés, les VPN et les pièces jointes de la passerelle de transit.

## Domaines de vanité pour la haute disponibilité

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/mulesoft-ch-ha-dr/ch-ha-and-dr-networking-arch.png" alt="Architecture réseau CloudHub 2.0">

Les composants de base de l'architecture réseau CloudHub 2.0 sont les suivants :

- Un équilibreur de charge HTTP
- Enregistrements DNS des répliques Mule
- Espaces privés
- Services régionaux

Pour plus d'informations, consultez [Architecture réseau CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-networking-guide).

**Domaines de vanité**

Lorsqu'un espace privé est créé, il reçoit un nom de cible DNS sous le format: <space-id.region>.cloudhub.io . Lors du déploiement d'une application nommée test-api dans cet espace privé, son point de terminaison suit le format suivant :

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/mulesoft-ch-ha-dr/ch-ha-and-dr-default-dns.png" alt="Format du point de terminaison">

CloudHub 2.0 prend également en charge les domaines personnalisés ou vanités en les configurant dans un espace privé en utilisant des contextes TLS et des enregistrements DNS. Pour créer un contexte TLS dans le Gestionnaire d'exécution pour un espace privé, chargez le certificat public et la clé privée, puis ajoutez un point de terminaison personnalisé dans les paramètres de votre application pour utiliser ce domaine. Créez un enregistrement DNS (tel qu'un CNAME) qui pointe votre domaine de vanité vers le nom d'hôte par défaut de votre espace privé.

Par exemple, une application nommée test-api déployée dans us-west-2 avec le DNS par défaut 42y52r.usa-w2.cloudhub.io a un point de terminaison d'API de :

https://test-api-mwsklu-42y52r.usa-w2.cloudhub.io

Cette URL n'utilise pas de domaine vanity ou personnalisé. Pour utiliser `acme.com` afin d'afficher les URL d'API en tant que `https://test-api.acme.com`, procédez comme suit.

1. Créez un contexte TLS dans Runtime Manager avec des clés publiques et privées.
2. Ajoutez un domaine vanity dans les paramètres de l'application pour utiliser ce domaine.
3. Créez un enregistrement DNS dans AWS Route 53, puis configurez une simple stratégie d'acheminement (par exemple, CNAME) afin de définir le domaine vanity sur le nom d'hôte par défaut de l'espace privé.

Pour des domaines personnalisés, vous pouvez utiliser AWS Route 53 ou tout autre service CDN global avec des stratégies d'acheminement. Dans le diagramme ci-dessous, AWS Route 53 est utilisé avec une stratégie d'acheminement « simple ». Lorsqu'un consommateur d'un réseau public (externe) demande acme.com, AWS Route 53 achemine la demande vers le contrôleur d'entrée de l'espace privé MuleSoft.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/mulesoft-ch-ha-dr/ch-ha-and-dr-global-load-balancer.png" alt="Exemple de CDN avec des stratégies d&apos;acheminement pour un domaine personnalisé">

## Stratégie de basculement

Utilisez cette option lorsque les applications nécessitent un basculement : déployer une instance dans la région principale (par exemple, us-west-2) et une autre dans une région secondaire (par exemple, us-east-1).

Utilisez un environnement existant dans la région secondaire lorsque cela est possible; la création d'un nouvel environnement nécessite des efforts supplémentaires.

**Exemple d'applications déployées dans une région (Ouest des États-Unis 2) avec un basculement vers une autre région (Est des États-Unis 1)**

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/mulesoft-ch-ha-dr/ch-ha-and-dr-failover-across-regions.png" alt="Exemple de basculement avec un déploiement multi-régions">

| Nom de l'enregistrement |  Valeur/Acheminement du trafic vers   | Stratégie d'acheminement | ID de contrôle d'intégrité |
| :---------: | :-----------------------: | :------------: | :-------------: |
|  acme.com   | 42y52r.usa-w2.cloudhub.io |    Basculement    |   31s3wseq121   |
|  acme.com   | 31e51s.usa-e1.cloudhub.io |    Basculement    |  43e131s131sq   |

Dans cette configuration, AWS Route 53 achemine le trafic vers les contrôleurs d'entrée pour les espaces privés dans US West 2 et US East 1\. Une stratégie d'acheminement de basculement est configurée avec un contrôle d'intégrité.

## Haute disponibilité et faible latence

Pour une latence plus faible et une disponibilité élevée, utilisez la stratégie de déploiement décrite dans le diagramme. Avec cette stratégie, les applications peuvent être déployées dans deux régions (us-west-2 et us-east-1 dans cet exemple).

Utilisez la stratégie d'acheminement de latence dans AWS Route 53 pour acheminer les requêtes vers la région qui offre la latence la plus faible tout en conservant une disponibilité élevée. Stratégie d'acheminement « latence » dans AWS Route 53 pour acheminer la requête pour une latence plus faible tout en conservant une haute disponibilité.

**Applications déployées dans les deux régions (US West 2 et US East 1) pour une latence plus faible et une disponibilité élevée**

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/mulesoft-ch-ha-dr/ch-ha-and-dr-latency-based-routing.png" alt="Exemple de disponibilité élevée et de faible latence">

| Nom de l'enregistrement |  Valeur/Acheminement du trafic vers  | Stratégie d'acheminement | ID de contrôle d'intégrité |
| :---------: | :-----------------------: | :------------: | :-------------: |
|  acme.com   | 42y52r.usa-w2.cloudhub.io |    Latence     |   31s3wseq121   |
|  acme.com   | 31e51s.usa-e1.cloudhub.io |    Latence     |  43e131s131sq   |

## Conclusion

MuleSoft CloudHub 2.0 fournit une base solide pour la résilience intra-région, principalement en exploitant la redondance automatisée des répliques et l'équilibrage de charge intelligent. Dans une seule région cloud, le déploiement d'applications avec plusieurs répliques garantit que si une instance échoue, d'autres peuvent immédiatement prendre en charge la charge de travail. L'équilibreur de charge intégré distribue efficacement le trafic entrant entre ces répliques saines, ce qui réduit les temps d'arrêt et garantit une disponibilité continue du service dans des conditions d'exploitation normales.

Cependant, s'appuyer exclusivement sur cette architecture monorégion, même fortement redondante, présente un risque important de panne régionale généralisée et catastrophique. L'histoire a montré que même les fournisseurs de cloud les plus fiables et les plus avancés technologiquement sont susceptibles d'incidents perturbateurs qui peuvent affecter toute une région géographique. Ces points d'échec uniques, bien que rares, peuvent découler de divers événements, notamment :

- Incidents d'infrastructure à grande échelle
- Pannes de courant majeures
- Interruptions réseau généralisées

Par conséquent, pour atteindre la véritable haute disponibilité (HA) et la reprise après sinistre (DR), une architecture doit être conçue pour transcender les limitations d'un modèle à zone unique. La stratégie recommandée est le déploiement dans plusieurs régions géographiquement distinctes. Cette résilience inter-régions garantit que si une région cloud entière n'est pas disponible en raison d'un sinistre inattendu, le trafic peut échouer de façon transparente vers une instance d'application exécutée dans une région séparée et non affectée, ce qui garantit une interruption minimale du service et atteint les objectifs de temps de fonctionnement maximum.

## Références

[Architecture réseau CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-networking-guide)

[Configuration du basculement inter-régions pour les files d'attente standard](https://docs.mulesoft.com/mq/mq-failover)

[Zones de déploiement d'Object Store V2](https://docs.mulesoft.com/object-store/osv2-faq#osv2-regions)

[Votre zone de déploiement d'Object Store](https://docs.mulesoft.com/object-store/osv2-faq#is-object-store-v2-persistent-in-the-same-region-as-the-worker)

## À propos des auteurs

Gulal Kumar est architecte en génie logiciel chez Salesforce, spécialisé dans l'architecture de données et d'intégration. Avec plus de 20 ans d'expérience dans l'intégration et les API, les programmes de modernisation, la sécurité et les initiatives AIML, il apporte une riche expertise. Gulal s’est engagé à faire progresser les initiatives de transformation métier, à renforcer la sécurité et la résilience, à promouvoir l’excellence en architecture et à piloter des initiatives AIML dans divers domaines.

Ajay Nagaraju est architecte d'entreprise et directeur principal chez MuleSoft avec plus de 28 ans d'expérience dans l'architecture d'entreprise, l'intégration de systèmes et la transformation numérique à grande échelle. Il a dirigé l'architecture et la livraison de programmes complexes de plusieurs millions de dollars dans les organisations Fortune 100 et Fortune 500, avec une expertise approfondie dans la connectivité pilotée par l'API, la SOA, les technologies cloud et les modèles d'intégration d'entreprise. Ajay a travaillé en étroite collaboration avec la direction exécutive pour moderniser les processus métiers, les plates-formes de données et les écosystèmes d'intégration, et est passionné par l'élaboration d'architectures évolutives, le mentorat d'équipes et la génération de résultats commerciaux mesurables grâce à la technologie.
