---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bc415dcc5da1476ae906f6b90542695e991b8b175247dc34d9f61c56fba2c2d
title: Add the Action to the Person Account Page for the Manage Standing Instructions Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_the_action_to_the_person_account_page_for_the_manage_standing_instructions_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_action_to_the_person_account_page_for_the_manage_standing_instructions_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efa67e6916ed52c9bba645546f9d7052b06844a53ce45d86ccbad7b620d34549
description: Add the Manage Standing Instructions action launcher component to the person account page layout to give your users quick access to the Manage Standing Instructions Omniscript.
products:
  - Financial Services
release: "264"
---
# Add the Action to the Person Account Page for the Manage Standing Instructions Service Process

Add the Manage Standing Instructions action launcher component to the person account page layout to give your users quick access to the Manage Standing Instructions Omniscript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d145070e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145070e38 ">To set up the Manage Standing Instructions service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145070e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Account, and then select **Account**.
3. Click **Lightning Record Pages** and select **Account Record Page**.
4. Click **Edit**.
5. On the Components tab, add Action Launcher to the record page.
6. In the properties pane, in the Action Launcher Deployment, select the action launcher deployment you created in the Manage Standing Instructions action.
7. Save your changes.