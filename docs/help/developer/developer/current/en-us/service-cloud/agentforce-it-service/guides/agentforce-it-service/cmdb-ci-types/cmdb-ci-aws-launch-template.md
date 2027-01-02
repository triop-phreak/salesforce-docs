---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b227a6f7150cab0266ead0590593a4f142a244772ce5d55a9e451c18e5b40774
title: AWS Launch Template
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-aws-launch-template.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws-launch-template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec5f4b2f5aae3347064c6ca6b055d1607284f8d3871be55bf5b9f4fba58b5d72
products:
  - Agentforce IT Service
---

# AWS Launch Template

Represents an AWS Launch Template configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of AWS.

## Configuration Item Type Definition

|||
|-|-|
|Name|AWS Launch Template|
|Developer Name|`SD_AwLaTe`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[AWS](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws.md)|
|Rule Name|Default rule for all Audio Devices|
|Identifier(s)|MAC address|

## Attributes

### Launch Template ARN

-   **Type**: text
-   **Developer Name**: `SD_LaTeAr`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The launch template arn of the AWS Launch Template.
-   **Required**: Optional

### Launch Template Name

-   **Type**: text
-   **Developer Name**: `SD_LaTeNa`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The launch template name of the AWS Launch Template.
-   **Required**: Optional

