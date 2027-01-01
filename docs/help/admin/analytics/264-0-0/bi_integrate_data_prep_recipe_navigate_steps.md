---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2baed8a3d31025d39b5947126f0ae6b17435f2d3c3fe9020b8fde9d27049e99c
title: Navigate and Edit Recipe Steps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_data_prep_recipe_navigate_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_navigate_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2c60fa713c3804de36096e11619c0df7798d66f5064f59a068f8ac81ed5870e
description: As you prepare your data, each change you make appears as a recipe step on the left. Think of these steps as your recipe history. You can move back and forward through this history to see how the data looks at different stages of the recipe. If you don’t like what you see, you can edit or remove any step.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Navigate and Edit Recipe Steps

As you prepare your data, each change you make appears as a recipe step on the left. Think of these steps as your recipe history. You can move back and forward through this history to see how the data looks at different stages of the recipe. If you don’t like what you see, you can edit or remove any step.

To access recipe step actions, hover over the step and click ![Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_replication_actions_button.png).

![Recipe step actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_data_prep_recipe_step_actions.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note The actions available for each step depend on the step’s position.

Here’s what the actions do.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:15.89825119236884%">
        <col style="width:84.10174880763115%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160396e56">Action</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160396e59">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d160396e56 ">Edit</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160396e59 ">
            <p>Edit the current step.</p>
            <p style="margin-bottom:0;">You can also edit a step by clicking any
              of the blue values.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d160396e56 ">Go to Start</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160396e59 ">Display the preview data as it was at the start of the recipe, before you added
            any steps. This action is only available for the first step.</td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d160396e56 ">Go to</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160396e59 ">Display the preview data as it was at the current step, before you added any
            subsequent steps.</td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d160396e56 ">Remove</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160396e59 ">Remove the current step.</td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d160396e56 ">Remove all Subsequent</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160396e59 ">Remove all steps after the current step.</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Removing a step can cause subsequent steps to stop working. For example, if you remove a formula field step that is used in a later formula field, CRM Analytics can’t calculate the second formula. When this action happens, the affected step appears in red, with an explanation of the error, alerting you to the need to edit the step.

![Recipe step error](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_data_prep_recipe_step_error.png)