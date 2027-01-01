---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d945961cca50f598d151ac73534f6e037fa87275a299262663b25c28874fad9d
title: Associate Plans and Tasks with a Visit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_key_account_management_associate_visit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_associate_visit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50c33e148dad81ec1b4b1602ca13cce22ebac393aebc5e9f2554be90387f80a3
description: Link your action plan and assessment tasks to a Visit record to mark them as complete.
products:
  - Life Sciences
release: "264"
---
# Associate Plans and Tasks with a Visit

Link your action plan and assessment tasks to a Visit record to mark them as complete.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d237553e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d237553e68 ">To edit assessment tasks and action plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d237553e68 ">Life Sciences Key Account Management permission set</td>

          </tr>
        </tbody>
      </table>

1. Associate an assessment task with a Visit record.
    1. From the App Launcher, find and select **Assessment Tasks**.
    2. Click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_dropdown_object_icon.png) next to the Assessment Task record you want to update, and then click **Edit**.
    3. For Parent, select the Visit record the task is associated with.
    4. Save your changes.
2. Associate an action plan with a Visit record.
    1. From the App Launcher, find and select **Action Plans**.
    2. Click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_dropdown_object_icon.png) next to the Action Plan record you want to update, and then click **Edit**.
    3. For Target Reference Record, select the Visit record the plan is associated with.
    4. Save your changes.

The action plans and assessments tasks appear in the Visit record’s related list.