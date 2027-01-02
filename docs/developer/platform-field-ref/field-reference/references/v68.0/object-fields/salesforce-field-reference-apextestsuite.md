---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b08545f9a1b190c0894ef6b5766855dd0a2a699e804584ba28df820173a72f91
title: ApexTestSuite
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-apextestsuite.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-apextestsuite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96f2f6c044b4e94de7fe661110ac4d5168542bdaf94894a011548db743e400c8
products:
  - Salesforce Platform
---

# ApexTestSuite

Represents a suite of Apex classes to include in a test run. A TestSuiteMembership object associates each class with the suite. This object is available in API version 36.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ApexTestSuite](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apextestsuite.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Apex Test Suite ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TestSuiteName`|Test Suite Name|string| |255| | |

