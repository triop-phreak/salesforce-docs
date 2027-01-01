---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35883c7f01dc4c29d5d7fa68693e1364ff803d4f87510b79f4af136c65276e35
title: Add the Initiate Automated Customer Account Transfer Action to the Account Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_acat_add_acat_action_account_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_acat_add_acat_action_account_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1685ab029468211570158dbce7d5a24131ff4255a05d944082c8c83ff1bdffb5
description: Give your users quick access to the Initiate Automated Account Transfer Omniscript by adding the Initiate Automated Customer Account Transfer Action Launcher component to the account page layout.
products:
  - Financial Services
release: "264"
---
# Add the Initiate Automated Customer Account Transfer Action to the Account Page

Give your users quick access to the Initiate Automated Account Transfer Omniscript by adding the Initiate Automated Customer Account Transfer Action Launcher component to the account page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d247416e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d247416e71 ">To add an action to the account page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d247416e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Account, and then select **Account**.
3. Click **Lightning Record Pages** and select **Account Record Page**.
4. Click **Edit**.
5. In the Components tab, add **Action Launcher** to the record page.
6. In the properties pane, in the Action Launcher Deployment, select the action launcher deployment name that you created when you [created the Initiate Automated Customer Account Transfer action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_acat_create_initiate_acat_action.htm&release=264.0.0&type=5 "Create an Action Launcher deployment that uses the service process template to give your users quick access to the Initiate Automated Customer Account Transfer Omniscript. If you already have an Action Launcher deployment, add the Initiate Automated Customer Account Transfer Omniscript to it.").
7. Save your changes.