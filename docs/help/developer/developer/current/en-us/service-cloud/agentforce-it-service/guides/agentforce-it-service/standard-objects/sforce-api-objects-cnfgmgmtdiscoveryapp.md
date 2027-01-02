---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8680a7667a6c3c1de2f02e2153f279525042ccc660415fb969e4e9a399e1b1a3
title: CnfgMgmtDiscoveryApp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-cnfgmgmtdiscoveryapp.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-cnfgmgmtdiscoveryapp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 519b1fb36ff6f190f3df562c35ad7d42798a38b23de4c735a4fbe77904fdd249
products:
  - Agentforce IT Service
---

# CnfgMgmtDiscoveryApp

Represents the definition of a discovery application used for agentless discovery. These applications are installed on customer network hosts and are used to scan other devices in the environment.  This object is available in API version 65.0 and later.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`

## Fields

### ApplicationIdentifier

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Unique identifier (UUID) for the discovery application instance.

### ApplicationPublicCert

-   **Type**: textarea
-   **Properties**: Nillable, Update
-   **Description**: Refers to the public key component of a digital certificate used to establish secure communication and authenticate the identity of an application or client interacting with an API.

### ApplicationPublicKey

-   **Type**: string
-   **Properties**: Filter, Sort
-   **Description**: Public key used to encrypt credentials during scans. The related private key is held by the application.

### ClientSecretPath

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Path where the client secret is stored. Client secret is a random, auto-generated token used by the discovery application to request an access token.

### HostIpAddress

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: IP address of the host running this discovery application

### HostName

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Hostname of the server where the discovery application instance is installed.

### InstalledVersionNumber

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Version number of the installed discovery application.

### IsAutoUpgradeEnabled

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the discovery application must be auto-upgraded (true) or not (false).
-   **Default value**: `false`

### IsEnabled

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether an active discovery application instance is enabled (true) or not (false).
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the discovery application instance.

### OwnerId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort, Update
-   **Description**: Refers to a unique identifier that designates the user. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

