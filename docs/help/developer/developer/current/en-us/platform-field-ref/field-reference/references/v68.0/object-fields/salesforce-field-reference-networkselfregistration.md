---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf09f2f377744bf59df5ae0af6f854b99e9dd6cadf5a07a7f023462f9f529642
title: NetworkSelfRegistration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-networkselfregistration.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-networkselfregistration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66a181f320f95657f8927655e1cf181a708ba5b0d1e55cd2a26c6aa93994f439
products:
  - Salesforce Platform
---

# NetworkSelfRegistration

Represents the account that self-registering Experience Cloud users are associated with by default. Self-registering users in an Experience Cloud site are required to be associated with an account, which the admin must specify while setting up self-registration for the site. If an account isn’t specified, Salesforce creates person accounts (when enabled) for self-registering users. This object is available in API version 34.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [NetworkSelfRegistration](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_networkselfregistration.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ApexHandlerId`|Class ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ExecuteApexHandlerAsId`|User ID|reference| |18| | |
|`Id`|Experience Self Registration Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`NetworkId`|Network ID|reference| |18| | |
|`OptionsDisableStandardRgstrComponent`|Disable the standard components for self-registration on Aura and LWR sites|boolean| | | | |
|`OptionsIncludePassword`|IncludePassword|boolean| | | | |
|`OptionsShowEmail`|Email|boolean| | | | |
|`OptionsShowFirstName`|First Name|boolean| | | | |
|`OptionsShowLastName`|Last Name|boolean| | | | |
|`OptionsShowMobilePhone`|Mobile|boolean| | | | |
|`OptionsShowNickname`|ShowNickname|boolean| | | | |
|`OptionsShowUsername`|ShowUsername|boolean| | | | |
|`PermissionSetGroupId`|Permission Set Group ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VerificationMethod`|Verification Method|picklist| |255| | |

