---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43633262cbf5b334a92e3b6c2c5bf6bd63b2be8c92b002de5183763af044a654
title: Asset Primary Information
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attribute-set-asset-primary-information.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d4ed980a4e8396259b7d543dac591230fd9751b6934d9ce2fffb51ed86e390b
products:
  - Agentforce IT Service
---

# Asset Primary Information

Represents the Asset Primary Information attribute set in the Configuration Management Database (CMDB). This attribute set groups related attributes for configuration items.

## Configuration Item Attribute Set Definition

|||
|-|-|
|Display Name|Asset Primary Information|
|Developer Name|`SD_AsPrIn`|
|Master Label|Asset_Primary_Information|

## Attributes

### Action

-   **Type**: text
-   **Developer Name**: `SD_Ac`
-   **Description**: Describes the Action for configuration items.
-   **Required**: Optional

### Active

-   **Type**: boolean
-   **Developer Name**: `SD_Ac1`
-   **Description**: Indicates whether the configuration item is active (`true`) or not (`false`).
-   **Required**: Optional

### AMI Name

-   **Type**: text
-   **Developer Name**: `SD_AmNa`
-   **Description**: Describes the AMI Name for configuration items.
-   **Required**: Optional

### AMI State

-   **Type**: text
-   **Developer Name**: `SD_AmSt`
-   **Description**: Describes the AMI State for configuration items.
-   **Required**: Optional

### Approval State

-   **Type**: text
-   **Developer Name**: `SD_ApSt`
-   **Description**: Describes the approval state for configuration items. Possible values are `Approved`, `Awaiting Approval`, or `Rejected`.
-   **Required**: Optional

### Asset ID

-   **Type**: text
-   **Developer Name**: `SD_AsId`
-   **Description**: Describes the Asset ID for configuration items.
-   **Required**: Optional

### Asset Name

-   **Type**: text
-   **Developer Name**: `SD_AsNa`
-   **Description**: Describes the Asset Name for configuration items.
-   **Required**: Required

### Auto Scaling Group ARN

-   **Type**: text
-   **Developer Name**: `SD_AuScGrA`
-   **Description**: Describes the Auto Scaling Group ARN for configuration items.
-   **Required**: Optional

### Auto Scaling Group Name

-   **Type**: text
-   **Developer Name**: `SD_AuScGrN`
-   **Description**: Describes the Auto Scaling Group Name for configuration items.
-   **Required**: Optional

### Availability Zone

-   **Type**: text
-   **Developer Name**: `SD_AvZo`
-   **Description**: Describes the Availability Zone for configuration items.
-   **Required**: Optional

### AWS DB Cluster ARN

-   **Type**: text
-   **Developer Name**: `SD_AwDbClA`
-   **Description**: Describes the AWS DB Cluster ARN for configuration items.
-   **Required**: Optional

### AWS Listener Rule ARN

-   **Type**: text
-   **Developer Name**: `SD_AwLiRuA`
-   **Description**: Describes the AWS Listener Rule ARN for configuration items.
-   **Required**: Optional

### AWS Load Balancer Name

-   **Type**: text
-   **Developer Name**: `SD_AwLoBaN`
-   **Description**: Describes the AWS Load Balancer Name for configuration items.
-   **Required**: Optional

### AWS RDS ARN

-   **Type**: text
-   **Developer Name**: `SD_AwRdAr`
-   **Description**: Describes the AWS RDS ARN for configuration items.
-   **Required**: Optional

### Business Criticality

-   **Type**: text
-   **Developer Name**: `SD_BuCr`
-   **Description**: Describes the Business Criticality for configuration items. Possible values are `High`, `Low`, or `Medium`.
-   **Required**: Optional

### Canonical Hosted Zone Name

-   **Type**: text
-   **Developer Name**: `SD_CaHoZoN`
-   **Description**: Describes the Canonical Hosted Zone Name for configuration items.
-   **Required**: Optional

### Canonical Hosted Zone Name ID

-   **Type**: text
-   **Developer Name**: `SD_CaHoZo1`
-   **Description**: Describes the Canonical Hosted Zone Name ID for configuration items.
-   **Required**: Optional

### Chassis Cluster IP Address

-   **Type**: text
-   **Developer Name**: `SD_ChClIpA`
-   **Description**: Describes the Chassis Cluster IP Address for configuration items.
-   **Required**: Optional

