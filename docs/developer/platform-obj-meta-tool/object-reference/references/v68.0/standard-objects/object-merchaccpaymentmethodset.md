---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49d7788f8690c38d5c9a7c3460700bfb2a5b38e6c78095d0d32484a8ae1e80c4
title: MerchAccPaymentMethodSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-merchaccpaymentmethodset.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-merchaccpaymentmethodset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6b49bcfc455d4969a7ea41ec8e0e843dc7d297579bda7321f05363b66d103e2
products:
  - Salesforce Platform
---
# MerchAccPaymentMethodSet

Defines an ordered list of payment methods that are available to a merchant's cudstomer during checkout. You can configure multiple payment method sets, each designated for a specific locale, payment region, or sale channel.

## Version

Introduced in API version 58.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access Salesforce Payments objects, you must have a Salesforce Payments license with the Payments permission enabled for your org. Salesforce Payments entities are available only in Lightning Experience.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** Unique name for the object given by the Payments admin.

### MerchantAccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Foreign key to the MerchantAccount.

This field is a relationship field.
- **Relationship name:** MerchantAccount
- **Relationship type:** masterdetail
- **Refers to:** [MerchantAccount](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-merchantaccount.html)

### PaymentMethodSetNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Auto-assigned ID for the `MerchAccPaymentMethodSet`.

### PaymentMethodSummary

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Summary field that is automatically populated with comma-separated values from MerchAccPaymentMethodType.

This field is a calculated field.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [MerchAccPaymentMethodSetHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

