---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6918bd8471b827d00cbe542279855813a326946e9c727bd7b015e88f2c32ab8
title: BrowserPolicyViolation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-browserpolicyviolation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-browserpolicyviolation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8cfa78edea78929720ae9edd162e71cc151f12a8d35b0afa427d6845b281659
products:
  - Salesforce Platform
---

# BrowserPolicyViolation

Represents a violation that occurred within the last seven days related to the Trusted URLs and Trusted URLs for External Redirects allowlists. These violations include blocked resource requests based on your content security policy (CSP) and blocked redirections. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [BrowserPolicyViolation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_browserpolicyviolation.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Violation ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Violation Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UntrustedUrl`|Untrusted URL|string| |255| | |
|`ViolationContext`|CSP Context|picklist| |255| | |
|`ViolationImpact`|Impact|picklist| |255| | |
|`ViolationType`|Violation Type|picklist| |255| | |