### CI Location

-   **Type**: text
-   **Developer Name**: `SD_CiLo`
-   **Description**: Describes the CI Location for configuration items.
-   **Required**: Optional

### CI Owner

-   **Type**: text
-   **Developer Name**: `SD_CiOw`
-   **Description**: Describes the CI Owner for configuration items.
-   **Required**: Optional

### CI Owner Group

-   **Type**: text
-   **Developer Name**: `SD_CiOwGr`
-   **Description**: Describes the CI Owner Group for configuration items.
-   **Required**: Optional

### CIDR block

-   **Type**: text
-   **Developer Name**: `SD_CiBl`
-   **Description**: Describes the CIDR block for configuration items.
-   **Required**: Optional

### Company

-   **Type**: text
-   **Developer Name**: `SD_Co`
-   **Description**: Describes the Company for configuration items.
-   **Required**: Optional

### Condition

-   **Type**: text
-   **Developer Name**: `SD_Co2`
-   **Description**: Describes the condition for configuration items. Possible values are `At Risk`, `Critical`, or `Normal`.
-   **Required**: Optional

### Contracts

-   **Type**: text
-   **Developer Name**: `SD_Co1`
-   **Description**: Describes the Contracts for configuration items.
-   **Required**: Optional

### Created Time

-   **Type**: date
-   **Developer Name**: `SD_CrTi`
-   **Description**: Describes the Created Time for configuration items.
-   **Required**: Optional

### Database Name

-   **Type**: text
-   **Developer Name**: `SD_DaNa`
-   **Description**: Describes the Database Name for configuration items.
-   **Required**: Optional

### DB Cluster Resource ID

-   **Type**: text
-   **Developer Name**: `SD_DbClReI`
-   **Description**: Describes the DB Cluster Resource ID for configuration items.
-   **Required**: Optional

### DB Instance Class

-   **Type**: text
-   **Developer Name**: `SD_DbInCl`
-   **Description**: Describes the DB Instance Class for configuration items.
-   **Required**: Optional

### DB Resource ID

-   **Type**: text
-   **Developer Name**: `SD_DbReId`
-   **Description**: Describes the DB Resource ID for configuration items.
-   **Required**: Optional

### Default

-   **Type**: boolean
-   **Developer Name**: `SD_De2`
-   **Description**: Indicates whether the configuration item is the default (true) or not (false).
-   **Required**: Optional

### Default Pool

-   **Type**: text
-   **Developer Name**: `SD_DePo`
-   **Description**: Describes the Default Pool for configuration items.
-   **Required**: Optional

### Deployment Id

-   **Type**: text
-   **Developer Name**: `SD_DeId1`
-   **Description**: Describes the Deployment Id for configuration items.
-   **Required**: Optional

### Deployment Label

-   **Type**: text
-   **Developer Name**: `SD_DeLa`
-   **Description**: Describes the Deployment Label for configuration items.
-   **Required**: Optional

### Deployment Name

-   **Type**: text
-   **Developer Name**: `SD_DeNa1`
-   **Description**: Describes the Deployment Name for configuration items.
-   **Required**: Optional

### Description

-   **Type**: text
-   **Developer Name**: `SD_De`
-   **Description**: Describes the Description for configuration items.
-   **Required**: Optional

### Desired Capacity

-   **Type**: text
-   **Developer Name**: `SD_DeCa`
-   **Description**: Describes the Desired Capacity for configuration items.
-   **Required**: Optional

### Destination

-   **Type**: text
-   **Developer Name**: `SD_De1`
-   **Description**: Describes the Destination for configuration items.
-   **Required**: Optional

### Destination Address

-   **Type**: text
-   **Developer Name**: `SD_DeAd`
-   **Description**: Describes the Destination Address for configuration items.
-   **Required**: Optional

### DHCP options ID

-   **Type**: text
-   **Developer Name**: `SD_DhOpId`
-   **Description**: Describes the DHCP options ID for configuration items.
-   **Required**: Optional

### Earliest Restorable Time

-   **Type**: text
-   **Developer Name**: `SD_EaReTi`
-   **Description**: Describes the Earliest Restorable Time for configuration items.
-   **Required**: Optional

### EBS Optimized

-   **Type**: boolean
-   **Developer Name**: `SD_EbOp`
-   **Description**: Indicates whether the configuration item is EBS optimized (true) or not (false).
-   **Required**: Optional

