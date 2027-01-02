---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcace114bec98c859859442760d2ef1d42e39fc8a2d77cc35ac829aed691330d
title: WaveAutoInstallRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-waveautoinstallrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-waveautoinstallrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9233cea0f5965dcae07eb53177b4b3acdfe6c13a96a177421d7a994d56d7f37
products:
  - Salesforce Platform
---

# WaveAutoInstallRequest

Provides access to the concrete object that represents a CRM Analytics auto-install request. The auto-install request tracks the progress of CRM Analytics applications created from CRM Analytics templates by the automated process user. This object is available in API version 38.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WaveAutoInstallRequest](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_waveautoinstallrequest.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Configuration`|Configuration|textarea| |100000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`FailedReason`|Failed Reason|picklist| |255| | |
|`FolderId`|Folder ID|reference| |18| | |
|`Id`|Request Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Request Name|string| |255| | |
|`RequestLog`|Request Log|textarea| |100000| | |
|`RequestStatus`|Request Status|picklist| |255| | |
|`RequestType`|Request Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TemplateApiName`|Wave Template API Name|string| |255| | |
|`TemplateVersion`|Wave Template Version|string| |50| | |

