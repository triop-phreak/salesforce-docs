---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27a7993a9a8eb90574bd3f8cb82afa55acb3f39fadbc3156919b7a2c262be1ab
title: AWS Network ACLs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-aws-network-acls.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws-network-acls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18639d7fe484c1b45096e8049af3b9ae48a3dd90c85bee2ab7e9b01f890bc983
products:
  - Agentforce IT Service
---

# AWS Network ACLs

Represents an AWS Network ACLs configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of AWS.

## Configuration Item Type Definition

|||
|-|-|
|Name|AWS Network ACLs|
|Developer Name|`SD_AwNeAc`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[AWS](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws.md)|
|Rule Name|Default rule for all Voice Gateways|
|Identifier(s)|MAC address|

## Attributes

### Network ACL ID

-   **Type**: text
-   **Developer Name**: `SD_NeAcId`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The network acl id of the AWS Network ACLs.
-   **Required**: Optional

