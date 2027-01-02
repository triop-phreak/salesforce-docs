---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25b55b860f292dfec8f0c756496a9a1f273e935c89360fbb24a9423e7a871fc9
title: Orchestration Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-orchestration-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-orchestration-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 590ffc98d2264032c19eab43d6c0c35c178c23504dc95f37f3da656d4e7f416d
products:
  - Salesforce Platform
---

# Orchestration Class

Get orchestration instances.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Orchestration Methods

These methods are for `Orchestration`. All methods are static.

-   **[getOrchestrationInstance(instanceId)](#getorchestrationinstanceinstanceid)**  


    Get an orchestration instance associated with an orchestration instance ID.

-   **[getOrchestrationInstanceCollection(relatedRecordId)](#getorchestrationinstancecollectionrelatedrecordid)**  


    Get orchestration instances associated with a Salesforce record that’s configured as a context record for orchestration interactive steps.

-   **[getOrchestrationInstanceCollection(relatedRecordId, relatedOrchestrationId)](#getorchestrationinstancecollectionrelatedrecordid-relatedorchestrationid)**  


    Get orchestration instances associated with either a Salesforce record or an orchestration that’s configured as context for orchestration interactive steps.


### `getOrchestrationInstance(instanceId)`

Get an orchestration instance associated with an orchestration instance ID.

#### API Version

63.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrchestrationInstance getOrchestrationInstance(String instanceId)`



#### Parameters

- _instanceId_

    - : Type: String

      The ID of orchestration instance to get details for.

#### Return Value

Type: [`ConnectApi.OrchestrationInstance`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-flow-orchestration-instance.md)

### `getOrchestrationInstanceCollection(relatedRecordId)`

Get orchestration instances associated with a Salesforce record that’s configured as a context record for orchestration interactive steps.

#### API Version

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrchestrationInstanceCollection getOrchestrationInstanceCollection(String relatedRecordId)`



#### Parameters

- _relatedRecordId_

    - : Type: String

      The ID of a record configured as a context record for orchestration interactive steps.

#### Return Value

Type: [`ConnectApi.OrchestrationInstanceCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-flow-orchestration-instance-collection.md)

### `getOrchestrationInstanceCollection(relatedRecordId, relatedOrchestrationId)`

Get orchestration instances associated with either a Salesforce record or an orchestration that’s configured as context for orchestration interactive steps.

#### API Version

66.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrchestrationInstanceCollection getOrchestrationInstanceCollection(String relatedRecordId, String relatedOrchestrationId)`



#### Parameters

- _relatedRecordId_

    - : Type: String

      The ID of a record configured as a context record for orchestration interactive steps. You must specify either _relatedRecordId_ or _relatedOrchestrationId_.

- _relatedOrchestrationId_

    - : Type: String

      The ID of an orchestration configured as context for orchestration interactive steps. You must specify either _relatedRecordId_ or _relatedOrchestrationId_.

#### Return Value

Type: [`ConnectApi.OrchestrationInstanceCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-flow-orchestration-instance-collection.md)

