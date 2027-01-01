---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55deb576913a353aee087778b49f05de4a99957cbb6cf65022c72b21488eef06
title: Add Create Group Insurance Quote Flow to Quote Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_digital_health_insurance_add_button_to_quote_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance_add_button_to_quote_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 117ebaabedc5de66bf4b5f534a9396ed540897327eb824335796dd05734972ad
description: To allow users to launch the quote flow directly from a quote record, add the Create Group Insurance Quote action button to the quote page layout.
products:
  - Health
release: "264"
---
# Add Create Group Insurance Quote Flow to Quote Record Page

To allow users to launch the quote flow directly from a quote record, add the Create Group Insurance Quote action button to the quote page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud, Digital Insurance, and Agentforce for Health
                Cloud add-on licenses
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d78867e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78867e64 ">To add a flow-based quick action button to a page layout:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78867e64 ">
              <p>Manage Flows </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Select **Quote**, and then select **Page Layouts**.
3. Select the Quote page layout.
4. In the palette, click **Mobile & Lightning Actions**.
5. Drag **Create Group Insurance Quote**, **Browse Catalog**, and **Account for Quote** into the Salesforce Mobile and Lightning Experience Actions section.
6. Save your changes.