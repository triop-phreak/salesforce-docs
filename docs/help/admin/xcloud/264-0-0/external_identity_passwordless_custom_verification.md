---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a002ab194bafbbd7012b3ccbc3da05dd9df892b54c69550f6970d8fcfa82c15
title: Enable Access to Your Custom Identity Verification Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/external_identity_passwordless_custom_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.external_identity_passwordless_custom_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 681bdca3ce6a08162af33874af85dd6a6d56b10e9d01e60fa0a830fa227b02c5
description: After you create an identity verification page, make sure that your users can access it.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Enable Access to Your Custom Identity Verification Page

After you create an identity verification page, make sure that your users can access it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

1. Enable public access to your Visualforce page.
    1. From Setup, in the Quick Find box, enter Sites, and select **All Sites**.
    2. Next to your site name, click **Workspaces**.
    3. In the Workspaces page, select **Administration**, and then select **Pages**.
    4. Click**Go to Force.com**.
    5. Click **Public Access Settings**.
    6. Under Site Visualforce Pages, click **Edit**.
    7. Select the Visualforce page that you created and add it to Enabled Visualforce Pages.
    8. Save your changes.
2. Replace your site’s default identity verification page with your custom Visualforce page.
    1. From Experience Workspaces, select **Administration**, and then select **Login & Registration**.
    2. Under Login Page Setup, for Login Page Type, select **Visualforce Page**.
    3. Use the lookup to find your page and add it to the Login Page Type.
    4. Save your changes.

You now have a custom Visualforce page for identity verification. To customize the verification process, implement Apex methods in your Visualforce page.