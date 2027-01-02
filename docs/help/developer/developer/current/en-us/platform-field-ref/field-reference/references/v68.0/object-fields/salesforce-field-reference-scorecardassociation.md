---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6983ffe07ef58c552c6a96fab6b3329d094703d6df1bc04bea748fa8944972fa
title: ScorecardAssociation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-scorecardassociation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-scorecardassociation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11ffbf08582ede5d38b1ab79d6b4224f4d346fd76930ca5f00b816e9fe7e520b
products:
  - Salesforce Platform
---

# ScorecardAssociation

Represents a connection between a specific scorecard and the associated account, channel program, or channel program level. This object is available in API version 41.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ScorecardAssociation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_scorecardassociation.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Scorecard Association Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ScorecardId`|Scorecard ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetEntityId`|Target Entity ID|reference| |18| | |

