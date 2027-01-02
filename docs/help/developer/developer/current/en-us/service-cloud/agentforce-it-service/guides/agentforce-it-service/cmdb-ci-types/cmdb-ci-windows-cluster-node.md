---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5ef41e004d69f440f56c16c0b797aa7e04dd0c400e7146ecd7e82611f69e07a
title: Windows Cluster Node
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-windows-cluster-node.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-windows-cluster-node.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa495e2893a0224c8491a5b00cea6510c19977590f3494f68ee4398e81bf84fc
products:
  - Agentforce IT Service
---

# Windows Cluster Node

Represents a Windows Cluster Node configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Windows Cluster.

## Configuration Item Type Definition

|||
|-|-|
|Name|Windows Cluster Node|
|Developer Name|`SD_WiClNo`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Windows Cluster](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-windows-cluster.md)|
|Rule Name|Default rule for all ContentEngine|
|Identifier(s)|MAC address|

## Attributes

### Node Name

-   **Type**: text
-   **Developer Name**: `SD_NoNa`
-   **Attribute Set**: [Software Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-software-instance-details.md)
-   **Description**: The node name of the Windows Cluster Node.
-   **Required**: Optional

### Node state

-   **Type**: text
-   **Developer Name**: `SD_NoSt`
-   **Attribute Set**: [Windows Cluster Node Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-windows-cluster-node-details.md)
-   **Description**: The node state of the Windows Cluster Node.
-   **Required**: Optional

### Virtual IP Addresses

-   **Type**: text
-   **Developer Name**: `SD_ViIpAd`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The virtual ip addresses of the Windows Cluster Node.
-   **Required**: Optional

