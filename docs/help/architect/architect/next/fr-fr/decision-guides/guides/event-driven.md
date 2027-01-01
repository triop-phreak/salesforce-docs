---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: e0d3a90771aef165b76af8f67fc5fc079effb6e87d115ba85f694991a3ac462f
title: Architecture pilotée par les événements
collection: architect
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/architect/next/fr-fr/decision-guides/guides/event-driven.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/fr-fr/decision-guides/guide/event-driven.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 2f755bd76cbfa856eaecabde5d39f2baac620dbf5c49cc5747331ac4ed357657
products:
  - Guides de décision
  - Architect Site Content Repo
updated_at: 2026-03-01T00:00:00Z
---
# Utilisation des outils et schémas appropriés pour les architectures pilotées par les événements

Les architectures pilotées par l'événement prennent en charge la production et la consommation efficaces d'événements, qui communiquent les changements d'état du système ou de l'application. Ces architectures permettent des connexions flexibles entre les systèmes, et prennent en charge les processus et les mises à jour en temps quasi réel qui fonctionnent entre les systèmes. Les avantages des architectures pilotées par l'événement sont faciles à voir, mais les détails d'implémentation ne sont pas toujours aussi clairs. Quelles capacités devez-vous prendre en compte dans les modèles architecturaux pilotés par l'événement ? Quels problèmes spécifiques ces modèles résolvent-ils ? Quelles considérations particulières s'appliquent à vos solutions et quels sont les modèles optimaux pour les résoudre ?

## Présentation du guide

Ce guide présente les modèles utilisés pour élaborer des architectures pilotées par les événements optimales lors de l'utilisation de technologies Salesforce. Il traite également des outils d'événements disponibles dans Salesforce et fournit des recommandations d'outils pour une sélection de cas d'utilisation. Pour plus d'informations sur les intégrations au niveau des données impliquant Salesforce, consultez notre [Data Integration Decision Guide](https://staging.architect.salesforce.com/docs/architect/fr-fr/decision-guides/guide/data-integration).

## Points à retenir

