---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 106babce27dc7e6b5445db64f930716d3962172fa13bf9a28a02522908a0b5da
title: CampaignInfluenceModel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-campaigninfluencemodel.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-campaigninfluencemodel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e6ee38c1c6da68960321db981978de77678b5bf9ee828f2b8889fe13f92c734
products:
  - Salesforce Platform
---

# CampaignInfluenceModel

This read-only object represents a campaign influence model in Customizable Campaign Influence. Use campaign influence models to group CampaignInfluence records created by a specific set of triggers and workflows that you define. The Primary Campaign Source influence model is the default model. This object is available in API version 37.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CampaignInfluenceModel](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_campaigninfluencemodel.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Unique Name|string| |80| | |
|`Id`|Campaign Influence Model ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDefaultModel`|Default Model|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsModelLocked`|Locked|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Model Name|string| |80| | |
|`ModelDescription`|Model Description|string| |255| | |
|`ModelType`|Model Type|picklist| |255| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`RecordPreference`|Record Preference|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

