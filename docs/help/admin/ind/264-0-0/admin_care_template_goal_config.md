---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c1d9ef26ba2f620470b4995c25a605e79d4f5573c6328fdb6eaf8928dfbea3b
title: Create a Care Plan Template Goal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_care_template_goal_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_care_template_goal_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 588d10a6b80feeb0c152347f1ed835aa209091d21acad9a1753122c47ecaac4c
description: Care plan template goals are common health targets that care coordinators can reuse in different care plans. Care coordinators can add predefined goals to a patient’s care plan, saving time and effort. For example, a care plan template goal for patients with type 2 diabetes is Dietary Changes, with details of low-sugar meal plans. You can create a care plan template goal to use in your care plan template or template problem.
products:
  - Health
release: "264"
---
# Create a Care Plan Template Goal

Care plan template goals are common health targets that care coordinators can reuse in different care plans. Care coordinators can add predefined goals to a patient’s care plan, saving time and effort. For example, a care plan template goal for patients with type 2 diabetes is Dietary Changes, with details of low-sugar meal plans. You can create a care plan template goal to use in your care plan template or template problem.

### Required Editions

Create a template goal for a specific care plan template, directly from that template’s related list. You can also create a custom Care Plan Template Goals tab and add the tab to the Health Cloud custom apps. You can include any additional fields you need to the Care Plan Template Goals object’s page layout.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. If you’re creating a template goal for a specific template or template problem directly, go to that record’s related list. And then click **New** for Care Plan Template Goals.
    
    If you’ve created a custom Care Plan Template Goals tab, go to App Launcher, select the Care Plan Template Goals tab, and click **New**.
2. Provide the information that makes up the care plan template goal.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d239380e92">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d239380e95">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d239380e92 ">
                  <samp class="parmname">Care Plan Template Goal Name</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d239380e95 ">Name of the goal associated with the care plan template. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d239380e92 ">
                  <samp class="parmname">Description</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d239380e95 ">Provide a brief description of the template and its intended use. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d239380e92 ">
                  <samp class="parmname">Active</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d239380e95 ">Select to activate this care plan goal and make it available to apply to a patient
                  or member.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d239380e92 ">
                  <samp class="parmname">Sort Order</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d239380e95 ">Indicates the vertical order in which this goal appears within the list of goals.
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d239380e92 ">
                  <samp class="parmname">Priority</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d239380e95 ">The priority of the care plan goal such as low, normal, or high.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d239380e92 ">
                  <samp class="parmname">Care Plan Template</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d239380e95 ">
                  <p>Name of the care plan template this goal is related to. </p>
                  <p style="margin-bottom:0;">Don’t select values for
                    both <strong class="uicontrol">Care Plan Template</strong> and <strong class="uicontrol">Template
                      Problem</strong> lookups in the same template goal. If you do, you’ll get a
                    validation error. Use only one of these lookups. Also, you’ll get another validation
                    error if you don’t use either of these lookups.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d239380e92 ">
                  <samp class="parmname">Template Problem</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d239380e95 ">
                  <p>Name of the template problem this goal is related to. </p>
                  <p style="margin-bottom:0;">Don’t select values for
                    both <strong class="uicontrol">Template Problem</strong> and <strong class="uicontrol">Care Plan
                      Template</strong> lookups in the same template goal. If you do, you’ll get a
                    validation error. Use only one of these lookups. Also, you’ll get another validation
                    error if you don’t use either of these lookups.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d239380e92 ">
                  <samp class="parmname">Category</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d239380e95 ">Indicates the category of goals the template goal belongs to.</td>

              </tr>
            </tbody>
          </table>
3. Click **Save**. The new template goal opens in a new tab.