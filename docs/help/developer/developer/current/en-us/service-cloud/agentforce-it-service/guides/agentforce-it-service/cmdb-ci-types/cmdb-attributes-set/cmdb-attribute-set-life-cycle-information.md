---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2e583632a56e62d6b9271c60aed6c94b6851551e9912d5714c41ac87e7cd24c
title: Life Cycle Information
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-attributes-set/cmdb-attribute-set-life-cycle-information.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attribute-set-life-cycle-information.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba740391e29e68cc49cf3424f2c6873185e8444376125cc3dbf53f2675985189
products:
  - Agentforce IT Service
---

# Life Cycle Information

Represents the Life Cycle Information attribute set in the Configuration Management Database (CMDB). This attribute set groups related attributes for configuration items.

## Configuration Item Attribute Set Definition

|||
|-|-|
|Display Name|Life Cycle Information|
|Developer Name|`SD_LiCyIn`|
|Master Label|Life_Cycle_Information|

## Attributes

### Acquisition Date

-   **Type**: date
-   **Developer Name**: `SD_AcDa`
-   **Description**: Describes the Acquisition Date for configuration items.
-   **Required**: Optional

### Lifetime In Months

-   **Type**: int
-   **Developer Name**: `SD_LiInMo`
-   **Description**: Describes the Lifetime In Months for configuration items.
-   **Required**: Optional

### Recycle Date

-   **Type**: date
-   **Developer Name**: `SD_ReDa`
-   **Description**: Describes the Recycle Date for configuration items.
-   **Required**: Optional

