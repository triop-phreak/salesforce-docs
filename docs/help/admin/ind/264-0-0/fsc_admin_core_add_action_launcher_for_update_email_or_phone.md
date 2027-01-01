---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d03b1f94e62bffe90a2fe0ff245687edb1b9332b832d4aecf963b973bb33e10
title: Add the Action to the Person Account Page for the Update Email or Phone Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_action_launcher_for_update_email_or_phone.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_action_launcher_for_update_email_or_phone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d86f85e460efd38bfb12f9b6179e20233f97947768d37795d21e33d6515eb68
description: Add the Update Email or Phone action launcher component to the person account page layout to give your users quick access to the Update Email or Phone Omniscript.
products:
  - Financial Services
release: "264"
---
# Add the Action to the Person Account Page for the Update Email or Phone Service Process

Add the Update Email or Phone action launcher component to the person account page layout to give your users quick access to the Update Email or Phone Omniscript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d291340e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d291340e38 ">To set up the Update Email or Phone service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d291340e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Account, and then select **Account**.
3. Click **Lightning Record Pages**, and select **Account Record Page**.
4. Click **Edit**.
5. On the Components tab, add Action Launcher to the record page.
6. In the properties pane, in the Action Launcher Deployment, select the action launcher deployment you created in the Update Email or Phone action.
7. Save your changes.