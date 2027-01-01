---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 16e836c99ea8d6002a52a082b5cab7b7b385e5c3e83648016248f0be4d72ce04
title: Traitement asynchrone sur le guide de décision Lightning Platform
collection: architect
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/architect/next/fr-fr/decision-guides/guides/async-processing.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/fr-fr/decision-guides/guide/async-processing.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 1e36eaa975a494b02c8a6b9e60615c2462d9763d37ca6ff8870e3b0949d932c6
products:
  - Guides de décision
  - Architect Site Content Repo
updated_at: 2026-03-01T00:00:00Z
---
# Traitement asynchrone

Utilisez ce guide pour choisir l'approche de traitement asynchrone Salesforce adaptée à chaque cas d'utilisation.

## Présentation du guide

Ce guide vous aidera à évaluer l'approche adaptée à vos besoins en traitement asynchrone sur Salesforce Platform. Il explique chaque approche, en détaillant les forces et les limitations de chacune. La plupart des approches sont alignées sur une fonctionnalité produit, mais certaines utilisent plusieurs fonctionnalités en coordination. Le guide inclut des cas d'utilisation pour souligner quand utiliser chaque approche.

Le traitement asynchrone offre deux avantages majeurs pour votre architecture. Premièrement, il augmente l'évolutivité, car les processus asynchrones ont des limites de gouverneur plus élevées. Deuxièmement, les requêtes asynchrones sont exécutées dans leurs propres threads afin de permettre aux utilisateurs d'effectuer d'autres tâches pendant que les tâches asynchrones sont exécutées en arrière-plan.

Notez que ce guide se concentre exclusivement sur le choix d'une technologie de traitement asynchrone dans Salesforce Platform. La [section Ressources](#ressources) répertorie d'autres ressources qui facilitent votre processus de décision.

## Produits visés par ce guide

<table>
  <tbody>
    <tr>
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/salesforce.svg" alt="Salesforce Platform"></td>
      <td><a href="https://www.salesforce.com/platform/agentforce-platform">Salesforce Lightning Platform</a> est une plate-forme complète pilotée par l'IA qui unifie les employés, les agents IA autonomes, les données de l'entreprise et les applications dans un système unique et de confiance afin d'améliorer la productivité et l'expérience client. Il permet la création d'une "entreprise agentique" en connectant les applications Customer 360, Data Cloud, et Slack pour une automatisation de bout en bout.</td>
    </tr>
  </tbody>
</table>

Ce document ne couvre pas les technologies d'autres écosystèmes tels que MuleSoft, Informatica, Commerce Cloud, Tableau et Marketing Cloud.

## Points à retenir

