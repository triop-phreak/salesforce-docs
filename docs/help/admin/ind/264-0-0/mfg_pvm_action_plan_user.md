---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d428202e831c521c2c526113f5ce69dfaad784c66458e2e269f99cc5a041c18
title: Determine Tasks to Perform During a Distributor Visit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_pvm_action_plan_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_action_plan_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfdb61136bde851cb44330764ea48f68fe887394589fbfba2a5c8d85d62919ca
description: An action plan defines the tasks to be performed during a visit. Sales managers can create action plan templates to capture frequently performed tasks for specific types of visits. Then, they can create action plans for visits using an action plan template. After they create an action plan for a visit using an action plan template, the tasks in the action plan template are added to the action plan.
products:
  - Manufacturing
release: "264"
---
# Determine Tasks to Perform During a Distributor Visit

An action plan defines the tasks to be performed during a visit. Sales managers can create action plan templates to capture frequently performed tasks for specific types of visits. Then, they can create action plans for visits using an action plan template. After they create an action plan for a visit using an action plan template, the tasks in the action plan template are added to the action plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89751e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89751e66 ">To create action plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89751e66 ">
              <ul>
                <li>Partner Visit Management permission set</li>

                <li>Create access on Visit and Action Plan Template</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Visits**.
2. Open the visit record for which you want to create an action plan.
3. On the Action Plans tab of the visit record page, click **New Plan**.
4. Specify the action plan details.
    1. Enter a name for the action plan.
    2. Search for and select the action plan template that you want to use to create the action plan.
        
        The tasks in the action plan template are added to the action plan. You can only select published action plan templates.
    3. Enter a start date for the association of this template with the visit record.
    4. If needed, select **Skip Nonwork Days for Tasks**.
    5. Click **Next**.
5. Review the tasks that are related to the template, and then save your changes.
    
    ![An action plan record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/pvm_action_plan.png)