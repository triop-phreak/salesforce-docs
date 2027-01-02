---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b34e3c271c7e7a0f7822b7e80aeb16d40b35830558796db14ef05162e04830bb
title: GtwyProvPaymentMethodType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-gtwyprovpaymentmethodtype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-gtwyprovpaymentmethodtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3fbe7cb1a43f4d50cd8f232fa2b4e2715f51472d423713882bcc30a655d2f1e
products:
  - Salesforce Platform
---
# GtwyProvPaymentMethodType

The gateway provider payment method type allows integrators and payment providers to choose an active payment to receive an order's payment data rather than allowing the Salesforce Order Management platform to select a default payment method.

## Version

Introduced in API version 50.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### Comments

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Users can provide additional details about the gateway provider payment method type record. Supports a maximum of 1000 characters.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, Salesforce generates one for each record, which slows performance.

### GtwyProviderPaymentMethodType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Links the Salesforce payment method to the payment method used in the Salesforce Order Management storefront. Your payment gateway integration uses this field when finding a payment method to link to a payment.

The value of `GtwyProviderPaymentMethodType` must match the payment method value sent to the order's Payment Instrument in Salesforce Order Management.

Listed below are several examples of payment method values that Salesforce could receive from Salesforce Order Management.

- `CREDIT_CARD`
- `BASIC_CREDIT`
- `CreditCard`
- `GooglePay`
- `ApplePay`

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Language of the payment gateway integration.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The gateway provider payment method type name that appears in the user interface.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Namespace of the payment gateway integration classes.

### PaymentGatewayProviderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Specifies the payment gateway provider that Salesforce Order Management should use when processing payments. One payment gateway provider can be related to multiple payment method types.

This is a relationship field.
- **Relationship name:** PaymentGatewayProvider
- **Relationship type:** relationship
- **Refers to:** [PaymentGatewayProvider](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentgatewayprovider.html)

### PaymentMethodType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the type of payment method used on an order in Salesforce Order Management.
- **Possible values:**
  - **AlternativePaymentMethod** — AlternativePaymentMethod
  - **CardPaymentMethod** — CardPaymentMethod
  - **DigitalWallet** — DigitalWallet

## Usage

The Salesforce Order Management payment record must have a `ProcessorId` field with the same value as the payment gateway's `ExternalReferenceId` field. The gateway provider payment method type record must have a `PaymentMethodType` field that looks up to the payment method that you want to associate to your payment. Finally, the payment gateway and gateway provider payment method type must have matching `PaymentGatewayProviderId` fields. When you've established these relationships, the payment record can infer your payment method from the gateway provider payment method type record.

![An ERD diagram showing the relationships between Gateway Provider Payment Method Type and its related entities.](https://developer.salesforce.com/docs/platform/object-reference/references/images/Sforce_gtwyprovpaymentmethod_erd.png)

