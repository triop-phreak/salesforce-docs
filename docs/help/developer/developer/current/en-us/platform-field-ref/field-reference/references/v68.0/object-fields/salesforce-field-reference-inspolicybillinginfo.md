---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fcab10ad32f65dbbb17bc6afb496a33f883c30a78c58a0db066de8d05a6be7a
title: InsPolicyBillingInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-inspolicybillinginfo.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-inspolicybillinginfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6dd9caaf3b473504ddcaa6165e494dea3ecbc40242ce9e0ff7f2870130e29eba
products:
  - Salesforce Platform
---

# InsPolicyBillingInfo

Stores information related to billing and supports billing workflows and integration with downstream financial systems. This object is available in API version 66.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InsPolicyBillingInfo in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillDayOfMonth`|Bill Day Of Month|int|9| | | |
|`BillToContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Insurance Policy Billing Information ID|id| |18| | |
|`InsurancePolicyId`|Insurance Policy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## InsPolicyBillingInfoHistory

History for tracked fields of InsPolicyBillingInfo.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Policy Billing Information History ID|id| |18| | |
|`InsPolicyBillingInfoId`|Insurance Policy Billing Information ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

