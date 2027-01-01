---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4087557a26755fedd7801df69cbf88a459a4b1b88366ee2282d43abb734641a
title: Add the Action to the Person Account Page for the Request Statement Copies Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_the_action_to_the_person_account_page_for_the_request_statement_copies_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_action_to_the_person_account_page_for_the_request_statement_copies_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccb4301a961cfa6d7f08cbc2222a8eef8325556b684bab5c608b1b8665647bf6
description: Add the Request Statement Copies action launcher component to the person account page layout to give your users quick access to the Request Statement Copies Omniscript.
products:
  - Financial Services
release: "264"
---
# Add the Action to the Person Account Page for the Request Statement Copies Service Process

Add the Request Statement Copies action launcher component to the person account page layout to give your users quick access to the Request Statement Copies Omniscript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d324489e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d324489e38 ">To set up the Request Statement Copies service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d324489e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Account, and then select **Account**.
3. Click **Lightning Record Pages** and select **Account Record Page**.
4. Click **Edit**.
5. On the Components tab, add Action Launcher to the record page.
6. In the properties pane, in the Action Launcher Deployment, select the action launcher deployment you created in the Request Statement Copies action.
7. Save your changes.