---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbde65ec37bd71a0bcd93b1c4e45319b678197f6656085c12f964879d6fbf21b
title: Add the Action to the Person Account Page for the Order Checkbook Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_the_action_to_the_person_account_page_for_the_order_checkbook_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_action_to_the_person_account_page_for_the_order_checkbook_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36f0e930426cda0ad4e79ef7e66bfcb9593e0f9093c6f10474456317d6139214
description: Add the Order Checkbook action launcher component to the person account page layout to give your users quick access to the Order Checkbook Omniscript.
products:
  - Financial Services
release: "264"
---
# Add the Action to the Person Account Page for the Order Checkbook Service Process

Add the Order Checkbook action launcher component to the person account page layout to give your users quick access to the Order Checkbook Omniscript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d230564e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d230564e38 ">To set up the Order Checkbook service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d230564e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Account, and then select **Account**.
3. Click **Lightning Record Pages** and select **Account Record Page**.
4. Click **Edit**.
5. On the Components tab, add Action Launcher to the record page.
6. In the properties pane, in the Action Launcher Deployment, select the action launcher deployment you created in the Order Checkbook action.
7. Save your changes.