- **Avant d'utiliser le traitement asynchrone, assurez-vous que vos cas d'utilisation correspondent au modèle.** Les modèles asynchrones n'ont pas de contrat de niveau de service, sont soumis à plusieurs mécanismes de gouverneur, peuvent avoir des limites de capacité définies en fonction de la licence et peuvent entraîner des retards de traitement en raison de la nature limitée des ressources allouées à l'infrastructure asynchrone dans Salesforce Platform. Tenez compte des limitations ci-dessous lors de l'utilisation d'un traitement asynchrone dans des scénarios où un utilisateur demande une réponse du système avant de pouvoir poursuivre son travail.
- **Le traitement asynchrone avec Salesforce n'est pas une solution pour des besoins d'évolutivité illimités.** La plateforme Salesforce ne s'étend pas à l'infini, et les modèles asynchrones sont soumis à des limitations. Le traitement asynchrone utilise des threads, qui contiennent les informations contextuelles dont un processeur a besoin pour exécuter un flux d'instructions. Les threads peuvent être exécutés en parallèle. Le nombre de threads disponibles dans un processeur est limité. Par conséquent, la plate-forme a mis en place des mécanismes pour utiliser ses threads disponibles aussi efficacement que possible. Le [mécanisme de contrôle](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/async-fundamentals#contr%C3%B4le-de-flux) de flux de la plate-forme empêche les organisations de consommer trop de threads et d'affecter négativement les autres organisations. L'[algorithme d'utilisation équitable](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/async-fundamentals#utilisation-%C3%A9quitable) de la plate-forme contrôle également le nombre de threads disponibles pour chaque type de message.
- **Compte tenu des événements qui peuvent entraîner des charges extrêmes.** Lorsque vous concevez des processus asynchrones, assurez-vous qu'ils peuvent gérer de façon prévisible les pics de charge de travail et les accalmies. Examinez comment votre implémentation gère les événements inattendus, tels que les pannes de courant, et concevez des mesures de protection qui atténuent la perte de données ou la perte de fonctionnalité.

## Comparaison des produits

Le tableau ci-dessous présente les outils disponibles pour le traitement asynchrone avec Salesforce. Consultez ce tableau pour examiner les principales caractéristiques de chaque outil pendant votre processus de prise de décision. Consultez [Cas d'utilisation](#cas-dutilisation) et [Points de décision](#points-de-décision) pour choisir les outils adaptés à votre architecture.

<table style="border-color:white;overflow-x:scroll;">
  <thead>
    <tr>
      <th>Approche</th>
      <th>Description</th>
      <th>Compétences requises</th>
      <th>Licences et limites</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Queueable Apex</b></td>
      <td>Utilisé pour les processus qui impliquent de longues opérations de base de données ou des appels externes de service Web. Apex Queueable offre des fonctionnalités telles que les ID de tâche, la prise en charge des types non primitifs et l'enchaînement des tâches.</td>
      <td>Pro-code</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">Le nombre de licences peut augmenter les limites.</a></td>
    </tr>
    <tr>
      <td><b>Batch Apex</b></td>
      <td>Élaborez des processus complexes et longs qui impliquent des millions d'enregistrements en divisant votre ensemble d'enregistrements et en le traitant en segments gérables.</td>
      <td>Pro-code</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">Le nombre de licences peut augmenter les limites.</a></td>
    </tr>
    <tr>
      <td><b>Apex planifié</b></td>
      <td>Exécutez Apex à une heure planifiée définie par une expression cron. Bien que l'action de planifier Apex via l'expression cron soit un processus asynchrone, le code sous-jacent est exécuté de façon synchrone au démarrage de la tâche.</td>
      <td>Pro-code</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">Le nombre de licences peut augmenter les limites.</a></td>
    </tr>
    <tr>
      <td><b>Apex Continuation Callouts</b></td>
      <td>Exécutez des appels externes à partir de méthodes Apex exécutées dans un contexte de transaction synchrone.</td>
      <td>Pro-code</td>
      <td>Non</td>
    </tr>
    <tr>
      <td><b>Chemin asynchrone (flux déclenchés par un enregistrement)</b></td>
      <td>Exécutez une opération que vous souhaitez lancer en différé. Évitez les erreurs DML mixtes qui se produisent lorsque vous mettez à jour une valeur dans un enregistrement associé qui ne fait pas partie de l'enregistrement ayant déclenché un flux.</td>
      <td>Code faible</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">Le nombre et le type de licences peuvent augmenter les limitations.</a></td>
    </tr>
    <tr>
      <td><b>Parcours planifié (Flux après commit)</b></td>
      <td>Exécutez à une heure planifiée dynamiquement après un événement déclenchant, par exemple lors de la création, de la mise à jour ou de la suppression d'un enregistrement.</td>
      <td>Code faible</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">Le nombre et le type de licences peuvent augmenter les limitations.</a></td>
    </tr>
    <tr>
      <td><b>Flux planifiés</b></td>
      <td>Exécutez un flux en arrière-plan à une heure spécifiée et à une fréquence répétée (quotidienne, hebdomadaire ou unique) pour exécuter des actions sur un lot d'enregistrements.</td>
      <td>Code faible</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">Le nombre et le type de licences peuvent augmenter les limitations.</a></td>
    </tr>
    <tr>
      <td><b>Déclencheurs d'événements de plate-forme</b></td>
      <td>Couplez librement Salesforce à des systèmes externes et communiquez entre des composants asynchrones dans Salesforce Platform.</td>
      <td>Low-code + Pro-code</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm">Une licence complémentaire est requise pour les cas d'utilisation d'événements de plate-forme à haut volume</a></td>
    </tr>
    <tr>
      <td><b>Capture des modifications de données</b></td>
      <td>Capturez et traitez les événements de modification de façon asynchrone une fois la transaction de base de données engagée.</td>
      <td>Pro-code</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_allocations.htm">Une licence complémentaire est requise pour dépasser l'allocation de référence.</a></td>
    </tr>
    <tr>
      <td><b>API Bulk</b></td>
      <td>Insérez, mettez à jour, effectuez un upsert, interrogez ou supprimez de nombreux enregistrements de façon asynchrone, puis traitez les résultats ultérieurement.</td>
      <td>Pro-code</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.260.0.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_bulkapi.htm">Il y a des limites.</a></td>
    </tr>
    <tr>
      <td><b>Actions Lightning</b></td>
      <td>Autorisez les pages Lightning à interagir avec le serveur sans forcer les utilisateurs à actualiser entièrement la page.</td>
      <td>Code faible</td>
      <td>Non</td>
    </tr>
  </tbody>
</table>

## Points de décision

Le tableau ci-dessous présente une vue d'ensemble des points à prendre en compte lorsque vous choisissez l'outil asynchrone à utiliser.

<table>
  <tbody>
    <tr>
      <td><b>Compétences requises</b></td>
      <td>Certains outils décrits dans ce guide nécessitent un code, tandis que d'autres peuvent être configurés par déclaration. En examinant vos options, tenez compte des compétences des membres de votre équipe. Notez que même si des développeurs sont disponibles pour votre implémentation initiale (par l'intermédiaire d'un partenaire d'implémentation, par exemple), il peut être nécessaire de modifier vos solutions à l'avenir. Si votre équipe de maintenance n'a pas de développeur, une option Low-code peut être plus adaptée.</td>
    </tr>
    <tr>
      <td><b>Type de limites de plate-forme appliquées</b></td>
      <td>Déterminez le type de <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm">limite</a> qui s'applique à l'exécution. En concevant vos solutions, réfléchissez attentivement à la façon dont le volume et la fréquence des transactions seront pris en compte dans les limites du gouverneur pour l'approche choisie chaque jour. Calculez le nombre d'exécutions qui auront lieu chaque jour. Assurez-vous que les valeurs calculées respectent les limites associées aux outils que vous avez sélectionnés.</td>
    </tr>
    <tr>
      <td><b>Latence</b></td>
      <td>Déterminez la vitesse à laquelle les résultats du traitement seront disponibles sur la plate-forme. Pour certaines approches, les changements seront presque immédiats, alors que pour d'autres, ils peuvent prendre quelques minutes ou quelques heures.</td>
    </tr>
  </tbody>
</table>

## Cas d'utilisation

Lorsque vous sélectionnez un outil pour le traitement asynchrone, commencez par évaluer les besoins de votre organisation et les ressources disponibles. Votre objectif est de sélectionner le ou les outils qui réduisent les coûts d'implémentation et de maintenance, tout en garantissant l'évolutivité et en limitant la probabilité d'infractions aux limites. Cet objectif dépend des considérations techniques exposées précédemment, ainsi que de la composition de votre équipe.

Prenons l'exemple d'un processus de commande asynchrone dans Salesforce. Lorsqu'une commande est enregistrée, elle déclenche un message à un système de gestion d'entrepôt externe avec des instructions spéciales pour emballer et expédier un article. L'utilisateur qui passe la commande n'a pas besoin d'une réponse immédiate du système de gestion de l'entrepôt. Par conséquent, la demande peut être envoyée de façon asynchrone. Le traitement asynchrone permet à l'utilisateur de poursuivre son travail sans attendre une réponse.

Pour ce cas d'utilisation, vous pouvez envisager d'implémenter avec Apex . Cette approche ne fonctionnera que si vous avez dans votre équipe des développeurs Apex capables de maintenir votre solution pro-code. Sinon, une approche déclarative est plus logique. Notez également que différents ensembles de [limites](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm) s'appliquent à différents outils.

Le tableau ci-dessous répertorie les cas d'utilisation courants dans la colonne la plus à gauche, suivis d'une description. La colonne _Premier choix_ fournit l'approche la plus typique utilisée pour satisfaire un tel cas d'utilisation, ainsi que la justification de l'approche Premier choix. Utilisez-le comme point de départ de votre analyse. L'approche Premier choix peut avoir des limitations qui ne fonctionneront pas pour votre cas d'utilisation.

<table>
  <thead>
    <tr>
      <th>Cas d'utilisation</th>
      <th>Description</th>
      <th>Approche de premier choix</th>
      <th>Justification</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Traitement par lot hautement performant</b></td>
      <td>Toute automatisation qui doit traiter efficacement des milliers ou des millions d'enregistrements</td>
      <td>Batch <b>Apex</b></td>
      <td>Batch Apex fournit des API riches pour interfacer avec la plate-forme et pour la vitesse brute.</td>
    </tr>
    <tr>
      <td><b>Tâche de nettoyage des données</b></td>
      <td>Une tâche exécutée régulièrement, ou à la demande, qui nettoie les données. Par exemple, la déduplication, la vérification de l'adresse ou la consolidation des données.</td>
      <td>Batch <b>Apex</b></td>
      <td>Batch Apex fournit des API riches pour interfacer avec la plate-forme et pour la vitesse brute.</td>
    </tr>
    <tr>
      <td><b>Tâche de cumul nocturne</b></td>
      <td>Tâche qui calcule les données de cumul à la fin d'un jour ouvrable.</td>
      <td>Batch <b>Apex</b></td>
      <td>Batch Apex fournit des API riches pour interfacer avec la plate-forme et pour la vitesse brute.</td>
    </tr>
    <tr>
      <td><b>Logique déclenchée par un enregistrement</b></td>
      <td>Exécutez une logique en réponse à une mise à jour d'enregistrement.</td>
      <td><i>Varie</i></td>
      <td>Consultez notre guide de décision complémentaire, <a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/decision-guides/guide/record-triggered">Automatisation des événements déclenchés par un enregistrement</a>. Il inclut un arbre de décision pour les cas d'utilisation asynchrones, notamment Queueable Apex, Batch Apex, Scheduled Apex, Flux planifié, Flux de chemin asynchrone et Change Data Capture.</td>
    </tr>
    <tr>
      <td><b>Mises à jour en cascade via un graphe d'objets</b></td>
      <td>Permet d'exécuter rapidement l'action d'enregistrement d'un utilisateur, en reportant l'exécution asynchrone des mises à jour en cascade d'autres objets.</td>
      <td>Queueable <b>Apex</b></td>
      <td>Apex Queueable dispose de puissantes fonctionnalités d'enchaînement qui permettent à la logique de diviser une chaîne de mises à jour en une série de transactions asynchrones.</td>
    </tr>
    <tr>
      <td><b>Traitement planifié spécifique à l'enregistrement</b></td>
      <td>Automatisation à une date future et dynamique spécifique à l'enregistrement (par exemple, 3 jours avant une date de fermeture).</td>
      <td><b>Flux</b> avec un parcours planifié</td>
      <td>Les parcours planifiés offrent une force unique à Flux, car la plate-forme gère automatiquement la planification, l'annulation et la replanification de ces parcours si les données de l'enregistrement changent.</td>
    </tr>
    <tr>
      <td><b>Invocation parallèle de plusieurs services externes lents</b></td>
      <td>Lors d'une exécution synchrone, plusieurs services externes sont invoqués en parallèle pour optimiser le temps d'exécution global.</td>
      <td><b>Apex</b> Continuation Callouts</td>
      <td>L'autorisation d'exécution simultanée de plusieurs appels externes lents réduit le temps total nécessaire pour réaliser le travail.</td>
    </tr>
    <tr>
      <td><b>Migration des données d'enregistrements à partir d'un système externe</b></td>
      <td>Déplacez de grandes quantités d'enregistrements vers Salesforce Platform à partir d'un système externe. Un processus unique ou planifié régulièrement.</td>
      <td><b>Bulk</b> <b>API</b></td>
      <td>Il s'agit de l'approche la plus efficace et la plus conviviale pour la migration des données.</td>
    </tr>
    <tr>
      <td><b>Exécution d'une logique supplémentaire sur un système externe</b></td>
      <td>Modèle de notification par oubli d'un système externe d'un événement sur la plate-forme, puis permettant à ce système de traiter l'événement de façon asynchrone.</td>
      <td><b>Événements de plateforme</b> ou <b>Change Data Capture</b></td>
      <td>Un modèle pub-sub fonctionne mieux ici et permet au système externe de traiter l'événement lorsqu'il est prêt. Pour plus d'informations sur ce schéma, consultez <a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/decision-guides/guide/event-driven">Architecture pilotée par les événements</a>.</td>
    </tr>
  </tbody>
</table>

Le tableau Cas d'utilisation indique l'approche la plus adaptée à chaque cas d'utilisation. Cependant, vous devez vérifier si la technologie First Choice répond aux besoins spécifiques de votre cas d'utilisation. Déterminez notamment si l'approche choisie peut respecter les limites de gouvernance de votre org.

Lorsque vous avez identifié une approche candidate pour votre cas d'utilisation, le [guide Asynchronous Processing Basics Guide](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/async-fundamentals) peut vous aider à vérifier entièrement la solution.

## Ressources

Les ressources supplémentaires suivantes peuvent vous aider à prendre des décisions :

- Explorez en profondeur chacune des technologies asynchrones de la plate-forme : [Notions fondamentales du traitement asynchrone](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/async-fundamentals)
- Choisir entre Apex et Flow pour les déclencheurs d'enregistrement : [Automatisation des événements déclenchés par un enregistrement](https://staging.architect.salesforce.com/docs/architect/fr-fr/decision-guides/guide/record-triggered)
- Informations sur les modèles d'intégration asynchrone : [Architecture pilotée par les événements](https://staging.architect.salesforce.com/docs/architect/fr-fr/decision-guides/guide/event-driven)
