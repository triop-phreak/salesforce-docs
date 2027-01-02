---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf0a8a2c62fab12e855f41859c970bd1e07ef7bb6317e30a421ca5e7d9514ffe
title: Chassis Cluster
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-chassis-cluster.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-chassis-cluster.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8aee812e3daa691454a06e489673ab7683037a243162cd373b5c0d74e01473a9
products:
  - Agentforce IT Service
---

# Chassis Cluster

Represents a Chassis Cluster configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Network Device.

## Configuration Item Type Definition

|||
|-|-|
|Name|Chassis Cluster|
|Developer Name|`SD_ChCl`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Network Device](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-network-device.md)|
|Rule Name|Default rule for all Business Continuity Appliances|
|Identifier(s)|MAC address|

## Attributes

### Software Revision

-   **Type**: text
-   **Developer Name**: `SD_SoRe`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The software revision of the Chassis Cluster.
-   **Required**: Optional

