---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b58dd16a0101517e56bd7f46602873e57c5171a31db8ee259883bcadc55d142
title: Add Quick Actions to the Account Page Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/fsc_slack_app_get_the_financial_services_cloud_householding_add_quick_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.fsc_slack_app_get_the_financial_services_cloud_householding_add_quick_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f039900288a83448c53df41fe5bad755289a25aed131e3ed89002f2379b81d8
description: Give your users access to launch the flow from the account - household record page layout and to create a Slack channel automatically for that household record.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Add Quick Actions to the Account Page Layout

Give your users access to launch the flow from the account - household record page layout and to create a Slack channel automatically for that household record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions that have Financial Services Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8328e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8328e43 ">To add quick actions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8328e43 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, open **Object Manager**.
2. In the Quick Find box, enter Account, and then select **Account**.
3. Click **Page Layouts**, and then click **Account Layout**.
4. On the palette, select **Mobile & Lightning Actions**.
5. Drag the quick actions to the Salesforce Mobile and Lightning Experience Actions section.
    
    ![Mobile and lightning add actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/fsc_slack_flow_page_layout_add_button.PNG)
6. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)
    
    Note To invoke the flow, users must have access to the underlying object and its fields.