### Group Name

-   **Type**: text
-   **Developer Name**: `SD_GrNa`
-   **Description**: Describes the Group Name for configuration items.
-   **Required**: Optional

### Host Name

-   **Type**: text
-   **Developer Name**: `SD_HoNa`
-   **Description**: Describes the Host Name for configuration items.
-   **Required**: Optional

### Hosted Zone Id

-   **Type**: text
-   **Developer Name**: `SD_HoZoId`
-   **Description**: Describes the Hosted Zone Id for configuration items.
-   **Required**: Optional

### IAM Instance Profile Name

-   **Type**: text
-   **Developer Name**: `SD_IaInPrN`
-   **Description**: Describes the IAM Instance Profile Name for configuration items.
-   **Required**: Optional

### Image Type

-   **Type**: text
-   **Developer Name**: `SD_ImTy`
-   **Description**: Describes the Image Type for configuration items.
-   **Required**: Optional

### IMEI Number

-   **Type**: text
-   **Developer Name**: `SD_ImNu`
-   **Description**: Describes the IMEI Number for configuration items.
-   **Required**: Optional

### Instance Owner

-   **Type**: text
-   **Developer Name**: `SD_InOw`
-   **Description**: Describes the Instance Owner for configuration items.
-   **Required**: Optional

### Internet Gateway Id

-   **Type**: text
-   **Developer Name**: `SD_InGaId`
-   **Description**: Describes the Internet Gateway Id for configuration items.
-   **Required**: Optional

### Is Public

-   **Type**: boolean
-   **Developer Name**: `SD_IsPu`
-   **Description**: Indicates whether the configuration item is public (true) or not (false).
-   **Required**: Optional

### Item Count

-   **Type**: text
-   **Developer Name**: `SD_ItCo`
-   **Description**: Describes the Item Count for configuration items.
-   **Required**: Optional

### Kernel ID

-   **Type**: text
-   **Developer Name**: `SD_KeId`
-   **Description**: Describes the Kernel ID for configuration items.
-   **Required**: Optional

### Key Name

-   **Type**: text
-   **Developer Name**: `SD_KeNa`
-   **Description**: Describes the Key Name for configuration items.
-   **Required**: Optional

### Key Type

-   **Type**: text
-   **Developer Name**: `SD_KeTy`
-   **Description**: Describes the Key Type for configuration items.
-   **Required**: Optional

### Last Discovered On

-   **Type**: date
-   **Developer Name**: `SD_LaScOn`
-   **Description**: Describes the Last Discovered On for configuration items.
-   **Required**: Optional

### Latest Stream ARN

-   **Type**: text
-   **Developer Name**: `SD_LaStAr`
-   **Description**: Describes the Latest Stream ARN for configuration items.
-   **Required**: Optional

### Latest Stream Label

-   **Type**: text
-   **Developer Name**: `SD_LaStLa`
-   **Description**: Describes the Latest Stream Label for configuration items.
-   **Required**: Optional

### Launch Template ARN

-   **Type**: text
-   **Developer Name**: `SD_LaTeAr`
-   **Description**: Describes the Launch Template ARN for configuration items.
-   **Required**: Optional

### Launch Template Name

-   **Type**: text
-   **Developer Name**: `SD_LaTeNa`
-   **Description**: Describes the Launch Template Name for configuration items.
-   **Required**: Optional

### Listener ARN

-   **Type**: text
-   **Developer Name**: `SD_LiAr`
-   **Description**: Describes the Listener ARN for configuration items.
-   **Required**: Optional

### Load Balancer ARN

-   **Type**: text
-   **Developer Name**: `SD_LoBaAr`
-   **Description**: Describes the Load Balancer ARN for configuration items.
-   **Required**: Optional

### Load Balancer Instance Count

-   **Type**: int
-   **Developer Name**: `SD_LoBaInC`
-   **Description**: Describes the Load Balancer Instance Count for configuration items.
-   **Required**: Optional

### Load Balancer Port

-   **Type**: text
-   **Developer Name**: `SD_LoBaPo`
-   **Description**: Describes the Load Balancer Port for configuration items.
-   **Required**: Optional

### Load Balancer State

-   **Type**: text
-   **Developer Name**: `SD_LoBaSt`
-   **Description**: Describes the Load Balancer State for configuration items.
-   **Required**: Optional

### Load Balancing Method

