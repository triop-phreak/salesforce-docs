---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38aa02aeaede826bf92278d74a09cac735f152ed5afa3583d03ec5536eb743e5
title: AWS VPC
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-aws-vpc.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws-vpc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c2a997b66f01970d1ca3d1fb47e94ef5949f3d598ec3511020887f362da8929
products:
  - Agentforce IT Service
---

# AWS VPC

Represents an AWS VPC configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of AWS.

## Configuration Item Type Definition

|||
|-|-|
|Name|AWS VPC|
|Developer Name|`SD_AwVp`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[AWS](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws.md)|
|Rule Name|Default rule for all Firewalls|
|Identifier(s)|MAC address|

## Attributes

### DHCP options ID

-   **Type**: text
-   **Developer Name**: `SD_DhOpId`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The dhcp options id of the AWS VPC.
-   **Required**: Optional

### Instance tenancy

-   **Type**: text
-   **Developer Name**: `SD_InTe`
-   **Attribute Set**: [Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-instance-details.md)
-   **Description**: The instance tenancy of the AWS VPC.
-   **Required**: Optional

### Network ACL ID

-   **Type**: text
-   **Developer Name**: `SD_NeAcId`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The network acl id of the AWS VPC.
-   **Required**: Optional

### VPC State

-   **Type**: text
-   **Developer Name**: `SD_VpSt`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The vpc state of the AWS VPC.
-   **Required**: Optional

