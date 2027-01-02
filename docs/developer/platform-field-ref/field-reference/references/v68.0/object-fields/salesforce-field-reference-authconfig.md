---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2dd48ddd7fd3bbaa67a2bf188d9db0597ab6902b32aee4017307cecae57ba03c
title: AuthConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-authconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-authconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ce1b6d34225b6bcf04abc10d5363adb4da3c3b5b46598f2d262afc3547ece76
products:
  - Salesforce Platform
---

# AuthConfig

Represents authentication options for My Domain and Experience Cloud site login pages. This object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AuthConfig](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_authconfig.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuthOptionsAuthProvider`|AuthProvider|boolean| | | | |
|`AuthOptionsCertificate`|Certificate|boolean| | | | |
|`AuthOptionsSaml`|Saml|boolean| | | | |
|`AuthOptionsUsernamePassword`|UsernamePassword|boolean| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Auth Config ID|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Authentication Configuration Type|picklist| |255| | |
|`Url`|URL|string| |240| | |

