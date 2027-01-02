---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33b3e9a7e02916aae57b1a96bf0c2224ac7f313f96da0aaa7378375780833cd4
title: Application Service
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-application-service.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-application-service.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14222c2a1fb624fdd52d02e0051aa6143f13e9b63c5eb76ea7eb9b10c8545df1
products:
  - Agentforce IT Service
---

# Application Service

Represents an Application Service configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Application.

## Configuration Item Type Definition

|||
|-|-|
|Name|Application Service|
|Developer Name|`SD_ApSe`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Application](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-application.md)|
|Rule Name|Default rule for all Enterprise Services|
|Identifier(s)|Asset Name|

## Attributes

### Server Port

-   **Type**: text
-   **Developer Name**: `SD_SePo`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The port number on which the application service is listening.
-   **Required**: Optional

