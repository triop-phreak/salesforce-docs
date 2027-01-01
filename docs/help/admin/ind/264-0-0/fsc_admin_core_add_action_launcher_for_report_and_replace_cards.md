---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bc1390491e9aaea2a1272f627d3b95c2b467e48a84d612264df71a84246227d
title: Add the Action to the Person Account Page for the Report and Replace Cards Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_action_launcher_for_report_and_replace_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_action_launcher_for_report_and_replace_cards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17758b3611dda18c79b44c52128ad7c1599f5d2673aa1b976812ad530a4563c1
description: Add the Report and Replace Cards action launcher component to the person account page layout to give your users quick access to the Report and Replace Cards Omniscript.
products:
  - Financial Services
release: "264"
---
# Add the Action to the Person Account Page for the Report and Replace Cards Service Process

Add the Report and Replace Cards action launcher component to the person account page layout to give your users quick access to the Report and Replace Cards Omniscript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d335102e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d335102e38 ">To set up the Report and Replace Cards service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d335102e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Account, and then select **Account**.
3. Click **Lightning Record Pages** and select **Account Record Page**.
4. Click **Edit**.
5. On the Components tab, add Action Launcher to the record page.
6. In the properties pane, in the Action Launcher Deployment, select the action launcher deployment you created in the Report and Replace Cards action.
7. Save your changes.