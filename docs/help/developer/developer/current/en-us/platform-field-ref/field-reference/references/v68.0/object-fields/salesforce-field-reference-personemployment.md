---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61efed74554b11620557b7360344c0efdbe73837c9e01ad4090f7da5db8b921f
title: PersonEmployment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-personemployment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-personemployment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c401df7574a2d0572d5c494f48e4925c6f1f3199e139985c1b3c685949b6e6d
products:
  - Salesforce Platform
---

# PersonEmployment

Represents information about a person’s employment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PersonEmployment in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, *Developer Guide*, *Education Cloud Developer Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AnnualIncome`|Annual Income|currency| | |18|0|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`EmployerAddress`|Employer Address|address| | | | |
|`EmployerCity`|Employer City|string| |40| | |
|`EmployerCountry`|Employer Country|string| |80| | |
|`EmployerGeocodeAccuracy`|Employer Geocode Accuracy|picklist| |40| | |
|`EmployerLatitude`|Employer Latitude|double| | |18|15|
|`EmployerLongitude`|Employer Longitude|double| | |18|15|
|`EmployerPhone`|Employer Phone|phone| |40| | |
|`EmployerPostalCode`|Employer Postal Code|string| |20| | |
|`EmployerState`|Employer State|string| |80| | |
|`EmployerStreet`|Employer Street|textarea| |255| | |
|`EmployerTaxAccountNumber`|Employer Tax Account Number|string| |255| | |
|`EmploymentStatus`|Employment Status|picklist| |40| | |
|`EmploymentType`|Employment Type|picklist| |40| | |
|`EndDate`|End Date|date| | | | |
|`HourlyWage`|Hourly Wage|currency| | |18|0|
|`Id`|Person Employment ID|id| |18| | |
|`IsCurrentEmployment`|Current Employment|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsFlagged`|Flagged|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Employer|string| |255| | |
|`Occupation`|Occupation|picklist| |40| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Position`|Position|string| |255| | |
|`RelatedPersonId`|Related Person ID|reference| |18| | |
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VerificationDate`|Verification Date|date| | | | |
|`VerificationStatus`|Verification Status|picklist| |40| | |
|`WeeklyHourCount`|Weekly Hour Count|int|9| | | |
|`WorkerType`|Worker Type|picklist| |40| | |

## PersonEmploymentFeed

Feed tracking for PersonEmployment.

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

## PersonEmploymentHistory

History for tracked fields of PersonEmployment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Person Employment History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PersonEmploymentId`|Person Employment ID|reference| |18| | |

## PersonEmploymentShare

Sharing for PersonEmployment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

