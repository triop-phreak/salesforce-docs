---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83b923af948fdd3ea33b240b6c880c54eeaa7dbd1e6706ce6f12a13041451804
title: FileSearchActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-filesearchactivity.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-filesearchactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd5f41462b40d3aee0bc80b3272417e747aa4f7b810a46d384be6ef696d65584
products:
  - Salesforce Platform
---

# FileSearchActivity

Represents search activity on a file. This object is available in API version 38.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FileSearchActivity](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_filesearchactivity.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AvgNumResults`|Average Number of Results|double| | |18|1|
|`ClickRank`|Average Click Rank|double| | |18|1|
|`CountQueries`|Number of Searches|int|9| | | |
|`CountUsers`|Number of Users|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Search Activity Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Search Activity Name|string| |255| | |
|`Period`|Duration|picklist| |255| | |
|`QueryDate`|Search Date|date| | | | |
|`QueryLanguage`|Language|picklist| |255| | |
|`SearchTerm`|Search Term|string| |100| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

