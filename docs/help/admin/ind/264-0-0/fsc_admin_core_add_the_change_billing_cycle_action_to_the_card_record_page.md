---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c506e5079155991b2fcb04e7ccb374f2be51b3c4cfc4ec1cb68f394a046d5118
title: Add the Change Billing Cycle Action to the Card Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_the_change_billing_cycle_action_to_the_card_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_change_billing_cycle_action_to_the_card_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92427c138e10474d2f20f8aa1f2c9e3c74d49fd4ab8b8fec85063aef92c01d2a
description: Give your users quick access to the Change Billing Cycle Omniscript to ensure that users can easily and swiftly manage their billing cycle.
products:
  - Financial Services
release: "264"
---
# Add the Change Billing Cycle Action to the Card Record Page

Give your users quick access to the Change Billing Cycle Omniscript to ensure that users can easily and swiftly manage their billing cycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d163743e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163743e57 ">To add an action to the card page:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163743e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Issued Card, and then select **Issued Card**.
3. Click **Lightning Record Pages**, and select **Issued Card Record Page**.
    
    If you don't see a record page, create one. See [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&language=en_US).
4. Click **Edit**.
5. On the Components tab, add **Action Launcher** to the record page.
6. In the properties pane, select the action launcher deployment that you created when you [created the Change Billing Cycle action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_change_billing_cycle_action.htm&release=264.0.0&type=5 "Create an Action Launcher deployment that uses the service process template to give your users quick access to the Change Billing Cycle Omniscript. If you have an existing action launcher deployment, add the Change Billing Cycle Omniscript to it.").
7. Save your changes.