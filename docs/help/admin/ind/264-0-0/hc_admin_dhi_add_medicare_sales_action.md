---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a27bd32876a90392aaf8ffc973eab4fffbbccd1b77b571712c2666c566fe4cd
title: Add the Start Medicare Sales Flow Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_dhi_add_medicare_sales_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_add_medicare_sales_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a96f5a326cbded2db51b24a927ece5d565961ef836e45023d53554b4babbdc8
description: Add the Start Medicare Sales Flow action to the Person Accounts record page.
products:
  - Health
release: "264"
---
# Add the Start Medicare Sales Flow Action

Add the Start Medicare Sales Flow action to the Person Accounts record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d65247e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65247e65 ">To add a flow-based quick action button to a page layout:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65247e65 ">
              <p>Manage Flows </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Select **Account**.
3. Select **Page Layouts**.
4. Select your specific Person Account Page Layout.
5. Click **Mobile & Lightning Actions** in the palette.
6. Drag the Start Medicare Sales action into the Salesforce Mobile and Lightning Experience Actions section.
7. Save your changes.