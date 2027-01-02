---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea79f99a98c6c0bdfad79c3fe9dbc9e405a03f285578e8efb35ae3d543f7cb72
title: Apache Web Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-apache-web-server.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-apache-web-server.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 556eb4c4b9f9176b7feee67d11acf5063e61c88516595fa4d337d901168af5d0
products:
  - Agentforce IT Service
---

# Apache Web Server

Represents an Apache Web Server configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Application Service.

## Configuration Item Type Definition

|||
|-|-|
|Name|Apache Web Server|
|Developer Name|`SD_ApWeSe`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Application Service](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-application-service.md)|
|Rule Name|Default rule for all Cisco Systems Global Site Selectors|
|Identifier(s)|MAC address|

## Attributes

### Process Name

-   **Type**: text
-   **Developer Name**: `SD_PrNa`
-   **Attribute Set**: [Process Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-process-details.md)
-   **Description**: The name of the process running the Apache Web Server.
-   **Required**: Optional

### Type

-   **Type**: text
-   **Developer Name**: `SD_Ty`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The type classification of the Apache Web Server.
-   **Required**: Optional

