---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c64d25c08d88430cf1edc86e972fb4fbd43c512b57afcfbeb0cc1b5f8c95ac51
title: Account Role
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-account-role.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-account-role.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a5a14841981ebefea012a6f9bf57bb1b7a5b1014186df52cc0de048519e36aa
products:
  - Consumer Goods
---
# Account Role

This object contains only new fields. No fields carry over from the Base Data Model.

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AccountId`|References the customer that holds the role. Finds the roles of the customer when users create or view orders.|Yes|
|`AllowedOrdererType`|Stores the types of orderer, for example direct, that can order for the customer.||
|`DeliveryDocumentTrxnType`|Stores the document transaction type that is used for deliveries of the payer.||
|`EndDate`|Stores the date until which the role is valid. The system ignores expired roles.|Yes|
|`InternalOrganizationUnitId`|References the sales organization that the role applies to. The system uses only the roles of the sales organization of the sales representative.|Yes|
|`InvoiceDocumentTrxnType`|Stores the document transaction type that is used for invoices of the payer.||
|`OrderDocumentTrxnType`|Stores the document transaction type that is used for orders of the payer.||
|`PresetQtyModificationType`|Stores whether the sales representative can change the preset quantity for the delivery recipient.||
|`Role`|Stores the kind of role, such as ordering account, payer, broker, or delivery recipient. Decides which roles the system uses for orders and which roles appear on the roles tab.|Yes|
|`StartDate`|Stores the date from which the role is valid. The system ignores roles that have not started.|Yes|
|`UsageType`|Separates retail roles from other usages. The system uses and saves only retail roles.|Yes|

Role has the following values.

- Ordering Account: Enables order creation. Controls the eligible order templates through the Direct or Indirect order type.
- Planning Account: Marks the account as a customer or planning account for customer setup and planning classification.
- Payer: Identifies the account that is responsible for payment. Order creation defaults the payer from customer relations and applies the payment document behavior.
- Delivery Recipient: Identifies the delivery destination. Order creation defaults the recipient from customer relations. Controls the preset and suggested quantity changes.
- Retail Store: Marks the account as a retail store. The system uses it for customer role classification. No separate downstream behavior is currently implemented.
- Broker: Identifies the wholesaler or broker. Order creation can default the broker from customer relations. Supports broker lookup.
- Billing Account: Identifies the Bill-To account. Order creation defaults the Bill-To account from customer relations. Complex pricing uses it as the Bill-To role.
- Budget Holder: The system treats the account as a Bill-To category. No separate feature behavior is currently implemented.
- Promotion Participant: Marks the account as a promotion participant. The system uses it for promotion classification. No dedicated feature logic is currently implemented.
- Planning Promotion: Marks the account as a promotion-planning account. The system uses it for promotion classification. No dedicated feature logic or seed data is currently implemented.
