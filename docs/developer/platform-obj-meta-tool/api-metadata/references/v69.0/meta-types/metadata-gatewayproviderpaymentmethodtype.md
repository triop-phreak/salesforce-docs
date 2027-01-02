---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de7d34230daaa50ba1580de71f0d2eb89ed47b87cdc6400748888983b287064e
title: GatewayProviderPaymentMethodType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-gatewayproviderpaymentmethodtype.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-gatewayproviderpaymentmethodtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2dac28abf3eac862c52b6002762226eb35524192e8635dd1522cf353c1f8b81b
products:
  - Salesforce Platform
---

# GatewayProviderPaymentMethodType

Represents an entity that allows integrators and payment providers to choose an active payment to receive an order's payment data rather than allowing the Salesforce Order Management platform to select a default payment method. This object is available in API version 51.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Version

Introduced in API version 51.0.

## File Suffix and Directory Location

GatewayProviderPaymentMethodType components are stored in the **gatewayProviderPaymentMethodTypes** directory. Files use the **.gatewayProviderPaymentMethodType** file extension.

## Fields

### comments

- **Type:** string
- **Required:** No
- **Description:** Additional details about the gateway provider payment method type record. Max length is 1000 characters.

### gtwyProviderPaymentMethodType

- **Type:** string
- **Required:** No
- **Description:** Links the Salesforce payment method to the payment method used in the Salesforce Order Management storefront. Your payment gateway integration uses this field when finding a payment method to link to a payment.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The gateway provider payment method type name that appears in the user interface.

### paymentGatewayProvider

- **Type:** string
- **Required:** No
- **Description:** Specifies the payment gateway provider that Salesforce Order Management should use when processing payments. One payment gateway provider can be related to multiple payment method types.

### paymentMethodType

- **Type:** string
- **Required:** No
- **Description:** Specifies the type of payment method used on an order in Salesforce Order Management.

### recordType

- **Type:** string
- **Required:** No
- **Description:** ID of the record type entity related to the gateway provider payment method type.

## Declarative Metadata Sample Definition

The following is an example of a GatewayProviderPaymentMethodType component.

```
<?xml version="1.0" encoding="UTF-8"?>
<GatewayProviderPaymentMethodType xmlns="http://soap.sforce.com/2006/04/metadata">
    <gtwyProviderPaymentMethodType>Klarna</gtwyProviderPaymentMethodType>
    <masterLabel>Test</masterLabel>
    <paymentGatewayProvider>adyen__Adyen</paymentGatewayProvider>
    <paymentMethodType>AlternativePaymentMethod</paymentMethodType>
    <recordType>AlternativePaymentMethod.Klarna</recordType>
</GatewayProviderPaymentMethodType>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>GatewayProviderPaymentMethodType</name>
    </types>
    <version>51.0</version>
</Package>
```

