---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c854baaf4b85b3b3991974a66959521f564b9e2455c37c6cdde3af76992529e5
title: UserProvisioningConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userprovisioningconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userprovisioningconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b75a2350451fd013356217385dc9fa84377c0628b742d5108318a9d607c4e52c
products:
  - Salesforce Platform
---

# UserProvisioningConfig

Represents information for a flow to use during a user provisioning request process, such as the attributes for an update. This object is available in API version 34.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserProvisioningConfig](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userprovisioningconfig.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApprovalRequired`|Approval Required|textarea| |4000| | |
|`ConnectedAppId`|Connected App ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Enabled`|Enabled|boolean| | | | |
|`EnabledOperations`|Enabled Operations|textarea| |4000| | |
|`Id`|User Provisioning Configuration ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReconDateTime`|Last Recon Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamedCredentialId`|Named Credential ID|reference| |18| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`Notes`|Notes|textarea| |65536| | |
|`OnUpdateAttributes`|On Update Attributes|textarea| |4000| | |
|`ReconFilter`|Recon Filter|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserAccountMapping`|User Account Mapping|textarea| |4000| | |

