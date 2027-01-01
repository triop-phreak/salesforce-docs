---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e740f86c047c8eb0ab1ebe455f627b808b0ed3fd8b89de7c53880a4b693ff4a9
title: Add the Sharing Button to Page Layouts for Compliant Data Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_cds_add_sharing_button.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_add_sharing_button.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c405ed37301ca3380f0a1c3b01f04c48186390785b39dfc3743f78243dce821a
description: Use the Sharing button on page layouts to allow users to review the detailed sharing rows in effect for those records in Salesforce Classic.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add the Sharing Button to Page Layouts for Compliant Data Sharing

Use the Sharing button on page layouts to allow users to review the detailed sharing rows in effect for those records in Salesforce Classic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

1. From Setup, open Object Manager, and select the object you want to add the participant related list to, such as Accounts. Then click Page Layouts.
2. Click **Edit** next to the layout you want to change.
3. In the object palette, select **Buttons**.
4. Drag the **Sharing** tile into the button list in the **Account Detail** section.
    
    ![Drag the Sharing button into the Standard buttons list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-compliant_data_sharing-264-0-0-production-enus/87611f8a-40dd-43fc-92d2-8fc79a0ab307/compliant_data_sharing/images/fsc_cds_add_sharing_button.png)
5. Click **Save** on the object palette.
6. Repeat steps 1 through 5 to update page layouts for the other participant objects.

#### See Also

- [Why can’t I see the Sharing button on a record in Salesforce Classic?](https://help.salesforce.com/articleView?id=faq_general_why_cant_i_see_the_sharing.htm&language=en_US)