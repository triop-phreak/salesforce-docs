---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a8d705cd8d3914a764a81d1fe3de13d6d2bfc7779751d4daf119d91626bf593
title: Add the Manage Credit Limit Action to the Card Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_the_manage_credit_limit_action_to_the_card_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_manage_credit_limit_action_to_the_card_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c1fe6abed7febaa0de2e65f35bf21e7b18240a082678f4037bd5c92a42517ff
description: Give your users quick access to the Manage Credit Limit Omniscript. Add the Manage Credit Limit action launcher component to the card record page to make it easier and faster for users to manage their card limits when needed.
products:
  - Financial Services
release: "264"
---
# Add the Manage Credit Limit Action to the Card Record Page

Give your users quick access to the Manage Credit Limit Omniscript. Add the Manage Credit Limit action launcher component to the card record page to make it easier and faster for users to manage their card limits when needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d313232e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d313232e57 ">To add an action to the card record page:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d313232e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Issued Card, and then select **Issued Card**.
3. Click **Lightning Record Pages** and select **Issued Card Record Page**.
    
    If you don't see a record page, create one. See [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&language=en_US).
4. Click **Edit**.
5. On the Components tab, add **Action Launcher** to the record page.
6. In the properties pane, in the Action Launcher Deployment, select the action launcher deployment that you created when you [created the Manage Credit Limit action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_manage_credit_limit_action.htm&release=264.0.0&type=5 "To give your users quick access to the Manage Credit Limit Omniscript, create an Action Launcher deployment that uses the service process template.  If you have an existing Action Launcher deployment, add the Manage Credit Limit Omniscript to it.").
7. Save your changes.