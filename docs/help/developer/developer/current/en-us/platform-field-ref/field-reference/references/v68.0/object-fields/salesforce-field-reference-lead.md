---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f7c891d191e919ed54f1985ac7baa71546757e607594f431e2b070dc678a193
title: Lead
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-lead.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-lead.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a8faaee969dbb6d8a9215db15e6ccbdf97a45270ffbe847eea65b8760500379
products:
  - Salesforce Platform
---

# Lead

Represents a prospect or lead.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Lead](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_lead.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionCadenceAssigneeId`|Cadence Assignee ID|reference| |18| | |
|`ActionCadenceId`|Cadence ID|reference| |18| | |
|`ActionCadenceState`|Cadence State|picklist| |40| | |
|`ActiveTrackerCount`|Total Cadences|int|9| | | |
|`ActivityMetricId`|Activity Metric ID|reference| |18| | |
|`ActivityMetricRollupId`|Activity Metric Rollup ID|reference| |18| | |
|`Address`|Address|address| | | | |
|`AnnualRevenue`|Annual Revenue|currency| | |18|0|
|`BirthDate`|Birth Date|date| | | | |
|`City`|City|string| |40| | |
|`Company`|Company|string| |255| | |
|`CompanyDunsNumber`|Company D-U-N-S Number|string| |9| | |
|`ConvertedAccountId`|Converted Account ID|reference| |18| | |
|`ConvertedContactId`|Converted Contact ID|reference| |18| | |
|`ConvertedDate`|Converted Date|date| | | | |
|`ConvertedOpportunityId`|Converted Opportunity ID|reference| |18| | |
|`Country`|Country|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Lead Currency|picklist| |3| | |
|`Description`|Description|textarea| |32000| | |
|`DoNotCall`|Do Not Call|boolean| | | | |
|`Email`|Email|email| |80| | |
|`EmailBouncedDate`|Email Bounced Date|datetime| | | | |
|`EmailBouncedReason`|Email Bounced Reason|string| |255| | |
|`Fax`|Fax|phone| |40| | |
|`FirstCallDateTime`|First Call Date|datetime| | | | |
|`FirstEmailDateTime`|First Email Date|datetime| | | | |
|`FirstName`|First Name|string| |40| | |
|`GenderIdentity`|Gender Identity|picklist| |255| | |
|`GeocodeAccuracy`|Geocode Accuracy|picklist| |40| | |
|`HasOptedOutOfEmail`|Email Opt Out|boolean| | | | |
|`HasOptedOutOfFax`|Fax Opt Out|boolean| | | | |
|`Id`|Lead ID|id| |18| | |
|`IndividualId`|Individual ID|reference| |18| | |
|`Industry`|Industry|picklist| |255| | |
|`IsConverted`|Converted|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPriorityRecord`|Important|boolean| | | | |
|`IsUnreadByOwner`|Unread By Owner|boolean| | | | |
|`Jigsaw`|Data.com Key|string| |20| | |
|`JigsawContactId`|Jigsaw Contact ID|string| |20| | |
|`LastActivityDate`|Last Activity|date| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastName`|Last Name|string| |80| | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastTransferDate`|Last Transfer Date|date| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Latitude`|Latitude|double| | |18|15|
|`LeadSource`|Lead Source|picklist| |255| | |
|`Longitude`|Longitude|double| | |18|15|
|`MasterRecordId`|Master Record ID|reference| |18| | |
|`MobilePhone`|Mobile Phone|phone| |40| | |
|`Name`|Full Name|string| |121| | |
|`NumberOfEmployees`|Employees|int|8| | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Phone`|Phone|phone| |40| | |
|`PhotoUrl`|Photo URL|url| |255| | |
|`PostalCode`|Zip/Postal Code|string| |20| | |
|`Pronouns`|Pronouns|picklist| |255| | |
|`Rating`|Rating|picklist| |255| | |
|`ReferralCode`|Referral Code|string| |255| | |
|`Salutation`|Salutation|picklist| |40| | |
|`ScheduledResumeDateTime`|Cadence Resume Time|datetime| | | | |
|`Specialty`|Specialty|multipicklist| |4099|0| |
|`State`|State/Province|string| |80| | |
|`Status`|Status|picklist| |255| | |
|`Street`|Street|textarea| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |128| | |
|`Website`|Website|url| |255| | |

## LeadFeed

Feed tracking for Lead.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## LeadHistory

History for tracked fields of Lead.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Lead History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LeadId`|Lead ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## LeadShare

Represents a sharing entry on a Lead.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LeadShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_leadshare.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Id`|Lead Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LeadAccessLevel`|Lead Access|picklist| |40| | |
|`LeadId`|Lead ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

