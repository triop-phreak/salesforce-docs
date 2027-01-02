---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2312ab665ceba8ccc49282bdd19913be4468202662b3c070fe9b7c7ac538eed7
title: Edit Reason Codes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/customer-service-center/b2c-csc-reason-codes.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-csc-reason-codes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f134bc883c5f85b25ceb8faa5074ce174584af1dfc47d4b64629663872c09b4a
products:
  - B2C Commerce
---
# Edit Reason Codes

Add or edit user-defined reason codes in Business Manager to track line item, order-level, or shipping price adjustments. The agent must have the necessary permissions.

1.  Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Administration** > **Site Development** > **System Object Types**.

2.  On the System Object Type List page, select **PriceAdjustment**.

3.  On the General tab, click the **Attribute Definitions** tab.

4.  On the Attribute Definitions tab, click the **[attribute name]** or the **Edit** button to edit the attribute.

5.  On the Attribute Definition Details page, edit the attributes and click **Apply** to save your changes.

    - Default reason code values are provided.

6.  Manually configure the location of the reason codes field from the Customer Service Center settings.
