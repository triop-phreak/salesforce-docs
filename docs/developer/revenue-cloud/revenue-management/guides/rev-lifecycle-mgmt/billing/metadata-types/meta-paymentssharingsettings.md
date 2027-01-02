---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 278977d0e02eb54faf59f068aedebf9f5a35e19f9f43150152b8e24fb1dadbd3
title: PaymentsSharingSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/metadata-types/meta-paymentssharingsettings.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/meta-paymentssharingsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e756935542e47aaf705ea8edc47a1a4065de8647eea0d146669257c9bd1f734
products:
  - Revenue Cloud
---

# PaymentsSharingSettings

Represents the settings to enable account-based sharing to view details related to Revenue Cloud Billing on the objects for Payments and Refunds.

Use account-based sharing to view Revenue Cloud Billing details on these objects.

-   Payment
-   Payment Authorization
-   Payment Authorization Adjustment
-   Refund
-   Saved Payment Method

## Parent Type and Manifest Access

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

The `PaymentsSharingSettings` values are stored in the `PaymentsSharing.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there’s only one settings file for each settings component.

## Version

PaymentsSharingSettings components are available in API version 64.0 and later.

## Special Access Rules

If you don’t have the View All Records permission to the Payments and Refunds objects, then you can:

-   View the records only when the records have a value for the `Account` field and a shared Account ID.
-   Use Payment Sale API and Payment Authorization API irrespective of whether the Account ID is null or shared.
-   Use Payment Capture API, Authorization Reversal API, Create Payment Refund Billing API, and Apply Refunds to Payments API only when the corresponding Authorization or Payment record has a shared Account ID.

See [Commerce Payments resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_payments.htm).

## Fields

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`delegatePaymentSharingToAccount`|boolean|Indicates whether sharing for these objects must be delegated to the corresponding Account record (`true`) or not (`false`). Payment, Payment Authorization, Payment Authorization Adjustment, Refund, or Saved Payment Method. The default value is `false`. If this field's value is set to `true`, you get access to these objects based on the access you have for the Account object. For example, if you have Read access to the Account object, you get Read access to the objects for Payments and Refunds. For saved payment method, the sharing is delegated to merchant account instead of account if the user has Manage Saved Payment Methods user permission.|

## Declarative Metadata Sample Definition

The following is an example of a PaymentsSharingSettings component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<PaymentsSharingSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <delegatePaymentSharingToAccount>true</delegatePaymentSharingToAccount>
</PaymentsSharingSettings>

```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>PaymentsSharing</members>
        <name>Settings</name>
    </types>
    <version>68.0</version>
</Package>

```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

