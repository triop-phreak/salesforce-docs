---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1825a1469a73e180c9eb9f5fcc7a52ba0846f89648d271b80c62b60573919d99
title: Assign Custom Scripts to Life Sciences Workflow Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_workflow_assign_custom_scripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_assign_custom_scripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c620a20454583cdea457fce1a7e5d545462879fff4f232e9e20e505a29496589
description: To enforce business rules throughout a Life Sciences workflow, assign the validation scripts and checklists that apply to each stage object.
products:
  - Life Sciences
release: "264"
---
# Assign Custom Scripts to Life Sciences Workflow Objects

To enforce business rules throughout a Life Sciences workflow, assign the validation scripts and checklists that apply to each stage object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109236e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109236e66 ">To assign custom scripts to workflow objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109236e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Stage object records are created automatically after you create and save a Life Sciences Customer Engagement workflow path. One stage object record is created for each object that has a workflow. Validations and checklists apply to all object types.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Workflow Configuration**, and then select **Stage Objects**.
3. Find the object to apply custom scripts to, and then select **Edit** from the row-level actions.
4. In the Validation Script field, select the custom script that you created for validation.
5. In the Checklist Script field, select the custom script that you created for the checklist items.
6. Save your changes.
    
    After you save your changes, custom scripts run automatically as long as the object has an active workflow.

#### See Also

- [Add Custom Scripts for Life Sciences](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_create_custom_scripts.htm&release=264.0.0&type=5 "Custom scripts help you make sure that Life Sciences records meet your business rules. Each time a user performs an action that's part of a Life Sciences workflow, validation scripts run to prevent incorrect actions or alert users about errors. Checklist scripts show an info icon on Update Record actions so that users can see the next steps to take in the workflow. Visit action validation scripts validate business rules when a user saves, signs, or submits a visit.")
- [Custom Scripts for Life Sciences](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts.htm&release=264.0.0&type=5 "Custom scripts are programmatic tools for data validation across workflow management and visit management in Life Sciences Customer Engagement. Custom scripts are supported on desktop and both online and offline in the Life Sciences Cloud mobile app.")