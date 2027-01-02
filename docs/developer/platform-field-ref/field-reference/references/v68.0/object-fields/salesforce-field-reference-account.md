---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e670ccb2e8cdbfd0b6f34ba7b4b6b00d98d357affc5e2e38a3459f864f3412a
title: Account
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-account.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-account.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ca559a8576696dff734ede6db50c061432a72ea985f99a9baaccef13fdad4d6
products:
  - Salesforce Platform
---

# Account

Represents an individual account, which is an organization or person involved with your business (such as customers, competitors, and partners).

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Account](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm) in the *Consumer Goods Cloud Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountNumber`|Account Number|string| |40| | |
|`AccountSource`|Account Source|picklist| |255| | |
|`ActionVisibilityId`|Action Visibility ID|reference| |18| | |
|`ActivityMetricId`|Activity Metric ID|reference| |18| | |
|`ActivityMetricRollupId`|Activity Metric Rollup ID|reference| |18| | |
|`AnnualRevenue`|Annual Revenue|currency| | |18|0|
|`BillingAddress`|Billing Address|address| | | | |
|`BillingCity`|Billing City|string| |40| | |
|`BillingCountry`|Billing Country|string| |80| | |
|`BillingGeocodeAccuracy`|Billing Geocode Accuracy|picklist| |40| | |
|`BillingLatitude`|Billing Latitude|double| | |18|15|
|`BillingLongitude`|Billing Longitude|double| | |18|15|
|`BillingPostalCode`|Billing Zip/Postal Code|string| |20| | |
|`BillingState`|Billing State/Province|string| |80| | |
|`BillingStreet`|Billing Street|textarea| |255| | |
|`ChannelProgramLevelName`|Channel Program Level Name|string| |255| | |
|`ChannelProgramName`|Channel Program Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Account Currency|picklist| |3| | |
|`DataPyTag__c`|DataPyTag|double| | |4|1|
|`Description`|Account Description|textarea| |32000| | |
|`DunsNumber`|D-U-N-S Number|string| |9| | |
|`EffectiveDate`|Effective Date|datetime| | | | |
|`EndDate`|End Date|datetime| | | | |
|`Fax`|Account Fax|phone| |40| | |
|`FirstName`|First Name|string| |40| | |
|`Id`|Account ID|id| |18| | |
|`Industry`|Industry|picklist| |255| | |
|`IsActive`|Active|boolean| | | | |
|`IsBuyer`|Buyer Account|boolean| | | | |
|`IsCustomerPortal`|Customer Portal Account|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPartner`|Partner Account|boolean| | | | |
|`IsPersonAccount`|Is Person Account|boolean| | | | |
|`IsPriorityRecord`|Important|boolean| | | | |
|`Jigsaw`|Data.com Key|string| |20| | |
|`JigsawCompanyId`|Jigsaw Company ID|string| |20| | |
|`LastActivityDate`|Last Activity|date| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastName`|Last Name|string| |80| | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MasterRecordId`|Master Record ID|reference| |18| | |
|`NaicsCode`|NAICS Code|string| |8| | |
|`NaicsDesc`|NAICS Description|string| |120| | |
|`Name`|Account Name|string| |255| | |
|`NumberOfEmployees`|Employees|int|8| | | |
|`OperatingHoursId`|Operating Hour ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Ownership`|Ownership|picklist| |255| | |
|`ParentId`|Parent Account ID|reference| |18| | |
|`PersonActionCadenceAssigneeId`|Cadence Assignee ID|reference| |18| | |
|`PersonActionCadenceId`|Cadence ID|reference| |18| | |
|`PersonActionCadenceState`|Cadence State|picklist| |40| | |
|`PersonActiveTrackerCount`|Total Cadences|int|9| | | |
|`PersonAssistantName`|Assistant|string| |40| | |
|`PersonAssistantPhone`|Asst. Phone|phone| |40| | |
|`PersonBirthdate`|Birthdate|date| | | | |
|`PersonContactId`|Contact ID|reference| |18| | |
|`PersonDeceasedDate`|Deceased Date|datetime| | | | |
|`PersonDepartment`|Department|string| |80| | |
|`PersonEmail`|Email|email| |80| | |
|`PersonEmailBouncedDate`|Email Bounced Date|datetime| | | | |
|`PersonEmailBouncedReason`|Email Bounced Reason|string| |255| | |
|`PersonGender`|Gender|picklist| |255| | |
|`PersonGenderIdentity`|Gender Identity|picklist| |255| | |
|`PersonHasOptedOutOfEmail`|Email Opt Out|boolean| | | | |
|`PersonHasOptedOutOfFax`|Fax Opt Out|boolean| | | | |
|`PersonHomePhone`|Home Phone|phone| |40| | |
|`PersonIndividualId`|Individual ID|reference| |18| | |
|`PersonLastCURequestDate`|Last Stay-in-Touch Request Date|datetime| | | | |
|`PersonLastCUUpdateDate`|Last Stay-in-Touch Save Date|datetime| | | | |
|`PersonLeadSource`|Lead Source|picklist| |255| | |
|`PersonMailingAddress`|Mailing Address|address| | | | |
|`PersonMailingCity`|Mailing City|string| |40| | |
|`PersonMailingCountry`|Mailing Country|string| |80| | |
|`PersonMailingGeocodeAccuracy`|Mailing Geocode Accuracy|picklist| |40| | |
|`PersonMailingLatitude`|Mailing Latitude|double| | |18|15|
|`PersonMailingLongitude`|Mailing Longitude|double| | |18|15|
|`PersonMailingPostalCode`|Mailing Zip/Postal Code|string| |20| | |
|`PersonMailingState`|Mailing State/Province|string| |80| | |
|`PersonMailingStreet`|Mailing Street|textarea| |255| | |
|`PersonMaritalStatus`|Marital Status|picklist| |255| | |
|`PersonMobilePhone`|Mobile|phone| |40| | |
|`PersonOtherAddress`|Other Address|address| | | | |
|`PersonOtherCity`|Other City|string| |40| | |
|`PersonOtherCountry`|Other Country|string| |80| | |
|`PersonOtherGeocodeAccuracy`|Other Geocode Accuracy|picklist| |40| | |
|`PersonOtherLatitude`|Other Latitude|double| | |18|15|
|`PersonOtherLongitude`|Other Longitude|double| | |18|15|
|`PersonOtherPhone`|Other Phone|phone| |40| | |
|`PersonOtherPostalCode`|Other Zip/Postal Code|string| |20| | |
|`PersonOtherState`|Other State/Province|string| |80| | |
|`PersonOtherStreet`|Other Street|textarea| |255| | |
|`PersonPronouns`|Pronouns|picklist| |255| | |
|`PersonScheduledResumeDateTime`|Cadence Resume Time|datetime| | | | |
|`PersonSequenceInMultipleBirth`|Multiple Birth Sequence|int|1| | | |
|`PersonTitle`|Title|string| |80| | |
|`Phone`|Account Phone|phone| |40| | |
|`PhotoUrl`|Photo URL|url| |255| | |
|`RecordTypeId`|Record Type ID|reference| |18| | |
|`Salutation`|Salutation|picklist| |40| | |
|`ShippingAddress`|Shipping Address|address| | | | |
|`ShippingCity`|Shipping City|string| |40| | |
|`ShippingCountry`|Shipping Country|string| |80| | |
|`ShippingGeocodeAccuracy`|Shipping Geocode Accuracy|picklist| |40| | |
|`ShippingLatitude`|Shipping Latitude|double| | |18|15|
|`ShippingLongitude`|Shipping Longitude|double| | |18|15|
|`ShippingPostalCode`|Shipping Zip/Postal Code|string| |20| | |
|`ShippingState`|Shipping State/Province|string| |80| | |
|`ShippingStreet`|Shipping Street|textarea| |255| | |
|`SicDesc`|SIC Description|string| |80| | |
|`SourceSystemIdentifier`|Source System ID|string| |85| | |
|`SourceSystemModifiedDate`|Source System Modified|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Tradestyle`|Tradestyle|string| |255| | |
|`Type`|Account Type|picklist| |255| | |
|`Website`|Website|url| |255| | |
|`YearStarted`|Year Started|string| |4| | |

## AccountFeed

Feed tracking for Account.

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

## AccountHistory

History for tracked fields of Account.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Account History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## AccountShare

Represents a sharing entry on an account.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AccountShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_accountshare.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountAccessLevel`|Account Access|picklist| |40| | |
|`AccountId`|Account ID|reference| |18| | |
|`CaseAccessLevel`|Case Access|picklist| |40| | |
|`ContactAccessLevel`|Contact Access|picklist| |40| | |
|`Id`|Account Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OpportunityAccessLevel`|Opportunity Access|picklist| |40| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

