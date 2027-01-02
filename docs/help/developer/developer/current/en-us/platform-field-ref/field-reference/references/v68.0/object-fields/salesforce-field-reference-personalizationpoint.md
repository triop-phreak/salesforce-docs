---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10994752ddf2a66bcb0eaa699d9d451041ea7818b084cd628fd15b132c68b6ad
title: PersonalizationPoint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-personalizationpoint.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-personalizationpoint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f69952a80f30aceb3a1c256d8f58be68861de9ffb504603d6bea32a80a88b8a
products:
  - Salesforce Platform
---

# PersonalizationPoint

Represents a specific touch point in an experience where a personalization decision can be made. It connects a data space, profile data graph, personalization type, and response template to deliver personalized content at that time in a customer journey. Available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PersonalizationPoint](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_personalizationpoint.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AbnExperimentId`|Experiment ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataSpaceId`|Data Space ID|reference| |18| | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Personalization Point API Name|string| |40| | |
|`Id`|Personalization Point ID|id| |18| | |
|`IsAuthenticationRequired`|Authentication Required|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MaxItemsCount`|Max Items Count|int|9| | | |
|`Name`|Personalization Point Name|string| |255| | |
|`PersonalizationSchemaEnum`|Standard Personalization Enum|picklist| |255| | |
|`PersonalizationSchemaId`|Content Schema ID|reference| |18| | |
|`ProfileDataGraphId`|Data Graph ID|reference| |18| | |
|`RootPersonalizationPoint`|Root Personalization Point ID|string| |18| | |
|`Source`|Source|picklist| |255| | |
|`SourceRecordId`|Source Record ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

