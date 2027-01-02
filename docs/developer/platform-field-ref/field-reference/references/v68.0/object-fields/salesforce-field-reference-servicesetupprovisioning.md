---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52e2bb1236c9fb21eb462bd10b8f34698a82a65d8009dbe7a7dc7e978a302337
title: ServiceSetupProvisioning
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-servicesetupprovisioning.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-servicesetupprovisioning.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a9f62ba6d1da2386542b827035afa65faa51f2b3ed9f23893eddcacf0ab250f
products:
  - Salesforce Platform
---

# ServiceSetupProvisioning

Represents a task completed by the Service Setup Assistant. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ServiceSetupProvisioning](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_servicesetupprovisioning.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AttemptOrdinal`|Attempt Ordinal|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Service Setup Provisioning Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JobName`|Job Name|string| |125| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaskAction`|Task Action|string| |125| | |
|`TaskActionContext`|Task Action Context|string| |255| | |
|`TaskContext`|Task Context|textarea| |32000| | |
|`TaskName`|Task Name|string| |125| | |

