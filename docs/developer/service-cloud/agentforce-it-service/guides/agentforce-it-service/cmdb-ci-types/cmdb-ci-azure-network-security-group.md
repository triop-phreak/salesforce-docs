---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ff9f88cd1284c8f99e52480e5e89f08fdf7210fad3671410cda6e7a6be98b49
title: Azure Network Security Group
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-azure-network-security-group.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-azure-network-security-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b935b943d91115d78ad1a2325cd00879b5116041f9ba5a2b84a6935f4d91c79
products:
  - Agentforce IT Service
---

# Azure Network Security Group

Represents an Azure Network Security Group configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Azure.

## Configuration Item Type Definition

|||
|-|-|
|Name|Azure Network Security Group|
|Developer Name|`SD_AzNeSeG`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Azure](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-azure.md)|
|Rule Name|Default rule for all Network Appliances|
|Identifier(s)|MAC address|

## Attributes

### Device Location

-   **Type**: text
-   **Developer Name**: `SD_DeLo`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The device location of the Azure Network Security Group.
-   **Required**: Optional

