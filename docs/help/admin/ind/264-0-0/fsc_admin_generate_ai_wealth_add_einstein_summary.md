---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c281f8953a98e6959db2913194b26a24baf9ba6d24d88777b107767667f5924a
title: Add an Einstein Summary to an Account Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_generate_ai_wealth_add_einstein_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_generate_ai_wealth_add_einstein_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7a4c84bfd1ed41a6529412215b2077b64de4749fc53d811c09b469433ee6bdf
description: To use Einstein Summary, add the Einstein Summary component to an account record page.
products:
  - Financial Services
release: "264"
---
# Add an Einstein Summary to an Account Page

To use Einstein Summary, add the Einstein Summary component to an account record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Starter</strong>,
                <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d277197e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d277197e68 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d277197e68 ">Prompt Template Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d277197e68 ">To use the Einstein Summary component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d277197e68 ">Einstein for Service Innovations permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note You can also add the component to the Tab component.

1. From Setup, in the Quick Find box, enter Lightning App Builder.
2. Select **Account\_Record\_Page** and click **Edit**.
3. Drag the Einstein Summary component to the account record page.
4. Under Prompt Template Name, click **Select**.
5. From the Available column, drag Record Summary to the Selected column.
6. Click **OK**.
7. On Prompt Template Name, click **Select**.
8. Move Client Profile Summary to the Selected section.
9. Click **OK**.
10. Save your changes, and then activate the page, if necessary.