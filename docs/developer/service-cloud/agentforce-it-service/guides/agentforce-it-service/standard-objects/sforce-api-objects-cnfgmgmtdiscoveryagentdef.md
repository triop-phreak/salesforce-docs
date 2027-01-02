---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 815acd3c9ad7c5968df64cbeae397e3abf4b1efa491bed34c4f088695e81bca9
title: CnfgMgmtDiscoveryAgentDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-cnfgmgmtdiscoveryagentdef.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-cnfgmgmtdiscoveryagentdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dfe95c3846db03168983d74938b6177f4f3b6b3b61b236bba078631046e153d
products:
  - Agentforce IT Service
---

# CnfgMgmtDiscoveryAgentDef

Represents discovery agents installed on various operating systems. Acts as a parent object that groups agent instances by type and operating system. Captures metadata such as version and upgrade preferences. This object is available in API version 65.0 and later.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### IsAutoUpgradeEnabled

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indiciates whether the discovery agent gets upgraded automatically (true) or not (false).
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Sort
-   **Description**: The name of the configuration management discovery agent definition.

### OperatingSystem

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Specifies the operating system on which the discovery agent is installed.
-   **Possible values**:

    -   `LINUX`—Linux
    -   `MAC_OS`—Mac os
    -   `WINDOWS`—Windows

### OwnerId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: Refers to a unique identifier that designates the user. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### Schedule

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Specifies the date and time when the scan gets executed by the discovery agent.

