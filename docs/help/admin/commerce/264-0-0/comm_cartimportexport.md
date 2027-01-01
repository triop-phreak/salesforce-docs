---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d875fde88aa66bbb1ebbb22e56acfaa70c2979ec104451ebc21806a9b91b7a7
title: Cart Import and Export
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_cartimportexport.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_cartimportexport.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43e9b1a2caeaef6f31d9cca5e4397ef6a2723d2c95a0a22a66bd144470a34874
description: Allow buyers to import products into a cart or export cart contents in B2B Commerce by uploading or downloading a CSV file. Buyers can use a CSV file to quickly add multiple line items to a cart without manual entry, or export a cart’s contents to a CSV file for offline review, editing, or record-keeping. Import and export uses the Cart Details component. Cart exports are subject to a daily limit of 1,000 data exports per account.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Cart Import and Export

Allow buyers to import products into a cart or export cart contents in B2B Commerce by uploading or downloading a CSV file. Buyers can use a CSV file to quickly add multiple line items to a cart without manual entry, or export a cart’s contents to a CSV file for offline review, editing, or record-keeping. Import and export uses the Cart Details component. Cart exports are subject to a daily limit of 1,000 data exports per account.

To upload a CSV file for import into a new cart, buyers navigate to the Carts page and click **New Cart**, where an optional import using CSV option lets them upload a file to import. To import items into an existing cart instead, buyers go to the Carts page, click **View Options**, and then click **Import**. This opens a window where the buyer uploads the file, maps the fields in the CSV file, and clicks **Start Import**. When buyers import cart items to an existing cart using a CSV file, if the Cart Item ID maps to a product in the cart, the quantity of that product in the cart is updated. If the Cart Item ID doesn’t map to a product in the cart, the cart items are added to the cart. Admins can select up to 22 fields for cart exports. For imports, SKU and Quantity are mandatory fields. Products being imported and added to carts must be active on the storefront. Buyers can import up to 15 carts every 48 hours, with no more than three exports running in parallel.

To export the items in a cart, buyers click **View Options** and then select **Export**. They must specify an Export Name for the file, select the fields to include in the CSV file, and then click **Confirm and Export**. Buyers can choose up to 10 additional fields to include in the export. SKU and Quantity are mandatory fields.

To track exports, buyers navigate to the My Account page and click **Cart Exports** in the left navigation pane, where all exports are listed. From the page, buyers can download CSV files of exported carts, or click **Delete All Exports** to remove all cart exports at once. To remove a single export, buyers can click **Options** for a specific cart, and then **Delete Export**.

Cart exports are available for 48 hours. If you turn off Export Carts, buyers can still view recent exports but can't create new exports.

## Republish Your Experience Site After an Update

Cart Import is a component of your Experience Cloud site. An update to the component isn’t live on your site until you republish the site. After your org receives the Cart Import upload fix, republish your site so that Cart Import uses the new upload path. Until you republish, Cart Import behaves as it did before the update.

To republish your site, open the site in Experience Builder and click **Publish**.

## CSV Upload Behavior by Release

The CSV upload in Cart Import depends on your Salesforce release and on the `LWRExperienceConnectedApp` org permission, which is now retired. The following table describes what happens after you republish your site.

  
| Release | LWRExperienceConnectedApp Permission | CSV Upload Result |
| --- | --- | --- |
| 264.12 and later | On | The upload works. |
| 264.12 and later | Off | The upload works. This is the fix for orgs without the permission. |
| 264.11 and earlier | On | The upload works. |
| 264.11 and earlier | Off | The upload fails. To work around the issue, turn on the `LWRExperienceConnectedApp` permission. Contact Salesforce Customer Support to turn on the permission. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note If the upload fix isn’t yet active in your org, each import can upload the CSV file twice. This happens when Cart Import tries the new upload path, and then retries on the previous path. The second upload is expected and doesn’t create duplicate files. The retry is removed in a later update.

## Troubleshoot CSV Upload Failures in Cart Import

If the CSV upload fails when a buyer imports a cart, check the following.

1. Check whether your org has the `LWRExperienceConnectedApp` permission turned on.
2. Check whether your org is on release 264.12 or later, which includes the platform support for the upload fix.
3. Check whether you republished your Experience site after the fix reached your org.

To resolve the issue, republish your Experience site. If your org is on 264.11 or earlier and the permission is off, contact Salesforce Customer Support to turn on the `LWRExperienceConnectedApp` permission.

- **[Enable Cart Import and Export in Your B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_enablecartimportexport.htm&release=264.0.0&type=5)**  
    Quickly import or export cart items in bulk by using a CSV file. Enable this feature for your buyers from your store settings.
- **[Add Cart Import and Export Components to Your B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_addimportexportcomp.htm&release=264.0.0&type=5)**  
    Cart import and export use the Cart Detail component. If you created your B2B store before Winter '27, and aren’t using advanced cart management, then add the Cart Detail component to the Cart page in your B2B store.

#### See Also

- [Enable Advanced Carts for B2B Buyers](https://help.salesforce.com/s/articleView?id=commerce.comm_customize_enablemulticart.htm&release=264.0.0&type=5 "Configure your store to allow buyers to organize their purchases into independent project-based carts. To enable this feature, contact your Account Executive. After the advanced cart feature is enabled in your store, use Experience Builder to add advanced cart management components to your store.")
- [Cart Sharing in B2B Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_sharecartsetup.htm&release=264.0.0&type=5 "With the advanced cart management feature, B2B Commerce buyers can share a cart with other people on their account and control what each person can do with the cart. Cart sharing helps teams collaborate on an order and route it for internal approval before anyone buys.")
- [LWR Store Components](https://help.salesforce.com/s/articleView?id=commerce.comm_components.htm&release=264.0.0&type=5 "B2B stores created with the unified Commerce Store template share the same Commerce components in Experience Builder.")