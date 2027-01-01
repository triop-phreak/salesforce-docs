---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9853fcdfae2869916b4edcb5e3a0359e296838badfd3021f67f0399e84260473
title: Add the Automated Action Reminders Component to Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_setup_configure_reminders_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_setup_configure_reminders_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8043f1bffd8dec6e4bc8818c948aa2fd264cdc915cf164c2c809dd985f844ac8
description: If you turned on Allow users to create automated actions in Automated Actions Setup, add the Automated Action Reminders component to relevant record pages with the Lightning App Builder. With the Automated Action Reminders component, users can see when an automated action has been triggered by a record they own, and choose whether to run the action.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Add the Automated Action Reminders Component to Record Pages

If you turned on Allow users to create automated actions in Automated Actions Setup, add the Automated Action Reminders component to relevant record pages with the Lightning App Builder. With the Automated Action Reminders component, users can see when an automated action has been triggered by a record they own, and choose whether to run the action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81536e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81536e80 ">To set up Sales Engagement:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81536e80 ">Customize Application AND Modify All Data</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter **Lightning App Builder** in the Quick Find box, and then select **Lightning App Builder**.
2. Click **Edit** for the Lightning page you want to modify, or create a new page. For Sales Engagement, make sure you update relevant lead, contact, and person account pages.
3. Add the Automated Action Reminders component to the page’s layout.
4. Save your changes.
5. If you’re creating a new page, activate the page and assign it to Sales Engagement users.
6. Repeat the process for other relevant Lightning pages.