- **Utilisez des architectures pilotées par l'événement pour les processus qui ne nécessitent pas de réponses synchrones aux requêtes.** Les schémas présentés dans ce guide sont conçus pour la cohérence, l'évolutivité et la réutilisation des données, ce qui permet de réduire au minimum les dettes techniques à mesure que le paysage applicatif de votre organisation évolue. (Pour plus d'informations, consultez [Bien archivé - Fiabilité](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/reliability.html)).

- **Si MuleSoft ou une autre solution Enterprise Service Bus (ESB) fait partie de votre paysage existant, utilisez-la dans la mesure du possible.** Ces solutions sont spécialement conçues pour prendre en charge les modèles d'architecture pilotée par l'événement et offrent de puissantes capacités qui permettent de réutiliser les intégrations dans votre entreprise.

- **Utilisez l'API Pub/Sub pour les futurs modèles de publication/abonnement au lieu d'élaborer vos propres gestionnaires d'événements en utilisant d'autres API, notamment l'API Streaming.** L'API Pub/Sub étant désormais globalement disponible, utilisez-la pour tous les nouveaux modèles de publication/abonnement. Planifiez la migration des communications d'événements existantes en utilisant d'autres API de plate-forme, telles que l'API Streaming ou des services Apex personnalisés, vers l'API Pub/Sub lorsque cela est possible.

- **Les événements de plate-forme et la Capture des données de modification (CDC) sont les mécanismes privilégiés pour publier les modifications des enregistrements et des champs qui doivent être consommés par d'autres systèmes.** Nous recommandons de ne pas utiliser PushTopic et des événements génériques pour les nouvelles implémentations. Salesforce continuera de prendre en charge PushTopic et les événements génériques dans les limites des capacités fonctionnelles actuelles, mais n'envisage pas d'autres investissements dans cette technologie.

## Produits concernés

<table style="border:none;width:100%">
  <tbody>
    <tr style="border:none">
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/salesforce.svg" alt="Salesforce Platform"></td>
      <td style="vertical-align:middle;border:none;padding:0.25rem 0"><a href="https://www.salesforce.com/platform/agentforce-platform">Salesforce Platform</a> est une plate-forme complète pilotée par l’IA qui unifie les employés, les agents IA autonomes, les données de l’entreprise et les applications dans un système unique et de confiance pour améliorer la productivité et l’expérience client. Il permet la création d'une "entreprise agentique" en connectant les applications Customer 360, Data Cloud, et Slack pour une automatisation de bout en bout.</td>
    </tr>
    <tr style="border:none">
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://architect.salesforce.com/ns-assets/logos/mulesoft-new.png" alt="MuleSoft"></td>
      <td style="vertical-align:middle;border:none;padding:0.25rem 0"><a href="https://www.salesforce.com/mulesoft/">MuleSoft</a> est la plate-forme d'intégration leader de Salesforce qui permet aux organisations de connecter des applications, des données et des appareils à travers des environnements sur site et cloud. MuleSoft est une plate-forme qui fournit aux TI les plates-formes nécessaires pour déverrouiller les données entre les systèmes, développer des infrastructures d'intégration et d'automatisation évolutives, et créer rapidement des expériences connectées différenciées.</td>
    </tr>
  </tbody>
</table>

## Points de décision

Les architectures pilotées par l'événement (EDA) sont recommandées pour les scénarios qui nécessitent des notifications en temps quasi réel, la distribution de la charge de traitement pour les messages à haut volume ou complexes, et l'intégration de systèmes tels que l'Internet des objets et les appareils mobiles qui nécessitent une résilience de la connectivité via la mise en file d'attente. Cependant, les AED ne devraient pas être mises en oeuvre pour des processus qui nécessitent des réponses humaines immédiates et synchrones, car elles sont conçues pour une exécution asynchrone. Elles ne conviennent pas non plus si les données sources changent si rarement qu'un schéma plus simple, tel que le traitement par lot, suffit.

### Quand utiliser une architecture pilotée par l'événement

Voici plusieurs scénarios courants qui conviennent souvent à une architecture pilotée par l'événement :

<table style="width:100%">
<thead>
<tr><th scope="col">Point de décision</th><th scope="col">Guide</th></tr>
</thead>
<tbody>
<tr><td><strong>Notifications en temps quasi réel</strong></td><td>Les modèles d'architecture pilotée par l'événement, tels que publier/s'abonner, fanout et streaming, fonctionnent généralement bien dans les scénarios où plusieurs applications doivent être notifiées en temps quasi réel des changements de statut ou des mises à jour d'enregistrement.</td></tr>
<tr><td><strong>Traitement parallèle</strong></td><td>Les modèles tels que publier/s'abonner fonctionnent généralement bien dans les scénarios où des volumes de données importants ou des messages très complexes nécessitent de distribuer la charge de traitement entre plusieurs systèmes.</td></tr>
<tr><td><strong>Lectures à haut volume</strong></td><td>Les modèles Messages transmis et File d'attente sont fréquemment utilisés dans les situations où les organisations subissent des augmentations et où le volume de messages produits peut dépasser la capacité des abonnés à les traiter immédiatement.</td></tr>
<tr><td><strong>Écritures à haut volume</strong></td><td>Les schémas Streaming et Queuing fonctionnent bien dans de nombreux scénarios où les organisations subissent une augmentation du nombre de messages produits.</td></tr>
<tr><td><strong>Envoi des mêmes données à différents systèmes</strong></td><td>Bien que publier/s'abonner tende à être une solution assez courante pour les organisations qui doivent envoyer les mêmes données à plusieurs systèmes, elle peut être traitée par la plupart des modèles couverts ici. Assurez-vous de les examiner en détail pour trouver le meilleur ajustement.</td></tr>
<tr><td><strong>Introduction fréquente de nouveaux systèmes ou dispositifs</strong></td><td>Les schémas Publier/S'abonner, Streaming et File d'attente fonctionnent généralement bien dans les scénarios où le paysage global tend à évoluer, avec de nouveaux systèmes et appareils ajoutés régulièrement. Dans ce scénario, un nouveau système ou appareil doit simplement devenir abonné au bus d'événement ou associé à une file d'attente, pour commencer à recevoir des messages plutôt que de demander une intégration point à point personnalisée.</td></tr>
<tr><td><strong>Appareils IoT</strong></td><td>Les appareils Internet des objets fournissent généralement des mises à jour fréquentes et peuvent également générer une augmentation des messages dans certains scénarios. Par conséquent, les modèles Streaming et Queuing fonctionnent généralement bien lors de leur intégration dans un paysage informatique.</td></tr>
<tr><td><strong>Appareils et systèmes mobiles hors ligne</strong></td><td>Les appareils mobiles qui doivent travailler dans des zones avec un accès Internet de faible qualité ou inexistant, ou des systèmes qui peuvent être hors ligne au moment de la remise des messages, bénéficieront du modèle Queuing, qui leur permet de se connecter à leurs files d'attente et de récupérer tous les messages pertinents une fois de retour en ligne.</td></tr>
</tbody>
</table>

La plupart des grandes organisations ont des paysages informatiques complexes qui combinent des systèmes avec différentes capacités. Il est possible, ou peut-être probable, que votre organisation ait des systèmes hérités qui ne prennent pas en charge les intégrations pilotées par l'événement. Vous pouvez également avoir des cas d'utilisation où les intégrations pilotées par l'événement ne sont pas logiques, même si les systèmes les prennent en charge (par exemple, les transferts de fichiers SFTP de tiers). Si vous prenez un peu de recul et examinez le paysage informatique de votre organisation dans son ensemble, il est probable que, comme avec d'autres solutions architecturales, vous emploierez une combinaison de modèles pour prendre en charge différents scénarios. Lorsque vous choisissez de définir l'approche pilotée par l'événement comme votre approche préférée des intégrations, considérez-la comme un autre outil dans votre boîte à outils. Elle peut et doit être utilisée dans les scénarios appropriés, mais ce n'est pas une approche à imposer à chaque système. Le développement d'une stratégie d'intégration complète vous aidera à déterminer quand les modèles décrits dans ce guide peuvent être appropriés ou non.

### Quand ne pas utiliser une architecture pilotée par l'événement

De nombreux scénarios font appel à des architectures pilotées par l'événement, et dans certains cas, les architectures pilotées par l'événement fonctionnent même si elles ne sont pas adaptées. Cependant, dans certains scénarios, les architectures pilotées par l'événement ne doivent tout simplement pas être utilisées. Voici quelques questions de point de décision pour vous aider à identifier les scénarios suivants :

<table style="width:100%">
<thead>
<tr><th scope="col">Point de décision</th><th scope="col">Guide/Questions à poser</th></tr>
</thead>
<tbody>
<tr><td><strong>Exigences métier</strong></td><td>Existe-t-il un réel besoin métier pour l'une des fonctionnalités décrites dans la section [Quand utiliser une architecture pilotée par un événement] (#quand-utiliser-une-architecture-pilotée-par-un-événement) ?</td></tr>
<tr><td><strong>Exigences techniques</strong></td><td>L'intégration que vous concevez correspond-elle à un schéma différent, par exemple virtualisation des données, lot ou requête/réponse ? En d'autres termes, essayez-vous d'insérer une cheville carrée dans un trou rond ?</td></tr>
<tr><td><strong>Processus exigeant que les humains attendent des réponses</strong></td><td>Toute intégration impliquant un humain attendant une réponse du système cible n'est pas adaptée aux architectures pilotées par l'événement, car elles sont conçues pour une exécution asynchrone et ne peuvent pas garantir un temps de réponse. Déterminez si de tels processus sont optimaux pour votre organisation avant d'implémenter des solutions techniques. Pour plus d'informations, consultez [Bien archivé - Excellence opérationnelle](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/operational-excellence.html).</td></tr>
<tr><td><strong>Données sources rarement modifiées</strong></td><td>Si les données de votre système source changent si rarement que les mises à jour périodiques sont suffisantes, vous pouvez probablement simplifier votre architecture en utilisant [batch patterns] (https://developer.salesforce.com/docs/atlas.en-us.integration_patterns_and_practices.meta/integration_patterns_and_practices/integ_pat_batch_data_sync.htm) au lieu de modèles pilotés par l'événement.</td></tr>
<tr><td><strong>Exigences de mise en œuvre</strong></td><td>La majorité des systèmes impliqués dans votre solution prennent-ils en charge les architectures pilotées par les événements ? Que faudrait-il pour utiliser des architectures pilotées par l'événement avec les systèmes qui ne les prennent pas en charge (par exemple, mises à niveau, personnalisations ou middleware) ? Quel niveau d'effort serait nécessaire pour satisfaire à ces exigences?</td></tr>
<tr><td><strong>Stabilité de la structure du message</strong></td><td>À quelle fréquence vos structures de messages doivent-elles changer ? Quels systèmes seront touchés par un tel changement et quel sera le processus de remédiation ?</td></tr>
<tr><td><strong>Gouvernance organisationnelle</strong></td><td>Avez-vous mis en place une structure de gouvernance pour vous assurer que toutes les parties prenantes sont informées des changements apportés aux structures de messages, aux déclencheurs et à d'autres décisions liées à l'architecture et aux processus, et qu'elles sont en mesure d'y contribuer ?</td></tr>
<tr><td><strong>Compétences requises</strong></td><td>Votre personnel a-t-il de l'expérience avec les architectures pilotées par les événements et saura-t-il comment les prendre en charge ?</td></tr>
</tbody>
</table>

## Cas d'utilisation

Il existe divers modèles d'architectures pilotées par les événements. Certains modèles à usage général peuvent être appliqués dans des cas d'utilisation qui n'ont pas d'exigences particulières en plus d'être pilotés par l'événement. Par exemple, consultez [Bien archivé - Fiabilité](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/reliability.html). D'autres modèles s'appliquent aux cas d'utilisation spécifiques discutés ici, tels que les intégrations impliquant des volumes de données importants ou les scénarios qui nécessitent une rétention plus longue des messages.

### Modèles en un coup d'œil

Le tableau ci-dessous compare les attributs des modèles décrits dans ce document. Utilisez-le comme référence rapide lorsque vous devez identifier des modèles potentiels pour un cas d'utilisation donné.

<table style="width:100%">
<thead>
<tr><th scope="col">Modèle</th><th scope="col">Temps quasi réel</th><th scope="col">Copie de message unique</th><th scope="col">Garantie de livraison</th><th scope="col">Réduire la taille du message</th><th scope="col">Transformer les données</th></tr>
</thead>
<tbody>
<tr><td>Publier / S'abonner</td><td>✓</td><td>✓</td><td>✓</td><td></td><td></td></tr>
<tr><td>Fanout</td><td>✓</td><td>✓</td><td>✓</td><td></td><td></td></tr>
<tr><td>Messages transmis</td><td>✓</td><td></td><td>✓</td><td>✓</td><td>✓</td></tr>
<tr><td>Streaming</td><td>✓</td><td>✓</td><td>✓</td><td></td><td></td></tr>
<tr><td>Mise en file d'attente</td><td>✓</td><td>✓</td><td>✓</td><td></td><td></td></tr>
</tbody>
</table>

### Outils pour l'architecture pilotée par les événements

Salesforce offre plusieurs outils pour vous aider à gérer vos cas d'utilisation pilotés par les événements. Le tableau ci-dessous présente une vue d'ensemble des outils disponibles.

<table style="width:100%">
<thead>
<tr><th scope="col"></th><th scope="col">Outil</th><th scope="col">Description</th><th scope="col">Compétences requises</th></tr>
</thead>
<tbody>
<tr><th scope="row">MuleSoft</th><td><a href="https://docs.mulesoft.com/general/">Anypoint Platform</a></td><td>Plate-forme qui active l'intégration de données en utilisant des couches d'API.</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/salesforce-pubsub-connector/latest/">Connecteur Salesforce Pub/Sub</a></td><td>Connecteur pour l'API Pub/Sub, qui fournit une interface unique de publication et d'abonnement aux événements de plate-forme, aux événements de surveillance des événements en temps réel et aux événements de capture des données de modification.</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/jms-connector/latest/">Connecteur MuleSoft Anypoint JMS</a></td><td>Connecteur qui permet d'envoyer et de recevoir des messages dans des files d'attente et des rubriques pour n'importe quel service de messagerie qui implémente la spécification Java Message Service (JMS).</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/kafka-connector/latest/">Connecteur MuleSoft Anypoint Apache Kafka</a></td><td>Connecteur permettant de déplacer des données entre Apache Kafka et des applications et services d'entreprise.</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://github.com/SolaceProducts/pubsubplus-connector-mule-docs/blob/main/doc/user-guide.md">Connecteur MuleSoft Anypoint Solace</a></td><td>Un connecteur pour les courtiers d'événements Solace PubSub+ avec une intégration d'API native utilisant le kit de développement Java JCSMP</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/mq-connectors">Connecteur MuleSoft Anypoint MQ</a></td><td>Un service de messagerie cloud multilocataire qui permet aux clients d'effectuer une messagerie asynchrone avancée entre leurs applications.</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mqtt3-connector/latest/">Connecteur MQTT MuleSoft Anypoint</a></td><td>Une extension MuleSoft conforme au protocole MQTT (Message Queuing Telemetry Transport) v3.x.</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/amqp-connector/latest/">Connecteur MuleSoft Anypoint AMQP</a></td><td>Un connecteur qui permet à votre application de publier et de consommer des messages en utilisant un courtier conforme AMQP 0.9.1.</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/release-notes/platform/event-driven-api">API MuleSoft Anypoint Event-Driven (ASync)</a></td><td>Langage agnostique du secteur d'activité qui prend en charge la publication d'API pilotées par l'événement en les séparant en couches événement, canal et transport.</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/">MuleSoft Anypoint MQ</a></td><td>Service de messagerie cloud multitenant qui permet aux clients d'effectuer une messagerie asynchrone avancée entre leurs applications.</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mule-runtime/latest/streaming-about">Flux de données MuleSoft Anypoint</a></td><td>Infrastructure disponible dans MuleSoft Anypoint pour la publication et l'abonnement à des données en continu.</td><td>Pro-code</td></tr>
<tr><th scope="row">Salesforce Platform</th><td><a href="https://elements.heroku.com/addons/heroku-kafka">Apache Kafka sur Heroku</a></td><td>Complément Heroku qui fournit Apache Kafka en tant que service avec une intégration complète de la plate-forme à la plate-forme Heroku.</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm">Capture de données de modification</a></td><td>Journal des événements de modification, qui publie les modifications apportées aux enregistrements Salesforce. Les modifications comprennent la création d'un enregistrement, la mise à jour d'un enregistrement existant, la suppression d'un enregistrement et l'annulation de la suppression d'un enregistrement.</td><td>Du low-code au pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_om_outboundmessaging.htm">Messages sortants</a></td><td>Actions qui envoient des messages XML à des points de terminaison externes lorsque les valeurs de champ sont mises à jour dans Salesforce.</td><td>Code faible</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm">Événements de plate-forme</a></td><td>Messages sécurisés et évolutifs contenant des données d'événement personnalisées.</td><td>Du low-code au pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">API Pub/Sub</a></td><td>API qui active les abonnements aux événements de plate-forme, aux événements Capture des données de modification et/ou aux événements Surveillance des événements en temps réel.</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://help.salesforce.com/s/articleView?id=sf.ev_relay_intro.htm">Relais d'événements</a></td><td>Permet l'envoi d'événements de plate-forme et d'événements de capture des données de modification depuis Salesforce vers Amazon EventBridge. Notez que les relais d'événements se connectent uniquement à AWS Eventbridge.</td><td>Code faible</td></tr>
<tr><th scope="row"></th><td></td><td></td><td></td></tr>
</tbody>
</table>

### Publication/Abonnement

Lorsqu'un enregistrement critique change d'état dans une application principale (par exemple, le statut d'une commande passe de « Traitement » à « Expédié »), plusieurs autres systèmes nécessitent probablement une notification en temps quasi réel pour effectuer leurs tâches respectives. Un besoin métier spécifique survient lorsque le volume de ces changements est élevé et que les messages sont complexes, ce qui rend les intégrations point à point traditionnelles difficiles à gérer. L'établissement de connexions fragiles et personnalisées pour chaque application dépendante entraîne une dette technique et empêche l'organisation d'évoluer rapidement. Une approche d'intégration robuste est nécessaire pour gérer ces synchronisations de données fréquentes sans coupler le système source directement à chaque système consommateur.

#### Le modèle Publier/S'abonner

Le diagramme ci-dessous montre un modèle typique de publication/abonnement avec plusieurs éditeurs et abonnés qui partagent des données via un bus d'événement. Ce schéma de base constitue la base des schémas plus spécifiques que l'on peut trouver dans le reste de ce guide. Voici quelques caractéristiques clés de ce modèle :

- Il n'existe aucun lien direct entre les éditeurs et les abonnés. Les éditeurs envoient simplement des messages à un bus d'événement, qui les diffuse vers tout autre système qui souhaite les écouter.

- Le même système peut être à la fois éditeur et abonné.

- Les systèmes peuvent publier ou s'abonner à plusieurs types d'événement.

- Comme avec tous les modèles de ce guide, le modèle publier/s'abonner appartient à une catégorie générale de modèle d'intégration appelée invocation de procédure à distance (RPI) ou simplement [« virer et oublier ».](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/integration-patterns#invocation-de-processus-distant--lancer-et-oublier)


<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Event Driven Architecture Diagrams - Publish - Subscribe L2.png" alt="Ce diagramme de niveau 2 montre un exemple de modèle Publier / S&apos;abonner qui inclut plusieurs éditeurs, plusieurs abonnés et plusieurs événements livrés via des canaux dans un bus d&apos;événement. Dans ce modèle, le même système peut être à la fois un éditeur et un abonné et un système peut s&apos;abonner à plusieurs événements.">

#### Outils relatifs au modèle publier/s'abonner

<table style="width:100%">
<thead>
<tr><th colspan="2" scope="colgroup"></th><th colspan="4" scope="colgroup">Flux et comportement des événements</th><th colspan="2" scope="colgroup">Considérations relatives à la charge utile</th></tr>
<tr><th scope="col">Outils disponibles</th><th scope="col"></th><th scope="col">Compétences requises</th><th scope="col">Publier via</th><th scope="col">S'abonner via</th><th scope="col">Période de relecture</th><th scope="col">Structure de la charge utile</th><th scope="col">Limites de charge utile</th></tr>
</thead>
<tbody>
<tr><th scope="row">MuleSoft</th><td><a href="https://docs.mulesoft.com/general/">Anypoint Platform</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Défini par l'utilisateur</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/salesforce-pubsub-connector/latest/">Connecteur Salesforce Pub/Sub</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Défini par l'utilisateur</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/jms-connector/latest/">Connecteur MuleSoft Anypoint JMS</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Défini par l'utilisateur</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/kafka-connector/latest/">Connecteur MuleSoft Anypoint Apache Kafka</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Défini par l'utilisateur</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://github.com/SolaceProducts/pubsubplus-connector-mule-docs/blob/main/doc/user-guide.md">Connecteur MuleSoft Anypoint Solace</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Défini par l'utilisateur</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/mq-connectors">Connecteur MuleSoft Anypoint MQ</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Utilisateur défini</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mqtt3-connector/latest/">Connecteur MQTT MuleSoft Anypoint</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Utilisateur défini</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/amqp-connector/latest/">Connecteur MuleSoft Anypoint AMQP</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Utilisateur défini</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/release-notes/platform/event-driven-api">MuleSoft Anypoint Event-Driven (ASync) API</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Tel que configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Utilisateur défini</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/">MuleSoft Anypoint MQ</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Tel que configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Défini par l'utilisateur</a></td><td>Aucun</td></tr>
<tr><th scope="row">Salesforce Platform</th><td><a href="https://elements.heroku.com/addons/heroku-kafka">Apache Kafka sur Heroku</a></td><td>Pro-code</td><td>APIs, modifications des enregistrements dans Heroku Postgres</td><td>S.O.</td><td>1 à 6 semaines</td><td><a href="https://kafka.apache.org/documentation/#messageformat">Défini par l'utilisateur</a></td><td><a href="https://kafka.apache.org/documentation/#messageformat">Défini par l'utilisateur</a></td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm">Capture des données de modification</a></td><td>Du low-code au pro-code</td><td>Modifications d'enregistrement</td><td>Apex, APIs, Composants Web Lightning (LWC)</td><td>3 jours</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_message_structure.htm">Prédéfini</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_om_outboundmessaging.htm">Messages sortants*</a></td><td>Code faible</td><td>Règles de flux et de workflow</td><td>S.O.</td><td>24 heures</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_om_outboundmessaging_wsdl.htm">Utilisateur défini</a></td><td>100 notifications par message</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm">Événements de plate-forme</a></td><td>Du low-code au pro-code</td><td>APIs, Apex, Flow</td><td>Apex, APIs, Flow, LWC</td><td>3 jours</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">Utilisateur défini</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Pub/Sub API</a></td><td>Pro-code</td><td>API Pub/Sub ou APIs, Apex, Flow</td><td>API Pub/Sub</td><td>3 jours</td><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Utilisateur défini</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://help.salesforce.com/s/articleView?id=sf.ev_relay_intro.htm">Relais d'événements**</a></td><td>Code faible</td><td>Événements de plate-forme, Capture des données de modification</td><td>API</td><td>3 jours</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">Utilisateur défini</a></td><td>1 MB</td></tr>
<tr><td colspan="8">*Salesforce continuera de prendre en charge les messages sortants dans les limites des capacités fonctionnelles actuelles, mais n'envisage pas d'autres investissements dans cette technologie. **Les relais d'événements se connectent uniquement à AWS Eventbridge</td></tr>
</tbody>
</table>

### Fanout

Lorsqu'une organisation doit envoyer des mises à jour instantanées à un grand nombre d'applications clientes, par exemple des notifications push ou des SMS sur des appareils mobiles, le processus traditionnel de création de transmissions uniques pour chaque destinataire devient rapidement un obstacle à l'évolutivité. Dans ce cas, le besoin métier principal est la distribution rapide et performante d'un seul élément d'information, par exemple une alerte de compte ou un avis de changement de service critique, simultanément à de nombreuses applications de point de terminaison. Une approche rationalisée pour satisfaire à cette exigence consiste à acheminer tous les messages à travers une file d'attente unique, qui agit comme le point central des informations sur les événements pour tous les systèmes consommateurs. Cette approche améliore les performances en éliminant la nécessité de gérer de nombreuses copies de messages séparées.

#### Le modèle Fanout

Avec le modèle fanout, les messages sont livrés à une ou plusieurs destinations (c'est-à-dire des clients ou des abonnés à l'écoute) via une file d'attente de messages unique. Les abonnés récupèrent le même message dans la file d'attente, plutôt que leur propre copie unique. (Notez que même si cela améliore les performances, il peut également être plus difficile de vérifier si un abonné particulier a reçu ou non le message).


<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Event Driven Architecture Diagrams - Fanout L3.png" alt="Ce diagramme de documentation et d&apos;implémentation de niveau 3 montre un exemple de schéma de fanout. Il montre un événement publié et écrit dans une file d&apos;attente unique lorsqu&apos;un enregistrement est modifié via une interaction utilisateur, un flux ou une tâche par lot. Le système abonné a plusieurs services qui reçoivent le même événement de la file d&apos;attente des messages.">

#### Outils relatifs au modèle fanout

<table style="width:100%">
<thead>
<tr><th colspan="2" scope="colgroup"></th><th colspan="4" scope="colgroup">Flux et comportement des événements</th><th colspan="2" scope="colgroup">Considérations relatives à la charge utile</th></tr>
<tr><th scope="col">Outils disponibles</th><th scope="col"></th><th scope="col">Compétences requises</th><th scope="col">Publier via</th><th scope="col">S'abonner via</th><th scope="col">Période de relecture</th><th scope="col">Structure de la charge utile</th><th scope="col">Limites de charge utile</th></tr>
</thead>
<tbody>
<tr><th scope="row">MuleSoft</th><td><a href="https://docs.mulesoft.com/jms-connector/latest/">Connecteur MuleSoft Anypoint JMS</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Tel que configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Utilisateur défini</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/salesforce-pubsub-connector/latest/">Connecteur Salesforce Pub/Sub</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Tel que configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Utilisateur défini</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/kafka-connector/latest/">Connecteur MuleSoft Anypoint Apache Kafka</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Tel que configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Utilisateur défini</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://github.com/SolaceProducts/pubsubplus-connector-mule-docs/blob/main/doc/user-guide.md">Connecteur MuleSoft Anypoint Solace</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Tel que configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Utilisateur défini</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/mq-connectors">Connecteur MuleSoft Anypoint MQ</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Tel que configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Utilisateur défini</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mqtt3-connector/latest/">Connecteur MQTT MuleSoft Anypoint</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Tel que configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Utilisateur défini</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/amqp-connector/latest/">Connecteur MuleSoft Anypoint AMQP</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Tel que configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Utilisateur défini</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/">MuleSoft Anypoint MQ</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Tel que configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Utilisateur défini</a></td><td>Aucun</td></tr>
<tr><th scope="row">Salesforce Platform</th><td><a href="https://elements.heroku.com/addons/heroku-kafka">Apache Kafka sur Heroku</a></td><td>Pro-code</td><td>APIs, modifications des enregistrements dans Heroku Postgres</td><td>S.O.</td><td>1 à 6 semaines</td><td><a href="https://kafka.apache.org/documentation/#messageformat">Utilisateur défini</a></td><td><a href="https://kafka.apache.org/documentation/#messageformat">Utilisateur défini</a></td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm">Capture des données de modification</a></td><td>Du low-code au pro-code</td><td>Modifications d'enregistrement</td><td>Apex, APIs, Lightning Web Components (LWC)</td><td>3 jours</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_message_structure.htm">Prédéfini</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm">Événements de plate-forme</a></td><td>Du low-code au pro-code</td><td>APIs, Apex, Flow</td><td>Apex, APIs, Flow, LWC</td><td>3 jours</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">Utilisateur défini</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">API Pub/Sub</a></td><td>Pro-code</td><td>Pub/Sub API ou Apex, APIs, Flow</td><td>API Pub/Sub</td><td>3 jours</td><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Utilisateur défini</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://help.salesforce.com/s/articleView?id=sf.ev_relay_intro.htm">Relais d'événements*</a></td><td>Code faible</td><td>Événements de plate-forme, Capture des données de modification</td><td>API</td><td>3 jours</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">Utilisateur défini</a></td><td>1 MB</td></tr>
<tr><td colspan="8">*Les relais d'événements envoient uniquement des données à AWS Eventbridge</td></tr>
</tbody>
</table>

### Messages transmis

Certains scénarios d'événement sont caractérisés par un afflux important de volume de messages qui menace de submerger la capacité des processus de synchronisation et de transformation, ou par une logique complexe à plusieurs étapes requise pour traiter et transformer les données d'événements.

Voici quelques exemples :

- **Pics de volume saisonniers :** Il peut y avoir des pics de volume que les détaillants en ligne connaissent lorsqu'une sélection de leurs produits sont « en saison ». Lorsqu'un grand nombre de clients effectuent des achats en même temps, le nombre d'événements générés peut temporairement dépasser la capacité des processus de synchronisation et de transformation. Pour plus d'informations, consultez [Bien archivé - Fiabilité](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/reliability.html#scalability-and-capacity-planning).

- **Gestion des cas ou des réclamations :** Les entreprises de services peuvent connaître une augmentation du nombre de dossiers ou de réclamations lors de pannes.

- **Transformations de données complexes :** Les organisations qui nécessitent une logique complexe pour transformer les messages craignent souvent que les événements soient générés plus rapidement qu'ils ne peuvent être transformés.

#### Le modèle de messages transmis

Ce schéma répond au défi de générer des messages plus rapidement qu'ils ne peuvent être transformés. Il garantit que les volumes importants de messages et les manipulations de données requises peuvent être traités de façon fiable, en incorporant une plate-forme de messagerie en continu et en segmentant la logique de traitement des messages dans des composants dédiés.

Le modèle Messages transmis fonctionne en segmentant la logique de traitement des messages en plusieurs composants :

- Un composant gère l'acheminement des messages, détermine les transformations requises et la destination finale.

- Un ensemble séparé de composants gère différentes couches de transformation de message (par exemple, mappages de champs, relations d'objet, etc.).

- Le dernier composant écrit le message final modifié.


<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Event Driven Architecture Diagrams - Passed Messages L3.png" alt="Ce diagramme de documentation et d&apos;implémentation de niveau 3 montre un exemple de flux de processus pour le modèle de messages transmis qui comprend un éditeur, un abonné et un message. Le message est divisé en plusieurs parties, qui sont transformées individuellement, puis réassemblées avant d&apos;être envoyées à l&apos;abonné.">

#### Outils relatifs au modèle de messages transmis

<table style="width:100%">
<thead>
<tr><th colspan="2" scope="colgroup"></th><th colspan="4" scope="colgroup">Flux et comportement des événements</th><th colspan="2" scope="colgroup">Considérations relatives à la charge utile</th></tr>
<tr><th scope="col">Outils disponibles</th><th scope="col"></th><th scope="col">Compétences requises</th><th scope="col">Publier via</th><th scope="col">S'abonner via</th><th scope="col">Période de relecture</th><th scope="col">Structure de la charge utile</th><th scope="col">Limites de charge utile</th></tr>
</thead>
<tbody>
<tr><th scope="row">MuleSoft</th><td><a href="https://docs.mulesoft.com/kafka-connector/latest/">Connecteur MuleSoft Anypoint Apache Kafka</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Tel que configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Défini par l'utilisateur</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/salesforce-pubsub-connector/latest/">Connecteur Salesforce Pub/Sub</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Tel que configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Défini par l'utilisateur</a></td><td>Aucun</td></tr>
<tr><th scope="row">Salesforce Platform</th><td><a href="https://elements.heroku.com/addons/heroku-kafka">Apache Kafka sur Heroku</a></td><td>Pro-code</td><td>API, changements d'enregistrement dans Heroku Postgres</td><td>S.O.</td><td>1 à 6 semaines</td><td><a href="https://kafka.apache.org/documentation/#messageformat">Défini par l'utilisateur</a></td><td><a href="https://kafka.apache.org/documentation/#messageformat">Défini par l'utilisateur</a></td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm">Capture des données de modification</a></td><td>Du low-code au pro-code</td><td>Modifications d'enregistrement</td><td>Apex, APIs, Lightning Web Components (LWC)</td><td>3 jours</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_message_structure.htm">Prédéfini</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm">Événements de plate-forme</a></td><td>Du low-code au pro-code</td><td>APIs, Apex, Flow</td><td>Apex, APIs, Flow, LWC</td><td>3 jours</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">Défini par l'utilisateur</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">API Pub/Sub</a></td><td>Pro-code</td><td>API Pub/Sub ou APIs, Apex, Flow</td><td>API Pub/Sub</td><td>3 jours</td><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Défini par l'utilisateur</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://help.salesforce.com/s/articleView?id=sf.ev_relay_intro.htm">Relais d'événements*</a></td><td>Code faible</td><td>Événements de plate-forme, Capture des données de modification</td><td>API</td><td>3 jours</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">Défini par l'utilisateur</a></td><td>1 MB</td></tr>
<tr><td colspan="8">*Les relais d'événements envoient uniquement des données à AWS Eventbridge</td></tr>
</tbody>
</table>

### Streaming

Certains producteurs génèrent un flux continu d'événements. Un exemple courant est le streaming média, qui implique des interactions utilisateur qui se produisent naturellement sous forme d'événements discrets. Plusieurs systèmes doivent réagir simultanément au même comportement des utilisateurs sans bloquer l'expérience principale de diffusion en continu.

Tenez compte des événements d'une plate-forme de streaming musical. Il peut s'agir de :

- Événements de démarrage/pause/saut de piste

- Événements de session d'écoute avec horodatage

- Événements de création/modification de listes de lecture

- Événements de partage social

- Télécharger pour l'écoute hors ligne

#### Le schéma de streaming

Dans le schéma Streaming, les abonnés accèdent à chaque flux d'événements et traitent les événements dans l'ordre exact de réception. Des copies uniques de chaque flux de messages sont envoyées à chaque abonné, ce qui permet de livrer des contenus spécifiques à l'abonné et d'identifier les abonnés qui reçoivent les flux.


<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Event Driven Architecture Diagrams - Streaming - L3.png" alt="Ce diagramme de documentation et d&apos;implémentation de niveau 3 montre un exemple de schéma de diffusion en continu qui représente un flux d&apos;événements en cours de publication. Les abonnés qui écoutent les flux les reçoivent et les traitent en conséquence.">

#### Outils correspondant au schéma de diffusion en continu

<table style="width:100%">
<thead>
<tr><th colspan="2" scope="colgroup"></th><th colspan="4" scope="colgroup">Flux et comportement des événements</th><th colspan="2" scope="colgroup">Considérations relatives à la charge utile</th></tr>
<tr><th scope="col">Outils disponibles</th><th scope="col"></th><th scope="col">Compétences requises</th><th scope="col">Publier via</th><th scope="col">S'abonner via</th><th scope="col">Période de relecture</th><th scope="col">Structure de la charge utile</th><th scope="col">Limites de charge utile</th></tr>
</thead>
<tbody>
<tr><th scope="row">MuleSoft</th><td><a href="https://docs.mulesoft.com/mule-runtime/latest/streaming-about">Flux de données MuleSoft Anypoint</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Tel que configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Défini par l'utilisateur</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/salesforce-pubsub-connector/latest/">Connecteur Salesforce Pub/Sub</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Tel que configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Défini par l'utilisateur</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/kafka-connector/latest/">Connecteur MuleSoft Anypoint Apache Kafka</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Tel que configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Défini par l'utilisateur</a></td><td>Aucun</td></tr>
<tr><th scope="row">Salesforce Platform</th><td><a href="https://elements.heroku.com/addons/heroku-kafka">Apache Kafka sur Heroku</a></td><td>Pro-code</td><td>API, changements d’enregistrement dans Heroku Postgres</td><td>S.O.</td><td>1 à 6 semaines</td><td><a href="https://kafka.apache.org/documentation/#messageformat">Défini par l'utilisateur</a></td><td><a href="https://kafka.apache.org/documentation/#messageformat">Défini par l'utilisateur</a></td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">API Pub/Sub</a></td><td>Pro-code</td><td>API Pub/Sub ou APIs, Apex, Flow</td><td>API Pub/Sub</td><td>3 jours</td><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Défini par l'utilisateur</a></td><td>1 MB</td></tr>
</tbody>
</table>

#### Gestion des commandes d'événements en continu

Pour qu'un flux soit pertinent, tous ses événements et leurs messages associés doivent être dans l'ordre approprié. Si vous générez les données dans un flux à partir de différents systèmes, vous devez incorporer une logique de commande supplémentaire dans le processus de conception.

### Mise en file d'attente

Les cas d'utilisation de mise en file d'attente sont omniprésents. Exemples :

- **Connexions Internet de faible qualité :** Les organisations d'assistance sur site ou les autres organisations dans lesquelles les équipes avec des appareils mobiles doivent travailler dans des zones avec un accès Internet de mauvaise qualité ou intermittent bénéficient de la mise en file d'attente, car les applications sur ces appareils peuvent se connecter à leurs files d'attente et récupérer tous les messages pertinents lorsque la connectivité est rétablie.

- **Tamponnage du message :** Lorsque le volume de messages dépasse occasionnellement la capacité de traitement d'un abonné et que l'augmentation de la latence ne crée pas de problèmes supplémentaires, les files d'attente peuvent servir de tampon pour stocker les messages excédentaires et éviter la perte de données.

- **Gestion des transports :** Les organisations logistiques qui doivent surveiller leur flotte peuvent utiliser ce modèle pour visualiser les itinéraires que chaque véhicule suit en temps quasi réel et s'assurer que les conducteurs sont aussi efficaces que possible.

- **Objets connectés :** Les fabricants utilisent souvent des systèmes qui génèrent des flux de données rapides, et ces flux peuvent avoir des effets en aval sur des systèmes supplémentaires. Ce schéma peut être utilisé pour identifier des séquences d'événements qui nécessitent une intervention humaine avant que des pannes catastrophiques ne surviennent dans plusieurs systèmes.

#### Le schéma de mise en file d'attente

Dans le schéma File d'attente, les producteurs envoient des messages aux files d'attente, qui conservent les messages jusqu'à ce que les abonnés les récupèrent. La plupart des files d'attente de messages suivent l'ordre premier entré, premier sorti (FIFO) et suppriment chaque message une fois récupéré. Chaque abonné a une file d'attente unique, qui nécessite des étapes de configuration supplémentaires mais permet de garantir la livraison et d'identifier les abonnés qui ont reçu les messages.


<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Event Driven Architecture Diagrams - Queuing L3.png" alt="Ce diagramme de documentation et d&apos;implémentation de niveau 3 montre un exemple de schéma de mise en file d&apos;attente qui représente un événement publié et écrit dans une file d&apos;attente lorsqu&apos;un enregistrement est modifié. Les abonnés reçoivent des copies de l&apos;événement depuis leur file d&apos;attente associée et effectuent les mises à jour appropriées sur leurs propres enregistrements.">

#### Outils relatifs au schéma de mise en file d'attente

<table style="width:100%">
<thead>
<tr><th colspan="2" scope="colgroup"></th><th colspan="4" scope="colgroup">Flux et comportement des événements</th><th colspan="2" scope="colgroup">Considérations relatives à la charge utile</th></tr>
<tr><th scope="col">Outils disponibles</th><th scope="col"></th><th scope="col">Compétences requises</th><th scope="col">Publier via</th><th scope="col">S'abonner via</th><th scope="col">Période de relecture</th><th scope="col">Structure de la charge utile</th><th scope="col">Limites de charge utile</th></tr>
</thead>
<tbody>
<tr><th scope="row">MuleSoft</th><td><a href="https://docs.mulesoft.com/mq/">MuleSoft Anypoint MQ</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/4.3/redelivery-policy">Tel que configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Défini par l'utilisateur</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/salesforce-pubsub-connector/latest/">Connecteur Salesforce Pub/Sub</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Tel que configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Défini par l'utilisateur</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/kafka-connector/latest/">Connecteur MuleSoft Anypoint Apache Kafka</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Tel que configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Défini par l'utilisateur</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/mq-connectors">Connecteur MuleSoft Anypoint MQ</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Défini par l'utilisateur</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mqtt3-connector/latest/">Connecteur MQTT MuleSoft Anypoint</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Tel que configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Défini par l'utilisateur</a></td><td>Aucun</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/amqp-connector/latest/">Connecteur MuleSoft Anypoint AMQP</a></td><td>Pro-code</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Tel que configuré</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Défini par l'utilisateur</a></td><td>Aucun</td></tr>
<tr><th scope="row">Salesforce Platform</th><td><a href="https://elements.heroku.com/addons/heroku-kafka">Apache Kafka sur Heroku</a></td><td>Pro-code</td><td>API, changements d'enregistrement dans Heroku Postgres</td><td>S.O.</td><td>1 à 6 semaines</td><td><a href="https://kafka.apache.org/documentation/#messageformat">Défini par l'utilisateur</a></td><td><a href="https://kafka.apache.org/documentation/#messageformat">Défini par l'utilisateur</a></td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm">Change Data Capture</a></td><td>Du low-code au pro-code</td><td>Modifications d'enregistrement</td><td>Apex, APIs, Lightning Web Components (LWC)</td><td>3 jours</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_message_structure.htm">Prédéfini</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm">Événements de plate-forme</a></td><td>Du low-code au pro-code</td><td>API, Apex, Flow</td><td>Apex, APIs, Flow, LWC</td><td>3 jours</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">Défini par l'utilisateur</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">API Pub/Sub</a></td><td>Pro-code</td><td>API Pub/Sub ou APIs, Apex, Flow</td><td>API Pub/Sub</td><td>3 jours</td><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Défini par l'utilisateur</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://help.salesforce.com/s/articleView?id=sf.ev_relay_intro.htm">Relais d'événements*</a></td><td>Code faible</td><td>Événements de plate-forme, Capture des données de modification</td><td>API</td><td>3 jours</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">Défini par l'utilisateur</a></td><td>1 MB</td></tr>
<tr><td colspan="8">*Les relais d'événements envoient uniquement des données à AWS Eventbridge</td></tr>
</tbody>
</table>

#### Gestion de la mémoire et du stockage

En raison de la nature asynchrone du modèle Queuing, un délai important peut exister entre l'ajout d'un message à une file d'attente et sa récupération. Les files d'attente nécessitent de la mémoire ou de l'espace de stockage pour contenir leurs messages. Par conséquent, elles ne peuvent pas s'allonger indéfiniment, ce qui signifie qu'un abonné hors ligne indéfiniment peut entraîner un échec si suffisamment de messages s'accumulent dans la file d'attente. La mise en mémoire tampon des messages peut avoir le même effet si les temps de traitement des abonnés deviennent trop longs, ce qui entraîne l'accumulation de volumes importants de messages dans leurs files d'attente. Pour atténuer ces risques, effectuez une analyse approfondie des besoins en stockage de toutes les files d'attente de messages et, si nécessaire, concevez des processus qui purgent et désactivent les files d'attente si les messages ne sont pas récupérés dans un délai donné ou lorsqu'ils atteignent un volume prédéterminé.

## Considérations non fonctionnelles

En plus des considérations fonctionnelles énumérées dans les sections précédentes, il y a aussi des considérations non fonctionnelles à prendre en compte dans votre décision.

### Migration des intégrations point-à-point

Même si vous êtes convaincu qu'une architecture pilotée par l'événement convient à votre organisation, vous commencez peut-être par un paysage qui contient déjà un grand nombre d'intégrations de point à point. Obtenir le financement d'un projet pour remplacer toutes vos intégrations à la fois peut s'avérer difficile, et il peut même ne pas être possible d'utiliser une architecture pilotée par l'événement directement avec certains systèmes hérités. Dans ces scénarios, vous pouvez adopter une approche incrémentielle pour migrer vers une architecture plus vaguement couplée en convertissant d'abord les applications les plus critiques de l'entreprise, puis en convertissant d'autres systèmes à mesure qu'ils sont mis à jour ou remplacés dans de futurs projets. Cette approche facilite l'ajout de nouvelles applications au bus d'événements, et permet à votre paysage informatique global de rester évolutif et résilient à mesure que les systèmes s'ajoutent au fil du temps.

### Compromis au sein des systèmes faiblement couplés

En tant qu'architectes, nous savons que chaque architecture est associée à des compromis. Une architecture pilotée par l'événement ne fait pas exception. Bien qu'un paysage rempli de systèmes peu couplés soit hautement évolutif et résilient, il y a aussi quelques compromis à prendre en compte :

- **Stratégie globale d'intégration&nbsp;:** Quels que soient les outils et les modèles que vous choisissez d'utiliser, il est important de commencer par créer une stratégie pour le partage des données entre les divers systèmes du paysage de votre organisation. Cette stratégie doit inclure les objectifs de votre organisation concernant ses données, la façon dont les données peuvent être partagées et les modèles utilisés, ainsi que les sources de données, les cibles, les structures, et les exigences de propriété et d'accès.

- **Prise en charge des systèmes hérités&nbsp;:** Votre organisation peut avoir des systèmes hérités qui ne prennent tout simplement pas en charge les modèles d'architecture pilotée par l'événement. Bien qu'il soit possible d'élaborer des contournements (par exemple, avec un processus qui agit comme une transmission en s'abonnant à des événements, puis en envoyant la sortie au système cible via un autre moyen de transfert de données), vous pouvez envisager d'autres méthodes d'intégration dans ce cas.

- **Modifications structurelles des messages&nbsp;:** Une fois la structure initiale des messages définie et acceptée entre les éditeurs et les abonnés, il peut être difficile de la modifier, en particulier si les abonnés sont externes. Il existe plusieurs façons de résoudre ce problème. Vous pouvez utiliser des points de terminaison versionnés, mais assurez-vous de définir et de communiquer un cycle de vie clair pour chaque version afin d'éviter à vos développeurs de gérer un trop grand nombre de versions simultanément. Si Apache Kafka on Heroku fait partie de votre paysage, vous pouvez également envisager un registre de schéma ou un outil similaire, mais assurez-vous que les autres systèmes de votre paysage le prennent en charge (et l'utilisent également).

- **Manque de visibilité entre les éditeurs et les abonnés :** Dans la plupart des modèles d'architecture pilotée par l'événement, les éditeurs ne connaissent pas le statut de leurs abonnés. Par conséquent, si un éditeur envoie un message critique alors que tous les abonnés sont hors ligne, le message peut ne jamais être remis. Vous pouvez résoudre ce problème en utilisant la fonctionnalité de relecture ou en ajoutant des abonnés redondants exécutés sur des serveurs séparés pour tous les messages critiques.

- **Goulots d'étranglement des performances&nbsp;:** À mesure qu'une architecture pilotée par l'événement évolue, le bus d'événement peut devenir un goulot d'étranglement pour la remise de messages s'il est submergé par un trop grand nombre d'éditeurs qui tentent d'envoyer simultanément des messages à un trop grand nombre d'abonnés. Vous pouvez y remédier en augmentant la mémoire et les ressources de traitement allouées au bus d'événement ou en utilisant plusieurs bus d'événement pour traiter différents types de message en parallèle.

## Pratiques exemplaires associées

En plus des conseils déjà fournis, tenez compte des pratiques exemplaires ci-dessous.

### Implémentation d'architectures pilotées par les événements

Avant d'implémenter une architecture pilotée par l'événement, déterminez si vous devez vraiment l'utiliser. La section précédente décrit des scénarios métiers courants adaptés à chaque modèle d'architecture pilotée par l'événement. Vous pouvez également en savoir plus dans [Bien architecté - Fiabilité](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/reliability.html). Examinez les défis à prendre en compte lors de l'implémentation d'architectures pilotées par l'événement afin de déterminer si les modèles que vous envisagez conviennent le mieux à vos cas d'utilisation spécifiques.

Notez que bien que la majorité des scénarios présentés dans ce guide impliquent des intégrations, les architectures pilotées par l'événement peuvent également être utilisées pour envoyer des messages dans une seule organisation Salesforce en utilisant par exemple des événements de plate-forme. Assurez-vous de tenir compte des [limites en allocations](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm) d'événements applicables lors de la conception de processus qui utilisent des événements de plate-forme en tant que système de messagerie interne.

### Éviter les anti-modèles

Souvent, les anti-modèles autour des architectures pilotées par l'événement proviennent de l'utilisation d'événements comme contournement pour les communications internes dans une organisation Salesforce. Les anti-modèles courants comprennent :

- **La publication d'événements à partir de déclencheurs Apex associés au même objet événement:** Cela entraînera une boucle de déclenchement infinie.

- **La publication d'événements à partir d'Apex avant la fin d'une transaction DML&nbsp;:** Si une transaction échoue et est annulée, tous les événements publiés qui ont le comportement Publier immédiatement ne sont pas inclus dans le comportement d'annulation.

- **Publication d'événements dans Flux pour orchestrer une automatisation ultérieure :** La meilleure façon de coordonner la logique entre plusieurs automatisations consiste à utiliser des [sous-flux](https://developer.salesforce.com/docs/atlas.en-us.salesforce_vpm_implementation_guide.meta/salesforce_vpm_implementation_guide/vpm_designer_elements_subflow.htm) ou [Flow Orchestrator](https://help.salesforce.com/s/articleView?id=sf.orchestrator_flow_orchestrator.htm).

- **Création de dépendances d'exécution&nbsp;:** Ne publiez pas d'événements pour faciliter la communication entre les packages sans prendre les [mesures](https://medium.com/salesforce-architects/5-anti-patterns-in-package-dependency-design-and-how-to-avoid-them-87bb50331cb8) appropriées pour éliminer les dépendances à l'exécution.

- **Charges utiles inutilement importantes&nbsp;:** Lors de requêtes, il est préférable d'envoyer et de recevoir le plus petit volume de données possible dans la charge utile. Chaque action d'un utilisateur peut potentiellement générer plusieurs requêtes, et il est important que celles-ci soient traitées efficacement. L'envoi d'un plus grand nombre de données que nécessaire peut ralentir le transport et augmenter le temps de traitement.

- **Traitement non sélectif des événements d'application&nbsp;:** Lorsque plusieurs composants écoutent un événement d'application, les développeurs doivent s'assurer que le gestionnaire d'événements est exécuté uniquement lorsque cela est réellement souhaité et utile. Par exemple, dans Lightning Console, les composants contenus dans des onglets qui ne sont pas au point peuvent toujours être en écoute même s'ils ne sont pas visibles. Un développeur peut utiliser diverses techniques, par exemple utiliser un élément utilitaire en arrière-plan comme seul auditeur, ou appeler getEnclosingTabId() pour déterminer si cette instance du composant est incluse dans l'onglet ciblé afin de s'assurer que chaque événement est géré uniquement lorsqu'il est prévu.

- **Utilisation incorrecte du comportement de publication des événements de plate-forme&nbsp;:** Les événements de plate-forme ont deux comportements de publication : Publier immédiatement et Publier après validation. Il peut être utile d'utiliser des événements de plate-forme en temps réel pour des cas d'utilisation tels que la consignation, dans lesquels vous souhaitez publier l'événement de consignation, que la transaction réussisse ou non et qu'elle s'engage. Cependant, utilisez 'Publier immédiatement' avec précaution pour les événements de plate-forme en temps réel. Les événements peuvent être consommés par les abonnés dans la même transaction et entraîner des verrouillages de ligne ou d'autres conditions de course.

### Conception d'événements efficaces

Lors de l'implémentation d'une architecture pilotée par l'événement, l'une des clés du succès est de définir des normes pour la conception des événements eux-mêmes. Les détails varient selon les cas d'utilisation de votre organisation, mais voici quelques consignes générales :

- **Déterminez la structure optimale pour vos charges de travail d'événements.** Bien que les tailles de message plus petites réduisent les temps de traitement, bombarder les abonnés avec des volumes massifs de messages peut entraîner des blocages dans les performances. Il peut être nécessaire d'itérer sur vos tailles et structures de charge utile pour trouver le bon équilibre. MuleSoft et les outils ESB similaires permettent de concevoir des charges de travail personnalisées dans les messages associés à vos événements, ce qui peut vous aider à visualiser les structures de données pour améliorer les performances côté abonné. (Pour plus d'informations, consultez [Bien archivé - Fiabilité](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/reliability.html)).

- **Pensez à vos processus de bout en bout.** Assurez-vous de ne pas créer de scénarios de « boucle sans fin », qui peuvent être difficiles à retrouver une fois les intégrations déployées. Par exemple, deux systèmes publient des événements lorsque les enregistrements sont mis à jour, tout en écoutant les événements de l'autre, qui déclenchent des événements publiés supplémentaires lorsqu'ils sont traités.

  Vous pouvez corriger ce type d'anti-modèle en ajoutant une logique aux deux systèmes qui garantit que les modifications effectuées suite à un événement consommé n'entraînent pas la publication d'un nouvel événement. Assurez-vous également de documenter tous vos événements, leurs déclencheurs associés et les systèmes en aval qui peuvent être affectés. Utilisez cette documentation comme référence pendant les sessions de conception pour identifier le plus tôt possible des boucles interminables et des scénarios similaires. (Pour plus d'informations, consultez [Bien archivé - Excellence opérationnelle](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/operational-excellence.html)).

- **Utilisez des conventions de nommage communes à travers les systèmes.** Des conventions de nommage cohérentes sont une meilleure pratique pour tous les développements de logiciels, y compris les architectures pilotées par les événements. Prenez le temps de documenter une série de normes pour les noms d'événements, les structures, les objets associés et les processus de traitement des erreurs afin de garantir la cohérence entre les systèmes. (Pour plus d'informations, consultez [Bien archivé - Excellence opérationnelle](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/operational-excellence.html)).

## Ressources

<table style="width:100%">
<thead>
<tr><th scope="col">Modèle</th><th scope="col">Ressources</th></tr>
</thead>
<tbody>
<tr><td>Publier / S'abonner</td><td><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/reliability.html">Salesforce bien architecturée - Fiabilité</a><br><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/operational-excellence.html">Salesforce bien architecturée - Excellence opérationnelle</a><br><a href="https://medium.com/salesforce-architects/achieve-architectural-efficiency-with-event-relays-c8d4ec7f07af">Article de blog : Atteignez l'efficacité architecturale grâce aux relais d'événements</a><br><a href="https://medium.com/salesforce-architects/announcing-pub-sub-api-generally-available-3980c9eaf0b7">Article de blog : Annonce de l'API Pub/Sub désormais en accès général</a><br><a href="https://blogs.mulesoft.com/dev-guides/api-design/moving-from-restful-to-eventful/">Article de blog : Passage de RESTful à EVENTful</a><br><a href="https://blogs.mulesoft.com/dev-guides/event-driven-architectures-asyncapi/">Article de blog : Architectures pilotées par les événements et la spécification AsyncAPI</a><br><a href="https://youtu.be/0WJjmmw1ryM">Vidéo : Procédure pas à pas du schéma Publier / S'abonner</a></td></tr>
<tr><td>Fanout</td><td><a href="https://developer.salesforce.com/blogs/2021/08/how-to-work-within-platform-events-delivery-limits">Article de blog: Comment respecter les limites de livraison des événements de plate-forme</a><br><a href="https://youtu.be/zSncRUcucEU">Vidéo : Procédure pas à pas du schéma Fanout</a></td></tr>
<tr><td>Messages transmis</td><td><a href="https://youtu.be/U87nErhMuqw">Vidéo : Procédure pas à pas du schéma des messages transmis</a></td></tr>
<tr><td>Streaming</td><td><a href="https://medium.com/salesforce-architects/designing-for-high-volume-writes-in-salesforce-285689a08100">Article de blog: Conception d'écritures à haut volume dans Salesforce</a><br><a href="https://youtu.be/-_1CDUI40fY">Vidéo : Procédure pas à pas du schéma de streaming</a><br><a href="https://docs.mulesoft.com/mule-runtime/4.3/streaming-about">Documentation : Diffusion en continu dans des applications Mule</a></td></tr>
<tr><td>Mise en file d'attente</td><td><a href="https://medium.com/salesforce-architects/designing-for-high-volume-writes-in-salesforce-285689a08100">Article de blog: Conception d'écritures à haut volume dans Salesforce</a><br><a href="https://blogs.mulesoft.com/dev-guides/api-design/event-payment-apis/">Article de blog: Comment concevoir des architectures de paiement avec des API Evented</a><br><a href="https://youtu.be/jQvSKbMRbh0">Vidéo : Procédure pas à pas du schéma de mise en file d'attente</a></td></tr>
</tbody>
</table>
