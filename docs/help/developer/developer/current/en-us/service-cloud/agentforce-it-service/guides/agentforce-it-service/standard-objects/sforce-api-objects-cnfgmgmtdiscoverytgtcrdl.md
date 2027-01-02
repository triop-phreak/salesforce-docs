---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d99c339817ef44bd805c7e86c2b484a1336c5e9c69dc5f73db264c4d1adde72
title: CnfgMgmtDiscoveryTgtCrdl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-cnfgmgmtdiscoverytgtcrdl.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-cnfgmgmtdiscoverytgtcrdl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a30030d0c953d35c73d5b2f93782306285f3383b69badd2f53fbe445cf333b3
products:
  - Agentforce IT Service
---

# CnfgMgmtDiscoveryTgtCrdl

Represents the credentials associated with a specific discovery target. Credentials are used to authenticate and execute commands during the scan. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CnfgMgmtCredentialId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the credential used to authenticate against the associated discovery target. This field is a relationship field.
-   **Relationship Name**: CnfgMgmtCredential
-   **Refers To**: CnfgMgmtCredential

### CnfgMgmtDiscoveryTargetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the discovery target associated with this credential. This field is a relationship field.
-   **Relationship Name**: CnfgMgmtDiscoveryTarget
-   **Relationship Type**: Master-detail
-   **Refers To**: CnfgMgmtDiscoveryTarget (the master object)

### CredentialSequence

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The sequence in which the credentials are applied while running discovery on discovery app.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Specifies the date an object was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Specifies the date an object was last viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the discovery target credential.