-   **Type**: text
-   **Developer Name**: `SD_LoBaMe`
-   **Description**: Describes the Load Balancing Method for configuration items.
-   **Required**: Optional

### Local FQDN

-   **Type**: text
-   **Developer Name**: `SD_LoFq`
-   **Description**: Describes the Local FQDN for configuration items.
-   **Required**: Optional

### Manufacturer

-   **Type**: text
-   **Developer Name**: `SD_Ma`
-   **Description**: Describes the Manufacturer for configuration items.
-   **Required**: Optional

### Model Number

-   **Type**: text
-   **Developer Name**: `SD_MoNu`
-   **Description**: Describes the Model Number for configuration items.
-   **Required**: Optional

### Monitor State

-   **Type**: text
-   **Developer Name**: `SD_MoSt`
-   **Description**: Describes the Monitor State for configuration items.
-   **Required**: Optional

### Name Space

-   **Type**: text
-   **Developer Name**: `SD_NaSp`
-   **Description**: Describes the Name Space for configuration items.
-   **Required**: Optional

### NAT Gateway ID

-   **Type**: text
-   **Developer Name**: `SD_NaGaId`
-   **Description**: Describes the NAT Gateway ID for configuration items.
-   **Required**: Optional

### Network ACL ID

-   **Type**: text
-   **Developer Name**: `SD_NeAcId`
-   **Description**: Describes the Network ACL ID for configuration items.
-   **Required**: Optional

### Owner Id

-   **Type**: text
-   **Developer Name**: `SD_OwId`
-   **Description**: Describes the Owner Id for configuration items.
-   **Required**: Optional

### Placement Group

-   **Type**: text
-   **Developer Name**: `SD_PlGr`
-   **Description**: Describes the Placement Group for configuration items.
-   **Required**: Optional

### Platform

-   **Type**: text
-   **Developer Name**: `SD_Pl`
-   **Description**: Describes the Platform for configuration items.
-   **Required**: Optional

### Pool Monitor

-   **Type**: text
-   **Developer Name**: `SD_PoMo`
-   **Description**: Describes the Pool Monitor for configuration items.
-   **Required**: Optional

### Progress

-   **Type**: text
-   **Developer Name**: `SD_Pr`
-   **Description**: Describes the Progress for configuration items.
-   **Required**: Optional

### Read Capacity

-   **Type**: text
-   **Developer Name**: `SD_ReCa`
-   **Description**: Describes the Read Capacity for configuration items.
-   **Required**: Optional

### Reader EndPoint

-   **Type**: text
-   **Developer Name**: `SD_ReEn`
-   **Description**: Describes the Reader EndPoint for configuration items.
-   **Required**: Optional

### Region

-   **Type**: text
-   **Developer Name**: `SD_Re`
-   **Description**: Describes the Region for configuration items.
-   **Required**: Optional

### Resource Group

-   **Type**: text
-   **Developer Name**: `SD_ReGr`
-   **Description**: Describes the Resource Group for configuration items.
-   **Required**: Optional

### Root Device Name

-   **Type**: text
-   **Developer Name**: `SD_RoDeNa`
-   **Description**: Describes the Root Device Name for configuration items.
-   **Required**: Optional

### Root Device Type

-   **Type**: text
-   **Developer Name**: `SD_RoDeTy`
-   **Description**: Describes the Root Device Type for configuration items.
-   **Required**: Optional

### Route Table Id

-   **Type**: text
-   **Developer Name**: `SD_RoTaId`
-   **Description**: Describes the Route Table Id for configuration items.
-   **Required**: Optional

### Scheme

-   **Type**: text
-   **Developer Name**: `SD_Sc`
-   **Description**: Describes the Scheme for configuration items.
-   **Required**: Optional

### Serial Number

-   **Type**: text
-   **Developer Name**: `SD_SeNu`
-   **Description**: Describes the Serial Number for configuration items.
-   **Required**: Optional

### Server Port

-   **Type**: text
-   **Developer Name**: `SD_SePo`
-   **Description**: Describes the Server Port for configuration items.
-   **Required**: Optional

### Server State

-   **Type**: text
-   **Developer Name**: `SD_SeSt`
-   **Description**: Describes the Server State for configuration items.
-   **Required**: Optional

### SSL Policy

-   **Type**: text
-   **Developer Name**: `SD_SsPo`
-   **Description**: Describes the SSL Policy for configuration items.
-   **Required**: Optional

