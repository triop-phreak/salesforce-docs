---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c33a111cc330cb470417a946881df233cc90fa2955aef81af8aeb92084f18ce
title: Add the Set Up Required Minimum Distribution Action to the Account Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_required_minimum_distribution_add_action_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_add_action_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 990ab27df5ab382af562083f23808657234c88e5965924e66f328122cd1ecc43
description: Give your users quick access to the Set Up Required Minimum Distribution Omniscript by adding the Set Up Required Minimum Distribution action launcher component to the account page layout.
products:
  - Financial Services
release: "264"
---
# Add the Set Up Required Minimum Distribution Action to the Account Page

Give your users quick access to the Set Up Required Minimum Distribution Omniscript by adding the Set Up Required Minimum Distribution action launcher component to the account page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d133915e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133915e57 ">To add an action to the account page:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133915e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Account, and then select **Account**.
3. Click **Lightning Record Pages**, and select **Account Record Page**.
4. Click **Edit**.
5. On the Components tab, add **Action Launcher** to the record page.
6. In the properties pane, select the action launcher deployment that you created when you [created the Set Up Required Minimum Distribution action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_create_action.htm&release=264.0.0&type=5 "Create an Action Launcher deployment that uses the service process template to give your users quick access to the Set Up Required Minimum Distribution Omniscript. If you already have an action launcher deployment, add the Set Up Required Minimum Distribution Omniscript to it.").