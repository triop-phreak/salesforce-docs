---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 889689d0343df5f0f1314e58586b1bb8b268bfa28453a7e90552cf708c4a3905
title: VirtualVisitConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-virtualvisitconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-virtualvisitconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5729039424fd594f361517179a1390bba39d377a462a12daecf4c60bbd75d46
products:
  - Salesforce Platform
---

# VirtualVisitConfig

Represents the configuration of an external video provider. This object is available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see VirtualVisitConfig in the *Virtual Calls Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ComprehendServiceType`|Speech Analysis Service Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`ExperienceCloudSiteUrl`|Experience Cloud Page API Name|string| |255| | |
|`ExternalRoleIdentifier`|External Role Identifier|string| |1600| | |
|`Id`|Video Call Configuration ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`MessagingRegion`|AWS Video Waiting Room and Messaging Region|string| |255| | |
|`NamedCredentialId`|Named Credential ID|reference| |18| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`StorageBucketName`|Storage Bucket Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageType`|Usage Type|picklist| |255| | |
|`VideoCallApptTypeValue`|Video Call Appointment Type Value|string| |255| | |
|`VideoControlRegion`|AWS API Endpoint Region|string| |255| | |
|`VisitRegion`|AWS Video Region|picklist| |255| | |

