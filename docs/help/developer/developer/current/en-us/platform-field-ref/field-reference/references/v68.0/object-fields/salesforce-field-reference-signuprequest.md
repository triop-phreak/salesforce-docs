---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efafc56e01b41346cd183f88a4dfb39abbc5d9a969e75142fd619f0d0c999a6c
title: SignupRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-signuprequest.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-signuprequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4453d5ac579a4f99aba08b4af1537b2efadb211bc391f37a5dbfaa9c4f97073f
products:
  - Salesforce Platform
---

# SignupRequest

Represents a request for a new sign-up. SignupRequest isn’t supported in sandbox instances and will result in an error. This object is available in API version 27.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SignupRequest](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_signuprequest.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuthCode`|Connected App Authorization Code|string| |120| | |
|`Company`|Company|string| |80| | |
|`ConnectedAppCallbackUrl`|Connected App Callback URL|textarea| |2000| | |
|`ConnectedAppConsumerKey`|Connected App Consumer Key|string| |120| | |
|`Country`|Country|string| |3| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreatedOrgId`|Created Org|string| |15| | |
|`CreatedOrgInstance`|Created Org Instance|string| |10| | |
|`Edition`|Edition|picklist| |255| | |
|`ErrorCode`|Error Code|string| |8| | |
|`FirstName`|First Name|string| |40| | |
|`Id`|Signup Request ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSignupEmailSuppressed`|Suppress signup email|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastName`|Last Name|string| |80| | |
|`Name`|Number|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PreferredLanguage`|Preferred Language|picklist| |255| | |
|`ResolvedTemplateId`|Resolved Template Id|string| |15| | |
|`SignupEmail`|Email|email| |80| | |
|`SignupSource`|Signup Source Description|string| |60| | |
|`Status`|Status|picklist| |255| | |
|`Subdomain`|Subdomain|string| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TemplateDescription`|Template Description|string| |255| | |
|`TemplateId`|Template|string| |15| | |
|`TrialDays`|Trial Days|int|9| | | |
|`TrialSourceOrgId`|Source Org|string| |15| | |
|`Username`|Username|string| |80| | |

## SignupRequestFeed

Feed tracking for SignupRequest.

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

## SignupRequestHistory

History for tracked fields of SignupRequest.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Signup Request History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`SignupRequestId`|Signup Request ID|reference| |18| | |

## SignupRequestShare

Sharing for SignupRequest.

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

