---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d2fd70a206bf9c8dea8e90af3a3f54c309c152f6e21d18c137273e8875dc35f
title: AWS Load Balancer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-aws-load-balancer.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws-load-balancer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea44f5b22ab6d58832d11d5d8c2f1843caa193285f08c4f3af21bcc5e30631b0
products:
  - Agentforce IT Service
---

# AWS Load Balancer

Represents an AWS Load Balancer configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of AWS.

## Configuration Item Type Definition

|||
|-|-|
|Name|AWS Load Balancer|
|Developer Name|`SD_AwLoBa`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[AWS](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws.md)|
|Rule Name|Default rule for all TelePresences|
|Identifier(s)|MAC address|

## Attributes

### AWS Load Balancer Name

-   **Type**: text
-   **Developer Name**: `SD_AwLoBaN`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The aws load balancer name of the AWS Load Balancer.
-   **Required**: Optional

### Canonical Hosted Zone Name

-   **Type**: text
-   **Developer Name**: `SD_CaHoZoN`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The canonical hosted zone name of the AWS Load Balancer.
-   **Required**: Optional

### Canonical Hosted Zone Name ID

-   **Type**: text
-   **Developer Name**: `SD_CaHoZo1`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The canonical hosted zone name id of the AWS Load Balancer.
-   **Required**: Optional

### DNS Host Name

-   **Type**: text
-   **Developer Name**: `SD_DnHoNa`
-   **Attribute Set**: [Network Adapter Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-network-adapter-details.md)
-   **Description**: The dns host name of the AWS Load Balancer.
-   **Required**: Optional

### Load Balancer ARN

-   **Type**: text
-   **Developer Name**: `SD_LoBaAr`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The load balancer arn of the AWS Load Balancer.
-   **Required**: Optional

### Public DNS Name

-   **Type**: text
-   **Developer Name**: `SD_PuDnNa`
-   **Attribute Set**: [Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-instance-details.md)
-   **Description**: The public dns name of the AWS Load Balancer.
-   **Required**: Optional

### Scheme

-   **Type**: text
-   **Developer Name**: `SD_Sc`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The scheme of the AWS Load Balancer.
-   **Required**: Optional

