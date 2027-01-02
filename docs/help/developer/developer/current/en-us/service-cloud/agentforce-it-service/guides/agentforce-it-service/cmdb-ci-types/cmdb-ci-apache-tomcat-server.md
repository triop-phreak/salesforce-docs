---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14d313463f7a98ea733b234988e27d0e269f7021ea8a361eecf8506280e4713f
title: Apache Tomcat Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-apache-tomcat-server.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-apache-tomcat-server.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b6d46c6a6478fc7e20d0f0302ca801d8a6bedb547c49db617f6092a53baa869
products:
  - Agentforce IT Service
---

# Apache Tomcat Server

Represents an Apache Tomcat Server configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Application Service.

## Configuration Item Type Definition

|||
|-|-|
|Name|Apache Tomcat Server|
|Developer Name|`SD_ApToSe`|
|Component|No|
|End User Compute/Unmetered|Yes (tracked for license compliance)|
|Parent|[Application Service](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-application-service.md)|
|Rule Name|Default rule for all Cisco Systems Content Engines|
|Identifier(s)|MAC address|

## Attributes

### Process Name

-   **Type**: text
-   **Developer Name**: `SD_PrNa`
-   **Attribute Set**: [Process Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-process-details.md)
-   **Description**: The name of the process running the Apache Tomcat Server.
-   **Required**: Optional

### Product Version

-   **Type**: text
-   **Developer Name**: `SD_PrVe1`
-   **Attribute Set**: [Software Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-software-instance-details.md)
-   **Description**: The version of the Apache Tomcat Server product.
-   **Required**: Required

### Type

-   **Type**: text
-   **Developer Name**: `SD_Ty`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The type classification of the Apache Tomcat Server.
-   **Required**: Optional

