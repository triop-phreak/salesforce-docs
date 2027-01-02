---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5a26fe1dba6f705ca66b765e6d28bc604177b512bcea629b89083cfcaa13527
title: AWS Security Group
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-aws-security-group.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws-security-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c21766c0dca3265402c53a4328943e7ea57995df687465cd7708b06c36b1a827
products:
  - Agentforce IT Service
---

# AWS Security Group

Represents an AWS Security Group configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of AWS.

## Configuration Item Type Definition

|||
|-|-|
|Name|AWS Security Group|
|Developer Name|`SD_AwSeGr`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[AWS](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws.md)|
|Rule Name|Default rule for all Chassis Clusters|
|Identifier(s)|MAC address|

## Attributes

### Group Name

-   **Type**: text
-   **Developer Name**: `SD_GrNa`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The group name of the AWS Security Group.
-   **Required**: Optional

