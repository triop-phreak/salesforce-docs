---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 298d79e0b0d800039c5f05f4f2c7c0f80e2bd9515589f031379ff7c6072ee488
title: Display Key Cadence Fields on List Views
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_setup_configure_list_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_setup_configure_list_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c9bc6ee3107fd5b78aae3df8ac934b2f0e57eabf1bcc6af365e9bea9333e905
description: Make sure that users can see the Cadence and Cadence Assignee fields in relevant list views. You can also create a list view that shows only records linked to a cadence.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Display Key Cadence Fields on List Views

Make sure that users can see the Cadence and Cadence Assignee fields in relevant list views. You can also create a list view that shows only records linked to a cadence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d148387e83">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148387e83 ">To set up Sales Engagement:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148387e83 ">Customize Application AND Modify All Data</td>

          </tr>
        </tbody>
      </table>

1. Go to the list view where you want to expose the fields.
    
    If you’re using the sales console, switch out of the split view to see the List View Controls.
2. Select List View Controls, and then click **Select Fields to Display**.
    
    Not all list views are editable, such as the Recently Viewed list view.
3. Add the Cadence and Cadence Assignee fields to the top of the Visible Fields list.
4. Save your changes.
5. Repeat the process for other relevant list views.
    
    For Sales Engagement, update the lead, contact, and person account list views.