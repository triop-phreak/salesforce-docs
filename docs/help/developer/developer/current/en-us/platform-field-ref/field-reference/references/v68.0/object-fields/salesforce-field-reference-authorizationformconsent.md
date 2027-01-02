---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7cd06b9ef65ea9216f36ec1567e64d1e39b4005289968714d93f7385e99f06b
title: AuthorizationFormConsent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-authorizationformconsent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-authorizationformconsent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 322b2687678f73a2eb8f959b99de4f853a5f5cb64ab62693ae24b5f732ec442b
products:
  - Salesforce Platform
---

# AuthorizationFormConsent

Represents the date and way in which a user consented to an authorization form. This object is available in API version 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AuthorizationFormConsent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_authorizationformconsent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuthorizationFormTextId`|Authorization Form Text ID|reference| |18| | |
|`Browser`|Browser|string| |255| | |
|`ConsentCapturedDateTime`|Consent Captured Date Time|datetime| | | | |
|`ConsentCapturedSource`|Consent Captured Source|string| |255| | |
|`ConsentCapturedSourceType`|Consent Captured Source Type|picklist| |255| | |
|`ConsentExpirationDateTime`|Consent Expiration Date Time|datetime| | | | |
|`ConsentGiverId`|Consent Giver ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DocumentVersionId`|Content Version ID|reference| |18| | |
|`Email`|Email|email| |80| | |
|`Id`|Authorization Form Consent ID|id| |18| | |
|`InfoAuthRequestFormId`|Info Authorization Request Form ID|reference| |18| | |
|`Ip`|IP|string| |39| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Location`|Location|string| |255| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## AuthorizationFormConsentHistory

History for tracked fields of AuthorizationFormConsent.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuthorizationFormConsentId`|Authorization Form Consent ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Authorization Form Consent History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## AuthorizationFormConsentShare

Sharing for AuthorizationFormConsent.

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

