---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82af2db3c3a5ca522575cf9d0cacc49e1f1cda299edc112d267bab4fb637b6ef
title: Last Logged In Information
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-attributes-set/cmdb-attribute-set-last-logged-in-information.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attribute-set-last-logged-in-information.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5dfdd9c76a31dc138a18b119a17e4437b04793825ef6c883cd7c2dd7fa107056
products:
  - Agentforce IT Service
---

# Last Logged In Information

Represents the Last Logged In Information attribute set in the Configuration Management Database (CMDB). This attribute set groups related attributes for configuration items.

## Configuration Item Attribute Set Definition

|||
|-|-|
|Display Name|Last Logged In Information|
|Developer Name|`SD_LaLoInI`|
|Master Label|Last_Logged_In_Information|

## Attributes

### Logged In At

-   **Type**: date
-   **Developer Name**: `SD_LoInAt`
-   **Description**: Describes the Logged In At for configuration items.
-   **Required**: Optional

### Logged In By

-   **Type**: text
-   **Developer Name**: `SD_LoInBy`
-   **Description**: Describes the Logged In By for configuration items.
-   **Required**: Optional

