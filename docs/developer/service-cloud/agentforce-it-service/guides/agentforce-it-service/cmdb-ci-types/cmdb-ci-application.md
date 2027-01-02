---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21d7a621411a18a846c4c21b53fa7ac6065bdf971fdaf7a312fa068fac267196
title: Application
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-application.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-application.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbbdc2b1d3f10d5d8c2d35bc8be964ee2641bb6d47966197da2812027843e0a3
products:
  - Agentforce IT Service
---

# Application

Represents an Application configuration item in the Configuration Management Database (CMDB).

## Configuration Item Type Definition

|||
|-|-|
|Name|Application|
|Developer Name|`SD_Appxx`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Base](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-base.md)|
|Rule Name|Default rule for all Network Servers|
|Identifier(s)|MAC address|

## Attributes

### Application Name

-   **Type**: text
-   **Developer Name**: `SD_ApNa`
-   **Attribute Set**: [Application Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-application-details.md)
-   **Description**: The application name of the Application.
-   **Required**: Optional

### Host Name

-   **Type**: text
-   **Developer Name**: `SD_HoNa`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The host name of the Application.
-   **Required**: Optional

### Local FQDN

-   **Type**: text
-   **Developer Name**: `SD_LoFq`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The local fqdn of the Application.
-   **Required**: Optional

### Server IP Address

-   **Type**: text
-   **Developer Name**: `SD_SeIpAd`
-   **Attribute Set**: [Application Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-application-details.md)
-   **Description**: The server ip address of the Application.
-   **Required**: Optional

### Uptime

-   **Type**: text
-   **Developer Name**: `SD_Up`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The uptime of the Application.
-   **Required**: Optional

### UUID

-   **Type**: text
-   **Developer Name**: `SD_Uu`
-   **Attribute Set**: [Virtual Machine Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-virtual-machine-details.md)
-   **Description**: The uuid of the Application.
-   **Required**: Optional

