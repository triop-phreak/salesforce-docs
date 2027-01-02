---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3331e592c7f9204c3cbe590e0d50eb81dc1a1a193c1c08e9496720826ba6a79a
title: AWS EC2 Instance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-aws-ec2-instance.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws-ec2-instance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4e76f6bac98a558a3c6f504d6444c4b00d5f304d6aa643c0d03c0b0b1800f69
products:
  - Agentforce IT Service
---

# AWS EC2 Instance

Represents an AWS EC2 Instance configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Server.

## Configuration Item Type Definition

|||
|-|-|
|Name|AWS EC2 Instance|
|Developer Name|`SD_AwEcIn`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Server](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-server.md)|
|Rule Name|Default rule for all IOT Sensors|
|Identifier(s)|MAC address|

## Attributes

### AMI Launch Index

-   **Type**: int
-   **Developer Name**: `SD_AmLaIn`
-   **Attribute Set**: [Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-instance-details.md)
-   **Description**: The ami launch index of the AWS EC2 Instance.
-   **Required**: Optional

### EBS Optimized

-   **Type**: boolean
-   **Developer Name**: `SD_EbOp`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: Indicates whether the configuration item is EBS optimized (true) or not (false).
-   **Required**: Optional

### IAM Instance Profile Name

-   **Type**: text
-   **Developer Name**: `SD_IaInPrN`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The iam instance profile name of the AWS EC2 Instance.
-   **Required**: Optional

### Image Id

-   **Type**: text
-   **Developer Name**: `SD_ImId`
-   **Attribute Set**: [Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-instance-details.md)
-   **Description**: The image id of the AWS EC2 Instance.
-   **Required**: Optional

### Instance Id

-   **Type**: text
-   **Developer Name**: `SD_InId1`
-   **Attribute Set**: [Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-instance-details.md)
-   **Description**: The instance id of the AWS EC2 Instance.
-   **Required**: Optional

### Instance Owner

-   **Type**: text
-   **Developer Name**: `SD_InOw`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The instance owner of the AWS EC2 Instance.
-   **Required**: Optional

### Instance State

-   **Type**: text
-   **Developer Name**: `SD_InSt`
-   **Attribute Set**: [Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-instance-details.md)
-   **Description**: The instance state of the AWS EC2 Instance.
-   **Required**: Optional

### Instance tenancy

-   **Type**: text
-   **Developer Name**: `SD_InTe`
-   **Attribute Set**: [Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-instance-details.md)
-   **Description**: The instance tenancy of the AWS EC2 Instance.
-   **Required**: Optional

### Instance Type

-   **Type**: text
-   **Developer Name**: `SD_InTy`
-   **Attribute Set**: [Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-instance-details.md)
-   **Description**: The instance type of the AWS EC2 Instance.
-   **Required**: Optional

### Key Name

-   **Type**: text
-   **Developer Name**: `SD_KeNa`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The key name of the AWS EC2 Instance.
-   **Required**: Optional

### Launch Time

-   **Type**: text
-   **Developer Name**: `SD_LaTi`
-   **Attribute Set**: [Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-instance-details.md)
-   **Description**: The launch time of the AWS EC2 Instance.
-   **Required**: Optional

### OS Domain

-   **Type**: text
-   **Developer Name**: `SD_OsDo`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os domain of the AWS EC2 Instance.
-   **Required**: Optional

### OS Serial Number

-   **Type**: text
-   **Developer Name**: `SD_OsSeNu`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os serial number of the AWS EC2 Instance.
-   **Required**: Optional

### OS Type

-   **Type**: text
-   **Developer Name**: `SD_OsTy`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os type of the AWS EC2 Instance.
-   **Required**: Optional

### OS Vendor

-   **Type**: text
-   **Developer Name**: `SD_OsVe`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os vendor of the AWS EC2 Instance.
-   **Required**: Optional

### Platform

-   **Type**: text
-   **Developer Name**: `SD_Pl`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The platform of the AWS EC2 Instance.
-   **Required**: Optional

### Private DNS Name

-   **Type**: text
-   **Developer Name**: `SD_PrDnNa`
-   **Attribute Set**: [Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-instance-details.md)
-   **Description**: The private dns name of the AWS EC2 Instance.
-   **Required**: Optional

### Private IP Address

-   **Type**: text
-   **Developer Name**: `SD_PrIpAd`
-   **Attribute Set**: [Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-instance-details.md)
-   **Description**: The private ip address of the AWS EC2 Instance.
-   **Required**: Optional

### Public DNS Name

-   **Type**: text
-   **Developer Name**: `SD_PuDnNa`
-   **Attribute Set**: [Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-instance-details.md)
-   **Description**: The public dns name of the AWS EC2 Instance.
-   **Required**: Optional

### Public IP Address

-   **Type**: text
-   **Developer Name**: `SD_PuIpAd`
-   **Attribute Set**: [Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-instance-details.md)
-   **Description**: The public ip address of the AWS EC2 Instance.
-   **Required**: Optional

### Root Device Name

-   **Type**: text
-   **Developer Name**: `SD_RoDeNa`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The root device name of the AWS EC2 Instance.
-   **Required**: Optional

### Root Device Type

-   **Type**: text
-   **Developer Name**: `SD_RoDeTy`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The root device type of the AWS EC2 Instance.
-   **Required**: Optional

### Virtualization type

-   **Type**: text
-   **Developer Name**: `SD_ViTy`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The virtualization type of the AWS EC2 Instance.
-   **Required**: Optional

### Volume Id

-   **Type**: text
-   **Developer Name**: `SD_VoId`
-   **Attribute Set**: [Volume Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-volume-details.md)
-   **Description**: The volume id of the AWS EC2 Instance.
-   **Required**: Optional

### Zone Name

-   **Type**: text
-   **Developer Name**: `SD_ZoNa`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The zone name of the AWS EC2 Instance.
-   **Required**: Optional

