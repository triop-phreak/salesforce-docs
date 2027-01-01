---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c265193cd09ce6f0aad3da9aaa9cfacab152cb764c2f3ce55bd2e529b33455a
title: Add the Action to the Person Account Page for the Stop Check Payment Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_action_launcher_for_stop_check_payment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_action_launcher_for_stop_check_payment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fd3c5de7cf502ca9a7e33f0cd85750f90a65a9c3471b4b4ebb75c76e4cf9656
description: Add the Stop Check Payment action launcher component to the person account page layout to give your users quick access to the Stop Check Payment Omniscript.
products:
  - Financial Services
release: "264"
---
# Add the Action to the Person Account Page for the Stop Check Payment Service Process

Add the Stop Check Payment action launcher component to the person account page layout to give your users quick access to the Stop Check Payment Omniscript. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d228641e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d228641e38 ">To set up the Stop Check Payment service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d228641e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Account, and then select **Account**.
3. Click **Lightning Record Pages** and select **Account Record Page**.
4. Click **Edit**.
5. On the Components tab, add Action Launcher to the record page.
6. In the properties pane, in the Action Launcher Deployment, select the action launcher deployment you created in the Stop Check Payment action.
7. Save your changes.