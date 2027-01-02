---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ed09a23a05e3e4e9d76e26a8d692c06267b24fc9b3305f762a411d98ae2994f
title: NamedCredential
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-namedcredential.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-namedcredential.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58bfc45eac22fdfd5c382b53f7b31d42ce51de2498d8efe0a899a37ea05e0dfa
products:
  - Salesforce Platform
---

# NamedCredential

Represents a named credential, which specifies the URL of a callout endpoint and its required authentication parameters in one definition. A named credential can be specified as an endpoint to simplify the setup of authenticated callouts. This object is available in API version 33.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [NamedCredential](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_namedcredential.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuthProviderId`|Authentication Provider ID|reference| |18| | |
|`AuthTokenEndpointUrl`|Auth Token Endpoint URL|textarea| |1000| | |
|`CalloutOptionsAllowMergeFieldsInBody`|AllowMergeFieldsInBody|boolean| | | | |
|`CalloutOptionsAllowMergeFieldsInHeader`|AllowMergeFieldsInHeader|boolean| | | | |
|`CalloutOptionsGenerateAuthorizationHeader`|GenerateAuthorizationHeader|boolean| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`Endpoint`|URL|textarea| |1000| | |
|`Id`|Named Credential ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JwtAudience`|JWT Audience(s)|textarea| |1000| | |
|`JwtFormulaSubject`|JWT Formula Subject|string| |255| | |
|`JwtIssuer`|JWT Issuer|string| |255| | |
|`JwtTextSubject`|JWT Text Subject|string| |255| | |
|`JwtValidityPeriodSeconds`|JWT Validity Period in Seconds|int|9| | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`PrincipalType`|Identity Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

