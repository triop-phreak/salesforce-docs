---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3da4ad30fd187cfb206bbe6f1eea93cf0a0ded17f6437bd8183bdae1a95856dc
title: Add Quick Actions to the Financial Deal Page Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/fsc_slack_app_add_quick_actions_to_the_financial_deal_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.fsc_slack_app_add_quick_actions_to_the_financial_deal_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0788d463e1389111942296abb20fe5e11a0c51c88943fbc2e5941e02de4d0817
description: Give your users access to launch the flow from the financial deal record page layout and to create a Slack channel automatically for that deal record.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Add Quick Actions to the Financial Deal Page Layout

Give your users access to launch the flow from the financial deal record page layout and to create a Slack channel automatically for that deal record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions that have Financial Services Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12204e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12204e43 ">To add quick actions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12204e43 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, open **Object Manager**.
2. In the Quick Find box, enter Financial Deal, and then select **Financial Deal**.
3. Click **Page Layouts**, and then click **Financial Deal Layout.**
4. On the palette, select **Mobile & Lightning Actions**.
5. Drag the quick actions to the Salesforce Mobile and Lightning Experience Actions section.
6. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)
    
    Note To invoke the flow, users must have access to the underlying object and its fields.