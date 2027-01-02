---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6ac4d0dd4a27768894664091306052df180af150ba650504aab62ebb4fd6d19
title: BatchableContext Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-database/batchablecontext/apex-interface-database-batchablecontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-database-batchablecontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d7980fc39f219e03f817ef96a0ac6003ab64392f2e495d0928977f71b313600
products:
  - Salesforce Platform
---

# BatchableContext Interface

Represents the parameter type of a batch job method and contains the batch job ID. This interface is implemented internally by Apex.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

**See Also**  


-   [Batchable Interface](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/batchable/apex-interface-database-batchable.md)

## BatchableContext Methods

The following are methods for `BatchableContext`.

-   **[getChildJobId()](#getchildjobid)**  


    Returns the ID of the current batch job chunk that is being processed.

-   **[getJobId()](#getjobid)**  


    Returns the batch job ID.


### getChildJobId()

Returns the ID of the current batch job chunk that is being processed.

#### Signature

`public Id getChildJobId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### getJobId()

Returns the batch job ID.

#### Signature

`public Id getJobId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

