---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b67c3093fdb5930df5bedf6dfe64113acea6c2f162012548824e0511b9810e6
title: AWS AMI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-aws-ami.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws-ami.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd028e081bf83184e653bda746469b7c5153698afa708d6b09e00d5a42401fb1
products:
  - Agentforce IT Service
---

# AWS AMI

Represents an AWS AMI (Amazon Machine Image) configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of AWS.

## Configuration Item Type Definition

|||
|-|-|
|Name|AWS AMI|
|Developer Name|`SD_AwAm`|
|Component|No|
|End User Compute/Unmetered|NA|
|Parent|[Network Device](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-network-device.md)|
|Rule Name|Default rule for all Access Concentrators|
|Identifier(s)|MAC address|

## Attributes

### AMI Name

-   **Type**: text
-   **Developer Name**: `SD_AmNa`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The name of the Amazon Machine Image.
-   **Required**: Optional

### AMI State

-   **Type**: text
-   **Developer Name**: `SD_AmSt`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The current state of the AMI. For example, available, pending, and failed.
-   **Required**: Optional

### Image Id

-   **Type**: text
-   **Developer Name**: `SD_ImId`
-   **Attribute Set**: [Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-instance-details.md)
-   **Description**: The unique identifier for the AMI. For example, ami-0abcdef1234567890.
-   **Required**: Optional

### Image Location

-   **Type**: text
-   **Developer Name**: `SD_ImLo`
-   **Attribute Set**: [Image Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-image-details.md)
-   **Description**: The location path of the AMI in S3.
-   **Required**: Optional

### Image Type

-   **Type**: text
-   **Developer Name**: `SD_ImTy`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The type of image. For example, machine, kernel, and ramdisk.
-   **Required**: Optional

### Is Public

-   **Type**: boolean
-   **Developer Name**: `SD_IsPu`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: Indicates whether the configuration item is public (true) or not (false).
-   **Required**: Optional

### Root Device Type

-   **Type**: text
-   **Developer Name**: `SD_RoDeTy`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The type of root device. For example, ebs and instance-store.
-   **Required**: Optional

### Virtualization type

-   **Type**: text
-   **Developer Name**: `SD_ViTy`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The virtualization type of the AMI. For example, hvm and paravirtual.
-   **Required**: Optional

