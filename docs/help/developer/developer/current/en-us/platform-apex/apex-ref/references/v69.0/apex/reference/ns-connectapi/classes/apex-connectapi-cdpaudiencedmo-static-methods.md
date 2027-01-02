---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 136c123d89c2f412bb32b7a70f55f66ea62e60ed2a5d0a0e86f33e0e5f1a0dad
title: CdpAudienceDMO Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-cdpaudiencedmo-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-cdpaudiencedmo-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 367fdd13bfaa71eae22858eb4bc94391b949b93f0abc10644d1bf6b5585cb8a9
products:
  - Salesforce Platform
---

# CdpAudienceDMO Class

Get activation records from Data 360 Audience Data Model Objects (DMOs).

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CdpAudienceDMO Methods

These methods are for `CdpAudienceDMO`. All methods are static.

-   **[getActivationData(activationId)](#getactivationdataactivationid)**  


    Get a list of all activation records from Audience Data Model Objects (DMOs).


### `getActivationData(activationId)`

Get a list of all activation records from Audience Data Model Objects (DMOs).

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.AudienceDMOCollection getActivationData(String activationId)`



#### Parameters

- _activationId_

    - : Type: String

      The unique identifier (ID) or developer name of a specific activation target.

#### Return Value

Type: [`ConnectApi.AudienceDMOCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-audience-d-m-o-collection.md)

