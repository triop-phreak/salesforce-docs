---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a28b1ada294ffc14c660f2ce936a93113793eaf607beb741e848cb3348dfa7e
title: Add Actions for Presentations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_add_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_add_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7c948d0184ba09fee154444a7c9b5b570e5f469a18771dbdd1a43a4dbb71ee0
description: Enable field users to open the content library from the account list. Give field users the option to capture medical inquiries or use surveys in the presentation player.
products:
  - Life Sciences
release: "264"
---
# Add Actions for Presentations

Enable field users to open the content library from the account list. Give field users the option to capture medical inquiries or use surveys in the presentation player.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d178675e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178675e68 ">To set up Life Sciences Customer Engagement data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178675e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178675e68 ">To work with field sets and topics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178675e68 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

You create quick actions and custom actions from the Quick and Custom Action Administration tile in the Admin Console. See [Quick and Custom Action Management](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management.htm&release=264.0.0&type=5 "Quick Actions and Custom Actions are shortcuts that provide fast access to key features in the Life Sciences Cloud mobile app. These actions are available directly from record pages, the home page, and custom components.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Make sure to populate the SObject field for each action that you create. If you leave this field blank, users can see duplicate actions with the same name.

## Open Presentations from Accounts

Set up a quick action so that users can open the content library to start presentations from the account list.

1. [Create a quick action](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management.htm&release=264.0.0&type=5 "Quick Actions and Custom Actions are shortcuts that provide fast access to key features in the Life Sciences Cloud mobile app. These actions are available directly from record pages, the home page, and custom components.") with these values.
    
     
    | Field | Value |
    | --- | --- |
    | Action Name | Intelligent Content |
    | Location | Search |
    | SObject | Account |
2. Assign the action to the correct permission sets and profiles.

## Capture Inquiries in the Presentation Player

Set up a quick action so that users can capture medical inquiries in the presentation player from the Life Sciences Cloud mobile app.

1. [Create a quick action](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management.htm&release=264.0.0&type=5 "Quick Actions and Custom Actions are shortcuts that provide fast access to key features in the Life Sciences Cloud mobile app. These actions are available directly from record pages, the home page, and custom components.") with these values.
    
     
    | Field | Value |
    | --- | --- |
    | Action Name | Inquiry |
    | Location | Intelligent Content |
    | SObject | Account |
2. Assign the action to the correct permission sets and profiles.

## Use Surveys in the Presentation Player

Set up a quick action so that users can start or resume surveys in the presentation player from the Life Sciences Cloud mobile app.

1. [Create a quick action](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management.htm&release=264.0.0&type=5 "Quick Actions and Custom Actions are shortcuts that provide fast access to key features in the Life Sciences Cloud mobile app. These actions are available directly from record pages, the home page, and custom components.") with these values.
    
     
    | Field | Value |
    | --- | --- |
    | Action Name | Survey |
    | Location | Intelligent Content |
    | SObject | Account |
2. Assign the action to the correct permission sets and profiles.