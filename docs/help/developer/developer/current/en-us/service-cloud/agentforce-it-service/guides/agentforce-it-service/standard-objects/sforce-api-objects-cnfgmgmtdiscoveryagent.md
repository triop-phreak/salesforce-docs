---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de9c4de4e147f3266718d668fc359f4b8d4a41bb1fd1befbda5f291cb83190b0
title: CnfgMgmtDiscoveryAgent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-cnfgmgmtdiscoveryagent.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-cnfgmgmtdiscoveryagent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4878d37065e4463bba0993cd6fca6b26fabb80b602f859adb8a564921339e4f9
products:
  - Agentforce IT Service
---

# CnfgMgmtDiscoveryAgent

Represents an installed discovery agent on a system. Serves as a child object of Discovery Agent and tracks individual agent instances across the environment. This object is available in API version 65.0 and later.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### AgentIdentifier

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Specifies the unique identifier (UUID) for the discovery agent instance.

### CnfgMgmtDiscoveryAgentDefId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Specifies the unique identifier (UUID) for the discovery agent. This field is a relationship field.
-   **Relationship Name**: CnfgMgmtDiscoveryAgentDef
-   **Refers To**: CnfgMgmtDiscoveryAgentDef

### CnfgMgmtDiscoveryAppId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Specifies the unique identifier (UUID) for the discovery application instance. This field is a relationship field.
-   **Relationship Name**: CnfgMgmtDiscoveryApp
-   **Refers To**: CnfgMgmtDiscoveryApp

### HostIpAddress

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Specifies the IP address of the host running the discovery agent.

### HostName

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Specifies the hostname of the server where the discovery agent instance is installed.

### InstalledVersionNumber

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Specifies the version number of the installed discovery agent.

### Name

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Sort
-   **Description**: Name of the discovery agent.

### OwnerId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: Refers to a unique identifier that designates the user. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

