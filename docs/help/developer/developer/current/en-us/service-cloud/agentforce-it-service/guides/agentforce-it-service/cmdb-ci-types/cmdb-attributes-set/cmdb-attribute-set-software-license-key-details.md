---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 242650958c75adf8d22ff2bbc31c30b1d76e311a0cd62fc0472fbda19cbd2950
title: Software License Key Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-attributes-set/cmdb-attribute-set-software-license-key-details.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attribute-set-software-license-key-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afa874b19d5b02eec50de5dddae69926f4584f91dfb6744a13355f4fc8e8d990
products:
  - Agentforce IT Service
---

# Software License Key Details

Represents the Software License Key Details attribute set in the Configuration Management Database (CMDB). This attribute set groups related attributes for configuration items.

## Configuration Item Attribute Set Definition

|||
|-|-|
|Display Name|Software License Key Details|
|Developer Name|`SD_SoLiKeD`|
|Master Label|Software_License_Key_Details|

## Attributes

### Claimed Date

-   **Type**: date
-   **Developer Name**: `SD_ClDa`
-   **Description**: Describes the Claimed Date for configuration items.
-   **Required**: Optional

### Expiry Date

-   **Type**: date
-   **Developer Name**: `SD_ExDa`
-   **Description**: Describes the Expiry Date for configuration items.
-   **Required**: Optional

### License Key

-   **Type**: text
-   **Developer Name**: `SD_LiKe`
-   **Description**: Describes the License Key for configuration items.
-   **Required**: Optional

### License Rights

-   **Type**: int
-   **Developer Name**: `SD_LiRi`
-   **Description**: Describes the License Rights for configuration items.
-   **Required**: Optional

### License State

-   **Type**: text
-   **Developer Name**: `SD_LiSt`
-   **Description**: Describes the license state for configuration items. Possible values are:

    -   `Consumed`
    -   `In Maintenance`
    -   `In Stock`
    -   `In Transit`
    -   `In Use`
    -   `Missing`
    -   `On Order`
    -   `Retired`
-   **Required**: Optional

### Purchase Date

-   **Type**: date
-   **Developer Name**: `SD_PuDa`
-   **Description**: Describes the Purchase Date for configuration items.
-   **Required**: Optional

