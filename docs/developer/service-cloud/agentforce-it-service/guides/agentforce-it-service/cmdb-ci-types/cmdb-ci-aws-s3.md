---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f25fbcbe9172597a2bb149eb82ebe118eb6cf09fe364216537033d764a3affb0
title: AWS S3
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-aws-s3.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws-s3.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e47f7276575e321aaac4d1d7dacd21f4f96a622911c1ffdc50e03089314b8fe9
products:
  - Agentforce IT Service
---

# AWS S3

Represents an AWS S3 configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of AWS.

## Configuration Item Type Definition

|||
|-|-|
|Name|AWS S3|
|Developer Name|`SD_AwS3`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[AWS](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws.md)|
|Rule Name|Default rule for all Remote Access Controllers|
|Identifier(s)|MAC address|

## Attributes

### Instance Owner

-   **Type**: text
-   **Developer Name**: `SD_InOw`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The instance owner of the AWS S3.
-   **Required**: Optional

### Owner Id

-   **Type**: text
-   **Developer Name**: `SD_OwId`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The owner id of the AWS S3.
-   **Required**: Optional

