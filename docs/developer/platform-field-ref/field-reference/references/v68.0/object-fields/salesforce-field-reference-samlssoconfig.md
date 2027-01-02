---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a89943a4c7e8d170c58dbb5a5c45215c270ecad50816e9bdc6a780e90adf7d1
title: SamlSsoConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-samlssoconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-samlssoconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7fb2a2043bd4779c5f1c918e81342aee281d51b53c278906e7dc9827404411f
products:
  - Salesforce Platform
---

# SamlSsoConfig

Represents a SAML Single Sign-On configuration.This object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SamlSsoConfig](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_samlssoconfig.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AttributeFormat`|Name ID Format|string| |255| | |
|`AttributeName`|Attribute Name|string| |255| | |
|`Audience`|Entity ID|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`ErrorUrl`|Custom Error URL|string| |500| | |
|`ExecutionUserId`|User ID|reference| |18| | |
|`Id`|SAML Single Sign-On Setting ID|id| |18| | |
|`IdentityLocation`|SAML Identity Location|picklist| |255| | |
|`IdentityMapping`|SAML Identity Type|picklist| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Issuer`|Issuer|string| |255| | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LoginUrl`|Identity Provider Login URL|string| |1500| | |
|`LogoutUrl`|Identity Provider Logout URL|string| |1500| | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`OptionsRequireMfaSaml`|RequireMfaSaml|boolean| | | | |
|`OptionsSpInitBinding`|SpInitBinding|boolean| | | | |
|`OptionsUseConfigRequestMethod`|UseConfigRequestMethod|boolean| | | | |
|`OptionsUseSameDigestAlgoForSigning`|UseSameDigestAlgoForSigning|boolean| | | | |
|`OptionsUserProvisioning`|UserProvisioning|boolean| | | | |
|`RequestSignatureMethod`|Request Signature Method|picklist| |255| | |
|`SamlJitHandlerId`|Class ID|reference| |18| | |
|`SingleLogoutBinding`|Single Logout Request Binding|picklist| |255| | |
|`SingleLogoutUrl`|Identity Provider Single Logout URL|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ValidationCert`|Identity Provider Certificate|string| |4000| | |
|`Version`|SAML Version|picklist| |255| | |

