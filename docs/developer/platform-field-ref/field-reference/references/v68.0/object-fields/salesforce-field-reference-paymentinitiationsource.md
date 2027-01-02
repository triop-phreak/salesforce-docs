---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 387f60117a346ab6748c23991e9a02ce068f3272073f574497465fd62d295a34
title: PaymentInitiationSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentinitiationsource.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentinitiationsource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0660f9d4fd869c6792152374858cde210d87f6c2e1502baff152e329d40101d
products:
  - Salesforce Platform
---

# PaymentInitiationSource

Represents the originating source of a payment. This information helps other Salesforce products integrate with Salesforce Payments. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PaymentInitiationSource](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentinitiationsource.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`Application`|Application|picklist| |255| | |
|`Channel`|Channel|string| |255| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Payment Initiation Source ID|id| |18| | |
|`InvoiceId`|Invoice ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Payment Initiation Source Name|string| |255| | |
|`OpportunityId`|Opportunity ID|reference| |18| | |
|`OrderSummaryId`|Order Summary ID|reference| |18| | |
|`PaymentScheduleItemId`|Payment Schedule Item ID|reference| |18| | |
|`Process`|Process|string| |255| | |
|`QuoteId`|Quote ID|reference| |18| | |
|`SiteId`|Site ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WebCartId`|Cart ID|reference| |18| | |
|`WebStoreId`|Store ID|reference| |18| | |
|`WorkOrderId`|Work Order ID|reference| |18| | |
|`WorkOrderLineItemId`|Work Order Line Item ID|reference| |18| | |

