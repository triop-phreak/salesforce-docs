---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d31e6ac1f7871ce073673c07fbc52fe0f8798590ce4b08c4a5cfda9337878ec9
title: Prospect
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-prospect.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-prospect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 370429926b5011706432a0e69e86e309746f5b5b274f7868a5501d4dc02153fa
products:
  - Salesforce Platform
---

# Prospect

Represents a prospect. A prospect is an individual who has shared contact information, but isn't yet qualified. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Prospect](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_prospect.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Address`|Address|address| | | | |
|`AnnualRevenue`|Annual Revenue|currency| | |18|0|
|`City`|City|string| |40| | |
|`Company`|Company|string| |255| | |
|`ConvertedAccountId`|Account ID|reference| |18| | |
|`ConvertedContactId`|Contact ID|reference| |18| | |
|`ConvertedDate`|Converted Date|date| | | | |
|`ConvertedLeadId`|Lead ID|reference| |18| | |
|`ConvertedOpportunityId`|Opportunity ID|reference| |18| | |
|`Country`|Country|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`Email`|Email|email| |80| | |
|`FirstName`|First Name|string| |40| | |
|`GenderIdentity`|Gender Identity|picklist| |255| | |
|`GeocodeAccuracy`|Geocode Accuracy|picklist| |40| | |
|`Id`|Prospect ID|id| |18| | |
|`Industry`|Industry|picklist| |40| | |
|`IsConverted`|Converted|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastName`|Last Name|string| |80| | |
|`Latitude`|Latitude|double| | |18|15|
|`LeadSource`|Lead Source|picklist| |40| | |
|`Longitude`|Longitude|double| | |18|15|
|`Name`|Name|string| |121| | |
|`NumberOfEmployees`|No. of Employees|int|8| | | |
|`Phone`|Phone|phone| |40| | |
|`PostalCode`|Zip/Postal Code|string| |20| | |
|`ProspectRecordName`|Prospect Record Name|string| |40| | |
|`ProspectStatus`|Prospect Status|picklist| |255| | |
|`Salutation`|Salutation|picklist| |40| | |
|`State`|State|string| |80| | |
|`Street`|Street|textarea| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |128| | |

