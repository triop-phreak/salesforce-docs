---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0979d04e936dd3ce056af7077fec8523a8bc42fe4cb06b3b902c3b69559ef0e6
title: Add the Lock or Unlock Card Action to the Card Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_the_lock_or_unlock_card_action_to_the_card_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_lock_or_unlock_card_action_to_the_card_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bf56088bc890f4ed0bcc51f817e05fccb1877e0b7f2a3e4e04440ea0d9dd719
description: Give your users quick access to the Lock or Unlock Card Omniscript to ensure they manage their card security easily and swiftly.
products:
  - Financial Services
release: "264"
---
# Add the Lock or Unlock Card Action to the Card Record Page

Give your users quick access to the Lock or Unlock Card Omniscript to ensure they manage their card security easily and swiftly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d226837e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d226837e57 ">To add an action to the card page:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d226837e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Issued Card, and then select **Issued Card**.
3. Click **Lightning Record Pages**, and select **Issued Card Record Page**.
    
    If you don't see a record page, create one. See [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&language=en_US).
4. Click **Edit**.
5. On the Components tab, add **Action Launcher** to the record page.
6. In the properties pane, select the action launcher deployment that you created when you [created the Lock or Unlock Card Action.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_lock_or_unlock_card_action.htm&release=264.0.0&type=5 "Create an Action Launcher deployment that uses the service process template to give your users quick access to the Lock or Unlock Card Omniscript. If you already have an action launcher deployment, add the Lock or Unlock Card Omniscript to it.")
7. Save your changes.