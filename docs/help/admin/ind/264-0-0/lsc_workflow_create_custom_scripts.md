---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f33252f4e189bdd6cabe69a7a063bcf60e1af81e8ff82f2ffe9faedda1e03796
title: Add Custom Scripts for Life Sciences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_workflow_create_custom_scripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_create_custom_scripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 376743d6921ca67bbb6278d16a24987e0123a3b5fb8f39e7a3458b77f9bfdb52
description: Custom scripts help you make sure that Life Sciences records meet your business rules. Each time a user performs an action that's part of a Life Sciences workflow, validation scripts run to prevent incorrect actions or alert users about errors. Checklist scripts show an info icon on Update Record actions so that users can see the next steps to take in the workflow. Visit action validation scripts validate business rules when a user saves, signs, or submits a visit.
products:
  - Life Sciences
release: "264"
---
# Add Custom Scripts for Life Sciences

Custom scripts help you make sure that Life Sciences records meet your business rules. Each time a user performs an action that's part of a Life Sciences workflow, validation scripts run to prevent incorrect actions or alert users about errors. Checklist scripts show an info icon on Update Record actions so that users can see the next steps to take in the workflow. Visit action validation scripts validate business rules when a user saves, signs, or submits a visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69743e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69743e66 ">To configure custom scripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69743e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

First, configure custom scripts for the validations that you want to perform or for the checklists that you want to apply. See [Create Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-introduction.html) and [Custom Scripts for Life Sciences](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts.htm&release=264.0.0&type=5 "Custom scripts are programmatic tools for data validation across workflow management and visit management in Life Sciences Customer Engagement. Custom scripts are supported on desktop and both online and offline in the Life Sciences Cloud mobile app.").

Then, you can deploy the custom scripts from the Admin Console in Life Sciences Customer Engagement.

Custom scripts don't have an Active field. How a script becomes active depends on its type.

- Workflow validation and checklist scripts become active when you assign them to a workflow object.
- [Visit action validation scripts](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_example_visit_action_validation_script.htm&release=264.0.0&type=5 "Visit action validation scripts help make sure that users follow business rules before saving, signing, or submitting a visit. These scripts run when the user selects the Save, Sign, or Submit action.") are active when you add them to your org.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Workflow Configuration**, and then select **Custom Scripts**.
3. Select **New**, and give the script a name.
4. Enter the name of the Lightning web component that you created.
5. Select whether the script is for a checklist, for workflow validation, or for visit action validation.
6. Save your changes.
7. To sync changes to the custom script after you update the Lightning web component, select **Refresh**.

After you configure validation or checklist custom scripts for Life Sciences workflows, [assign them to workflow objects](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_assign_custom_scripts.htm&release=264.0.0&type=5 "To enforce business rules throughout a Life Sciences workflow, assign the validation scripts and checklists that apply to each stage object.") to make them active.