### State

-   **Type**: text
-   **Developer Name**: `SD_St1`
-   **Description**: Describes the State for configuration items.
-   **Required**: Optional

### State Transition Message

-   **Type**: text
-   **Developer Name**: `SD_StTrMe`
-   **Description**: Describes the State Transition Message for configuration items.
-   **Required**: Optional

### State Transition Reason

-   **Type**: text
-   **Developer Name**: `SD_StTrRe`
-   **Description**: Describes the State Transition Reason for configuration items.
-   **Required**: Optional

### Status

-   **Type**: text
-   **Developer Name**: `SD_St`
-   **Description**: Describes the status for configuration items. Possible values are:

    -   `Decommissioned`
    -   `In Build`
    -   `In Stock`
    -   `In Test`
    -   `In Use`
    -   `Missing`
    -   `New`
    -   `Production`
    -   `Retired`
-   **Required**: Optional

### Stream Enabled

-   **Type**: text
-   **Developer Name**: `SD_StEn`
-   **Description**: Describes the Stream Enabled for configuration items.
-   **Required**: Optional

### Subnet ID

-   **Type**: text
-   **Developer Name**: `SD_SuId1`
-   **Description**: Describes the Subnet ID for configuration items.
-   **Required**: Optional

### Subscription Id

-   **Type**: text
-   **Developer Name**: `SD_SuId`
-   **Description**: Describes the Subscription Id for configuration items.
-   **Required**: Optional

### Table ARN

-   **Type**: text
-   **Developer Name**: `SD_TaAr`
-   **Description**: Describes the Table ARN for configuration items.
-   **Required**: Optional

### Table Name

-   **Type**: text
-   **Developer Name**: `SD_TaNa`
-   **Description**: Describes the Table Name for configuration items.
-   **Required**: Optional

### Table Size

-   **Type**: text
-   **Developer Name**: `SD_TaSi`
-   **Description**: Describes the Table Size for configuration items.
-   **Required**: Optional

### Target

-   **Type**: text
-   **Developer Name**: `SD_Ta`
-   **Description**: Describes the Target for configuration items.
-   **Required**: Optional

### Target Group ARN

-   **Type**: text
-   **Developer Name**: `SD_TaGrAr`
-   **Description**: Describes the Target Group ARN for configuration items.
-   **Required**: Optional

### Target Group Name

-   **Type**: text
-   **Developer Name**: `SD_TaGrNa`
-   **Description**: Describes the Target Group Name for configuration items.
-   **Required**: Optional

### Terminal ID

-   **Type**: text
-   **Developer Name**: `SD_TeId`
-   **Description**: Describes the Terminal ID for configuration items.
-   **Required**: Optional

### Type

-   **Type**: text
-   **Developer Name**: `SD_Ty`
-   **Description**: Describes the Type for configuration items.
-   **Required**: Optional

### UsedBy (User Group)

-   **Type**: text
-   **Developer Name**: `SD_UsuGr`
-   **Description**: Describes the UsedBy (User Group) for configuration items.
-   **Required**: Optional

### UsedBy (User)

-   **Type**: text
-   **Developer Name**: `SD_Usu`
-   **Description**: Describes the Used By (User) for configuration items.
-   **Required**: Optional

### Virtual IP Addresses

-   **Type**: text
-   **Developer Name**: `SD_ViIpAd`
-   **Description**: Describes the Virtual IP Addresses for configuration items.
-   **Required**: Optional

### Virtualization type

-   **Type**: text
-   **Developer Name**: `SD_ViTy`
-   **Description**: Describes the Virtualization type for configuration items.
-   **Required**: Optional

### VLAN ID

-   **Type**: text
-   **Developer Name**: `SD_VlId`
-   **Description**: Describes the VLAN ID for configuration items.
-   **Required**: Optional

### VPC ID

-   **Type**: text
-   **Developer Name**: `SD_VpId`
-   **Description**: Describes the VPC ID for configuration items.
-   **Required**: Optional

### VPC State

-   **Type**: text
-   **Developer Name**: `SD_VpSt`
-   **Description**: Describes the VPC State for configuration items.
-   **Required**: Optional

### Write Capacity

-   **Type**: text
-   **Developer Name**: `SD_WrCa`
-   **Description**: Describes the Write Capacity for configuration items.
-   **Required**: Optional

