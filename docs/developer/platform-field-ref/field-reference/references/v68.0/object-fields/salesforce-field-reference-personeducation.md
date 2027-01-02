---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddc4a8680627a14948314fca29e840162cbd1cd0bfe9253ba3ecd27292771447
title: PersonEducation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-personeducation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-personeducation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a9e98f2e30d1034d961e1af462bc8d0d84333fa50d507f12c3aeb68dfb48db4
products:
  - Salesforce Platform
---

# PersonEducation

Represents information about the professional education for a person.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PersonEducation in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, *Developer Guide*, *Education Cloud Developer Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`CertificateIdentifier`|Certificate ID|string| |255| | |
|`CompletionDate`|Completion Date|datetime| | | | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EducationLevel`|Education Level|picklist| |40| | |
|`GraduationDate`|Graduation Date|datetime| | | | |
|`HealthcareProviderId`|Healthcare Provider ID|reference| |18| | |
|`Id`|Person Education ID|id| |18| | |
|`Identifier`|Identifier|string| |255| | |
|`IdentifierIssuer`|Institution|string| |255| | |
|`IndividualId`|Individual ID|reference| |18| | |
|`InstitutionAddress`|Institution Address|address| | | | |
|`InstitutionCity`|Institution City|string| |40| | |
|`InstitutionCountry`|Institution Country|string| |80| | |
|`InstitutionGeocodeAccuracy`|Institution Geocode Accuracy|picklist| |40| | |
|`InstitutionLatitude`|Institution Latitude|double| | |18|15|
|`InstitutionLongitude`|Institution Longitude|double| | |18|15|
|`InstitutionPostalCode`|Institution Postal Code|string| |20| | |
|`InstitutionState`|Institution State|string| |80| | |
|`InstitutionStreet`|Institution Street|textarea| |255| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Degree|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProgramName`|Program Name|string| |255| | |
|`StartDate`|Start Date|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |
|`VerificationStatus`|Verification Status|picklist| |255| | |
|`VerifiedDate`|Verified On|datetime| | | | |

## PersonEducationFeed

Feed tracking for PersonEducation.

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

## PersonEducationHistory

History for tracked fields of PersonEducation.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Person Education History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PersonEducationId`|Person Education ID|reference| |18| | |

## PersonEducationShare

Sharing for PersonEducation.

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

