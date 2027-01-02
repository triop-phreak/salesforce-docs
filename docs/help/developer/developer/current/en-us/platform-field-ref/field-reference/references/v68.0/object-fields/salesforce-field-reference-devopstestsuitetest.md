---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe304607e29b726d8e93beccfad7d942d8def90eaa42ac5323b2a5466f01a558
title: DevopsTestSuiteTest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-devopstestsuitetest.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-devopstestsuitetest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bab6b1d872f080295298f0bd31fcba3f3c058f7c8d9c248b85edb420560e891c
products:
  - Salesforce Platform
---

# DevopsTestSuiteTest

Represents the association between a DevOps Test Suite and an individual DevOps Test, enabling tests to be organized, managed, and synchronized within a test suite. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DevopsTestSuiteTest](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_devopstestsuitetest.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DevopsTestId`|DevopsTest ID|reference| |18| | |
|`DevopsTestSuiteId`|DevopsTestSuite ID|reference| |18| | |
|`Id`|Test Suite Test Id|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SyncLogId`|Test Provider Sync Log ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UniqueKey`|Unique Key|textarea| |255| | |

