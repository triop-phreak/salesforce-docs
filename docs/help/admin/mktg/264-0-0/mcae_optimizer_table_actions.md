---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e4d8ac9be63ee94dbbef609d66dbe3223155c390556d13403bc5c58277bcd0e
title: Pause or Resume In-Progress Actions in Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_optimizer_table_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_optimizer_table_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21b32cad4767d4e4515fe4afd72d4d3007fba41305f646abd0bc89fc57490b49
description: Pause and resume actions that are processing in your business unit. For example, if you see that there’s an action in progress to archive prospects, you can pause that action to prioritize a critical list email send. When an action is paused, the system reprioritizes to focus on the remaining active jobs. You can also cancel an action.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Pause or Resume In-Progress Actions in Account Engagement

Pause and resume actions that are processing in your business unit. For example, if you see that there’s an action in progress to archive prospects, you can pause that action to prioritize a critical list email send. When an action is paused, the system reprioritizes to focus on the remaining active jobs. You can also cancel an action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57846e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57846e58 ">To use Optimizer:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57846e58 "><span>Account Engagement Administrator role</span> or a
              custom <span>Account Engagement</span> role with these user permissions: View
              Optimizer, View Pending Table Actions, Delete Automation Rules, and Delete
              Lists</td>

          </tr>
        </tbody>
      </table>

Only actions that take longer to process appear in the Table Action Manager.

1. Open Optimizer.
    1. In Account Engagement, select **Admin** and then select **Optimizer**.
    2. In the Lightning app, select **Account Engagement Settings** and then select **Optimizer**.
2. Under Maintenance Resources, click **Table Action Manager**.
3. Use the action menu to pause, resume, or cancel an action.