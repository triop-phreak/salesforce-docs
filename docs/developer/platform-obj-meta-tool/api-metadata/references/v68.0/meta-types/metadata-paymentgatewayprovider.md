---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd771c309b4bab82004c996f208f785149517e854805515d64bf216ec4aa2e70
title: PaymentGatewayProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-paymentgatewayprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-paymentgatewayprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 690a70da56b392683480eec0eb57dcdd2f19d83ac9d8119180ff60731f20ce0e
products:
  - Salesforce Platform
---
# PaymentGatewayProvider

Represents the metadata associated with a payment gateway provider.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

PaymentGatewayProvider components have the suffix `paymentGatewayProvider` and are stored in the `paymentGatewayProviders` folder.

## Version

Introduced in API version 48.0.

## Special Access Rules

To access PaymentGatewayProvider, you must have a Salesforce Order Management license with the PaymentPlatform org permission activated.

## Fields

### apexAdapter

- **Type:** string
- **Required:** No
- **Description:** The Apex adapter class name for your payment gateway. This field is unique within your organization.

### comments

- **Type:** string
- **Required:** No
- **Description:** Users can add comments to provide additional details about a record. Maximum of 1000 characters.

### gatewayType

- **Type:** GatewayType (enumeration of type string)
- **Required:** No
- **Description:** Defines the payment gateway type.
- **Possible values:**
  - **Adyen**
  - **Braintree**
  - **CyberSource**
  - **Paypal**
  - **Stripe**

### idempotencySupported

- **Type:** IdempotencySupportStatus (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Defines whether the payment gateway ignores duplicate payment gateway calls (`Yes`) or whether it processes duplicate gateway calls (`No`).
- **Possible values:**
  - **Yes**
  - **No**

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label of this payment gateway provider record.

## Declarative Metadata Sample Definition

The following is an example of a PaymentGatewayProvider component.

```
<PaymentGatewayProvider xmlns="http://soap.sforce.com/2006/04/metadata">
    <apexAdapter>SalesforceAdapter</apexAdapter>
    <comments>Comments</comments>
    <gatewayType>Stripe</gatewayType>
    <idempotencySupported>Yes</idempotencySupported>
    <masterLabel>SalesforceAdapter</masterLabel>
</PaymentGatewayProvider>
```

The following is an example `package.xml` that references the previous definition.

```
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>PaymentGatewayProvider</name>
    </types>
    <version>48.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

