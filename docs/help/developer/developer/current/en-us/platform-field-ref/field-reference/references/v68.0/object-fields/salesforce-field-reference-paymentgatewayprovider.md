---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6d92a9ff7c2364b6882d74f3ec97a4f0ca6bbf875bb7336fc3abc537fc6458e
title: PaymentGatewayProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentgatewayprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentgatewayprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca48e2fdcbac9ee745b9fd2618ec4edf8f37eb5f77ebf8da0af687e3bc2ec4bc
products:
  - Salesforce Platform
---

# PaymentGatewayProvider

Setup entity for payment gateways. Defines the connection to a payment gateway Apex adapter. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PaymentGatewayProvider](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentgatewayprovider.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApexAdapterId`|Class ID|reference| |18| | |
|`Comments`|Comments|textarea| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |255| | |
|`Id`|Payment Gateway Provider ID|id| |18| | |
|`IdempotencySupported`|Idempotency Supported|picklist| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MasterLabel`|Label|string| |255| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

