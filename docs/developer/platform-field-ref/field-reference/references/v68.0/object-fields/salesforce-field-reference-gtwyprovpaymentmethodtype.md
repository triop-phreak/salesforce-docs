---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 463c55becc5c045131b87c1ba3d668925ef6643cd829d395c2cf491197c8d865
title: GtwyProvPaymentMethodType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-gtwyprovpaymentmethodtype.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-gtwyprovpaymentmethodtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0170b455df5e2ffd1f25474113c347352e63fb1c86f12168e56c641dde8fc1a8
products:
  - Salesforce Platform
---

# GtwyProvPaymentMethodType

The gateway provider payment method type allows integrators and payment providers to choose an active payment to receive an order's payment data rather than allowing the Salesforce Order Management platform to select a default payment method. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [GtwyProvPaymentMethodType](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_gtwyprovpaymentmethodtype.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Comments`|Comments|textarea| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |255| | |
|`GtwyProviderPaymentMethodType`|Gateway Provider Payment Method Type|string| |60| | |
|`Id`|Gateway Provider Payment Method Type ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MasterLabel`|Label|string| |255| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`PaymentGatewayProviderId`|Payment Gateway Provider ID|reference| |18| | |
|`PaymentMethodType`|Payment Method Type|picklist| |255| | |
|`RecordTypeId`|Record Type ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

