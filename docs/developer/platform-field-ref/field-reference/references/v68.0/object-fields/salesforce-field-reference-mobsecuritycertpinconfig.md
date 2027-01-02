---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0eaf66de614604d7d51bfc540fbeb3007519e24314f7993c73a594c5213ceb40
title: MobSecurityCertPinConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-mobsecuritycertpinconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-mobsecuritycertpinconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d8bf5d8f58470dfe4bce08addc9df0ab70d8cd67a131c6b02afa224fb163b3f
products:
  - Salesforce Platform
---

# MobSecurityCertPinConfig

Configuration of mobile security certificate pinning on the Salesforce mobile app with Enhanced Mobile Security. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MobSecurityCertPinConfig](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_mobsecuritycertpinconfig.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CertificateHash`|Certificate Hash|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`DomainName`|Domain Name|string| |255| | |
|`Id`|Mobile Security Certificate Pin ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsEnabled`|Is Enabled|boolean| | | | |
|`IsSubdomainIncluded`|Is Subdomain Included|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`MobilePlatform`|Mobile Platform|picklist| |255| | |
|`MobileSecurityAssignmentId`|Mobile Security Assignment ID|reference| |18| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SeverityLevel`|Severity Level|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

