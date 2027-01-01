---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5458149dbe44115b291973336229e54014acff0a51b493cc0fe9e196651d47b
title: Add the Notify Travel Plans Action to the Card Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_the_action_to_the_card_record_page_for_the_notify_travel_plans_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_action_to_the_card_record_page_for_the_notify_travel_plans_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d16e56ff94ef373f5d682aaec6f4256bc62f1e03793f2d6016b47360238b57e2
description: Give your users quick access to the Notify Travel Plans Omniscript.
products:
  - Financial Services
release: "264"
---
# Add the Notify Travel Plans Action to the Card Record Page

Give your users quick access to the Notify Travel Plans Omniscript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d271472e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d271472e57 ">To add an action to the card page:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d271472e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Issued Card, and then select Issued Card.
3. Click **Lightning Record Pages** and select **Issued Card Record Page**.
    
    If you don't see a record page, create one. See [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&language=en_US).
4. Click **Edit**.
5. In the Components tab, add Action Launcher to the record page.
6. In the properties pane, in the Action Launcher Deployment, select the action launcher deployment name that you created when you [created a Notify Travel Plans action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_notify_travel_plans_action.htm&release=264.0.0&type=5 "Create an action launcher deployment that uses the service process template to give your users quick access to the Notify Travel Plans Omniscript. If you have an existing action launcher deployment, add the Notify Travel Plans Omniscript to it.").
7. Save your changes.