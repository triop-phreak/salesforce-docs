---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f17c2c5b6aedf6c259f41ad89ed8261daca4e519a2b807cff64c6d20ae3968bb
title: TxnSecurity Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-txnsecurity/apex-namespace-txnsecurity.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-txnsecurity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfdd8d95a2c34c401c7984c97153b4c18c8fc330929678c308d8a1a9220fc412
products:
  - Salesforce Platform
---

# TxnSecurity Namespace

The `TxnSecurity` namespace provides an interface used for transaction security.

The following is the interface and its supporting class in the `TxnSecurity` namespace.

-   **[Event Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-txnsecurity/event/apex-class-txnsecurity-event.md#event-class)**  


    Contains event information that the `evaluate` method uses to evaluate a transaction security policy.

-   **[EventCondition Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-txnsecurity/eventcondition/apex-interface-txnsecurity-eventcondition.md#eventcondition-interface)**  


    Allows an implementing class to specify whether to take action when certain events occur based on a transaction security policy. This interface is only used for Apex policies created in Real-Time Event Monitoring.

-   **[AsyncCondition Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-txnsecurity/asynccondition/apex-interface-txnsecurity-asynccondition-interface.md#asynccondition-interface)**  


    Allows an implementing class to make asynchronous Apex calls. This interface is used only for transaction security Apex policies created in Real-Time Event Monitoring.

-   **[PolicyCondition Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-txnsecurity/policycondition/apex-interface-txnsecurity-policycondition.md#policycondition-interface)**  


    Apex interface that allows an implementing class to specify actions to take when certain events occur based on a transaction security policy.


