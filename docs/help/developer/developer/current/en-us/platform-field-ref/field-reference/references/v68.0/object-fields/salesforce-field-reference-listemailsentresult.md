---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a011d412e07c5f65fd9d865bdf8ebb587c8c6c195b5798caf09a74fc534d931e
title: ListEmailSentResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-listemailsentresult.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-listemailsentresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2944d6abd8d4f6d65f63a5018cec1f4b06cdaed66996adf2a4748b67500f8e52
products:
  - Salesforce Platform
---

# ListEmailSentResult

Represents the results of a list email sent from Salesforce, or sent from Account Engagement and synced to Salesforce. It contains transport headers and information specific to the associated send action. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ListEmailSentResult](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_listemailsentresult.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionCadenceStepTrackerId`|Cadence Step Tracker ID|reference| |18| | |
|`ActivityId`|Activity ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EmailAddress`|Email|textarea| |320| | |
|`FirstClickedDate`|First Link Clicked Date|datetime| | | | |
|`FirstOpenedDate`|First Opened Date|datetime| | | | |
|`HasReply`|Has Reply|boolean| | | | |
|`Headers`|Headers|textarea| |32000| | |
|`Id`|List Email Sent Result ID|id| |18| | |
|`IsClicked`|Is Link Clicked|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsLinkTracked`|Is Link Tracked|boolean| | | | |
|`IsOpenTracked`|Is Open Tracked|boolean| | | | |
|`IsOpened`|Is Opened|boolean| | | | |
|`LastClickedDate`|Last Link Clicked Date|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastOpenedDate`|Last Opened Date|datetime| | | | |
|`ListEmailId`|List Email ID|reference| |18| | |
|`MessageIdentifier`|Message Identifier|string| |765| | |
|`Name`|Name|string| |255| | |
|`Reason`|Reason|picklist| |255| | |
|`RecipientId`|Recipient ID|reference| |18| | |
|`Result`|Result|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ThreadIdentifier`|Thread Identifier|string| |765| | |

