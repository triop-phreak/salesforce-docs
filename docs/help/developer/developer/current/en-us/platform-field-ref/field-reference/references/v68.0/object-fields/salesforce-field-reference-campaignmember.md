---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9bc940da7e7deadfe3adb9867dec7f47c5ac9665974b6106f7ede7eea4c5ef1
title: CampaignMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-campaignmember.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-campaignmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5cc632f90949b8c5aaebc7c26268e6cdf3effaae82d6cf05760091bf7995460
products:
  - Salesforce Platform
---

# CampaignMember

The CampaignMember object represents the relationship between a campaign and either a lead or a contact. If the Accounts as Campaign Members setting is enabled in an org, CampaignMember can also represent the relationship between a campaign and an account.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CampaignMember](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_campaignmember.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CampaignId`|Campaign ID|reference| |18| | |
|`City`|City|string| |40| | |
|`CompanyOrAccount`|Company (Account)|string| |255| | |
|`ContactId`|Contact ID|reference| |18| | |
|`Country`|Country|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |32000| | |
|`DoNotCall`|Do Not Call|boolean| | | | |
|`Email`|Email|email| |80| | |
|`Fax`|Fax|phone| |40| | |
|`FirstName`|First Name|string| |40| | |
|`FirstRespondedDate`|First Responded Date|date| | | | |
|`HasOptedOutOfEmail`|Email Opt Out|boolean| | | | |
|`HasOptedOutOfFax`|Fax Opt Out|boolean| | | | |
|`HasResponded`|Responded|boolean| | | | |
|`Id`|Campaign Member ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastName`|Last Name|string| |80| | |
|`LeadId`|Lead ID|reference| |18| | |
|`LeadOrContactId`|Related Record ID|reference| |18| | |
|`LeadOrContactOwnerId`|Related Record Owner ID|reference| |18| | |
|`LeadSource`|Lead Source|picklist| |255| | |
|`MobilePhone`|Mobile|phone| |40| | |
|`Name`|Name|string| |255| | |
|`Phone`|Phone|phone| |40| | |
|`PostalCode`|Zip/Postal Code|string| |20| | |
|`Salutation`|Salutation|picklist| |255| | |
|`State`|State/Province|string| |80| | |
|`Status`|Status|picklist| |40| | |
|`Street`|Street|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |128| | |
|`Type`|Type|string| |40| | |

