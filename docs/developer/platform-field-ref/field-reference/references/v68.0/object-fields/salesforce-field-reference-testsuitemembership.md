---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f749b4a3a9805d64904d7626a56ca0fcf6b094ba2d193887f6f8513b2450c3e
title: TestSuiteMembership
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-testsuitemembership.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-testsuitemembership.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fbd2e50860777940df1265794ca49834d35c6de8086fe66bdb217fcc5688aa3
products:
  - Salesforce Platform
---

# TestSuiteMembership

Associates an Apex class with an ApexTestSuite. This object is available in API version 36.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [TestSuiteMembership](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_testsuitemembership.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApexClassId`|Class ID|reference| |18| | |
|`ApexTestSuiteId`|Apex Test Suite ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Test Suite Membership ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

