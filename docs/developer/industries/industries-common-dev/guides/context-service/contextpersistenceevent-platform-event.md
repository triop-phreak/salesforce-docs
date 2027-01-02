---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28535d83287834760aa425a0781e6c36d1dd54b043b05c6f9994e5f85c2ebe15
title: Context Persistence Platform Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/contextpersistenceevent-platform-event.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/contextpersistenceevent-platform-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8af429c21cd01c77121c4268ce74fc9062d9af8c00e93637cda37e52a4cee963
products:
  - Industry Solutions
---

# Context Persistence Platform Event

Use the ContextPersistence event to notify subscribers after a context persistence event has completed its execution is processed.

| Required Editions                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Available in: Lightning Experience                                                                                                                                                         |
| Available in Salesforce orgs when the admin settings for Context Service and for the product related to the use case are enabled. The Salesforce org must have the ContextService license. |

- **[ContextPersistenceEvent](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-contextpersistenceevent.md)**

  Notifies subscribers when the Context Persistence event, initiated by the Context Persistence API has completed its execution. This event is designed to inform customers/clients about the success or failure of their Context Persistence request. This object is available in API version 59.0 and later.
