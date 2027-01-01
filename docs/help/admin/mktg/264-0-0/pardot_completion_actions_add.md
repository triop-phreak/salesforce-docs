---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d173b5139285d6cf77362d8a644395fd2dc6202b284ddd0f843e706872ea5385
title: Add Completion Actions to Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_completion_actions_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_completion_actions_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0a40fcd91e849beefdc82df345ad7abbe653a61da46380e9a68423e8f728221
description: Add completion actions to your Account Engagement assets to take action when prospects interact with them. You can combine standard and conditional actions on a single asset. Completion actions are available on forms, form handlers, files, custom redirects, emails, and page actions. Conditional completion actions aren’t available for classic emails.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add Completion Actions to Assets

Add completion actions to your Account Engagement assets to take action when prospects interact with them. You can combine standard and conditional actions on a single asset. Completion actions are available on forms, form handlers, files, custom redirects, emails, and page actions. Conditional completion actions aren’t available for classic emails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82225e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82225e59 ">To add completion actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82225e59 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

When adding completion actions to assets, keep these limits in mind.

- You can have up to 15 total completion actions on an asset.
- You can have up to 6 conditional groups.
- Each conditional group can have only 1 prospect condition.

1. Navigate to completion actions for the asset you’re working with.
    1. For forms, edit the asset and select the **Completion Actions** step in the setup flow.
    2. For classic emails, click **Edit Completion Actions** on the record home. Conditional actions aren’t available for classic emails.
    3. For enhanced emails, click **Send** on the record home to edit the send settings and add completion actions.
    4. For form handlers, custom redirects, files, and page actions, edit the asset and scroll to the Completion Actions section.
2. If you’re adding actions to an email, choose at least one trigger. You can trigger actions based on when prospects open the email, click a link in the email, or unsubscribe via the email.
3. Use the dropdown menus to select actions and add required details. To add standard actions, click **+Add Action**.
4. To add a conditional action, click **+Add Conditional Group**. Then, use the dropdowns to specify prospect criteria, select actions, and add required details.
5. To add another action in the same conditional group, click **+Add Action to Group**.
6. Save your work.