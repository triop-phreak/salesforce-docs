---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d82bdb1bb4774229684dedb9eb9f5482de5c3d6ca8212a1a8c5a1bfbb51528f
title: ListEmailIndividualRecipient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-listemailindividualrecipient.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-listemailindividualrecipient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82b89a7b3f21bbbe6f0361ab14275a5d3beaf2c5f18fee86ec2b5dd1c7c94640
products:
  - Salesforce Platform
---

# ListEmailIndividualRecipient

For a list email in Salesforce, represents a recipient. Each record represents a link from a list email to exactly one recipient for that list email. Recipients can be contacts, leads, or campaign members. Has a one-to-many relationship with ListEmail. This object is available in API version 44.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ListEmailIndividualRecipient](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_listemailindividualrecipient.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionCadenceStepTrackerId`|Cadence Step Tracker ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|List Email Individual Recipient ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ListEmailId`|List Email ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`RecipientId`|Recipient ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

