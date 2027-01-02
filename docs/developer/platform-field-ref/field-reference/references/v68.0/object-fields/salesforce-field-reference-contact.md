---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c44e9f9ea55880c96609bde6c9c0ead7822fb1f60824ec04796666b529cb10a
title: Contact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contact.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9c29a50663788ca2c2e43841f5fb8d9e96f87516ee2fbc3549e5671f752ea14
products:
  - Salesforce Platform
---

# Contact

Represents a contact, which is a person associated with an account.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Contact](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contact.htm) in the *Object Reference for the Salesforce Platform* and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ActionCadenceAssigneeId`|Cadence Assignee ID|reference| |18| | |
|`ActionCadenceId`|Cadence ID|reference| |18| | |
|`ActionCadenceState`|Cadence State|picklist| |40| | |
|`ActionVisibilityId`|Action Visibility ID|reference| |18| | |
|`ActiveTrackerCount`|Total Cadences|int|9| | | |
|`ActivityMetricId`|Activity Metric ID|reference| |18| | |
|`ActivityMetricRollupId`|Activity Metric Rollup ID|reference| |18| | |
|`AssistantName`|Assistant's Name|string| |40| | |
|`AssistantPhone`|Asst. Phone|phone| |40| | |
|`Birthdate`|Birthdate|date| | | | |
|`BuyerAttributes`|Buyer Attributes|multipicklist| |4099|0| |
|`ContactSource`|Creation Source|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Contact Currency|picklist| |3| | |
|`DeceasedDate`|Deceased Date|datetime| | | | |
|`Department`|Department|string| |80| | |
|`DepartmentGroup`|Department Group|picklist| |40| | |
|`Description`|Contact Description|textarea| |32000| | |
|`Email`|Email|email| |80| | |
|`EmailBouncedDate`|Email Bounced Date|datetime| | | | |
|`EmailBouncedReason`|Email Bounced Reason|string| |255| | |
|`Fax`|Business Fax|phone| |40| | |
|`FirstCallDateTime`|First Call Date|datetime| | | | |
|`FirstEmailDateTime`|First Email Date|datetime| | | | |
|`FirstName`|First Name|string| |40| | |
|`Gender`|Gender|picklist| |255| | |
|`GenderIdentity`|Gender Identity|picklist| |255| | |
|`HasOptedOutOfEmail`|Email Opt Out|boolean| | | | |
|`HasOptedOutOfFax`|Fax Opt Out|boolean| | | | |
|`HomePhone`|Home Phone|phone| |40| | |
|`Id`|Contact ID|id| |18| | |
|`IndividualId`|Individual ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsEmailBounced`|Is Email Bounced|boolean| | | | |
|`IsPersonAccount`|Is Person Account|boolean| | | | |
|`IsPriorityRecord`|Important|boolean| | | | |
|`Jigsaw`|Data.com Key|string| |20| | |
|`JigsawContactId`|Jigsaw Contact ID|string| |20| | |
|`LastActivityDate`|Last Activity|date| | | | |
|`LastCURequestDate`|Last Stay-in-Touch Request Date|datetime| | | | |
|`LastCUUpdateDate`|Last Stay-in-Touch Save Date|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastName`|Last Name|string| |80| | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LeadSource`|Lead Source|picklist| |255| | |
|`MailingAddress`|Mailing Address|address| | | | |
|`MailingCity`|Mailing City|string| |40| | |
|`MailingCountry`|Mailing Country|string| |80| | |
|`MailingGeocodeAccuracy`|Mailing Geocode Accuracy|picklist| |40| | |
|`MailingLatitude`|Mailing Latitude|double| | |18|15|
|`MailingLongitude`|Mailing Longitude|double| | |18|15|
|`MailingPostalCode`|Mailing Zip/Postal Code|string| |20| | |
|`MailingState`|Mailing State/Province|string| |80| | |
|`MailingStreet`|Mailing Street|textarea| |255| | |
|`MasterRecordId`|Master Record ID|reference| |18| | |
|`MobilePhone`|Mobile Phone|phone| |40| | |
|`Name`|Full Name|string| |121| | |
|`OtherAddress`|Other Address|address| | | | |
|`OtherCity`|Other City|string| |40| | |
|`OtherCountry`|Other Country|string| |80| | |
|`OtherGeocodeAccuracy`|Other Geocode Accuracy|picklist| |40| | |
|`OtherLatitude`|Other Latitude|double| | |18|15|
|`OtherLongitude`|Other Longitude|double| | |18|15|
|`OtherPhone`|Other Phone|phone| |40| | |
|`OtherPostalCode`|Other Zip/Postal Code|string| |20| | |
|`OtherState`|Other State/Province|string| |80| | |
|`OtherStreet`|Other Street|textarea| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Phone`|Business Phone|phone| |40| | |
|`PhotoUrl`|Photo URL|url| |255| | |
|`Pronouns`|Pronouns|picklist| |255| | |
|`ReportsToId`|Reports To ID|reference| |18| | |
|`Salutation`|Salutation|picklist| |40| | |
|`ScheduledResumeDateTime`|Cadence Resume Time|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |128| | |
|`TitleType`|Seniority Level|picklist| |40| | |

## ContactFeed

Feed tracking for Contact.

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

## ContactHistory

History for tracked fields of Contact.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Contact History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## ContactShare

Represents a list of access levels to a Contact along with an explanation of the access level. For example, if you have access to a record because you own it, the ContactAccessLevel is All and RowCause is Owner.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContactShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contactshare.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContactAccessLevel`|Contact Access|picklist| |40| | |
|`ContactId`|Contact ID|reference| |18| | |
|`Id`|Contact Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

