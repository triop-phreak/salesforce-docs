---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff62c4c646ba258eadf97eb469e60f1388c781cb2f9c2a91e81f01dfaff3d508
title: CspViolation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-cspviolation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-cspviolation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b4ffacb0c0fc82f2e33956551df5e431f6aef67bcb5bd4a8770a07cd6c89c8c
products:
  - Salesforce Platform
---

# CspViolation

Represents a content security policy (CSP) directive that’s impacted by an upcoming change to system-defined trusted URLs.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CspViolation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_CspViolation.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BlockedUrl`|URL|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Violation ID|id| |18| | |
|`IsConnectSrcViolated`|Connects|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsFontSrcViolated`|Fonts|boolean| | | | |
|`IsFrameSrcViolated`|IFrames|boolean| | | | |
|`IsImageSrcViolated`|Images|boolean| | | | |
|`IsMediaSrcViolated`|Media|boolean| | | | |
|`IsStyleSrcViolated`|Styles|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Violation Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ViolationContext`|Context|picklist| |255| | |

