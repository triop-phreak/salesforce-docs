---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51c731d9953738d8a004bd39e7a4ecabe76accb7e931eeff26e41e1dc90769b4
title: AWS Nat Gateways
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-aws-nat-gateways.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws-nat-gateways.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1865bbf0701316f82423df8974617aa8e8751a5aafaae1a689834b867244bb8
products:
  - Agentforce IT Service
---

# AWS Nat Gateways

Represents an AWS Nat Gateways configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of AWS.

## Configuration Item Type Definition

|||
|-|-|
|Name|AWS Nat Gateways|
|Developer Name|`SD_AwNaGa`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[AWS](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws.md)|
|Rule Name|Default rule for all UPS|
|Identifier(s)|MAC address|

## Attributes

### NAT Gateway ID

-   **Type**: text
-   **Developer Name**: `SD_NaGaId`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The nat gateway id of the AWS Nat Gateways.
-   **Required**: Optional

### Network Interface Name

-   **Type**: text
-   **Developer Name**: `SD_NeInNa`
-   **Attribute Set**: [Network Interface Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-network-interface-details.md)
-   **Description**: The network interface name of the AWS Nat Gateways.
-   **Required**: Required

### Private IP Address

-   **Type**: text
-   **Developer Name**: `SD_PrIpAd`
-   **Attribute Set**: [Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-instance-details.md)
-   **Description**: The private ip address of the AWS Nat Gateways.
-   **Required**: Optional

