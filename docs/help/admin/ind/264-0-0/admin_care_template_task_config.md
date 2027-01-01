---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a7d77491ce3c28fac303d3bb5e632a284822ea33ea234f84eb750320d51f3f0
title: Create a Care Plan Template Task
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_care_template_task_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_care_template_task_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05ea2de875bbab74c5eeb2c3d704bd80ff7fa7a282c3d85e141187c532615f77
description: Tasks are actionable steps a patient can take to achieve a goal and overcome a problem. For a type 2 diabetes patient, a task could be testing blood sugar levels weekly. Each task is assigned to a care team member who makes sure the patient completes the care plan tasks. With a care plan template task, you can easily add predefined tasks for a specific problem to a patient’s care plan. You can create a care plan template task to use in your care plan template, template problem, or template goal.
products:
  - Health
release: "264"
---
# Create a Care Plan Template Task

Tasks are actionable steps a patient can take to achieve a goal and overcome a problem. For a type 2 diabetes patient, a task could be testing blood sugar levels weekly. Each task is assigned to a care team member who makes sure the patient completes the care plan tasks. With a care plan template task, you can easily add predefined tasks for a specific problem to a patient’s care plan. You can create a care plan template task to use in your care plan template, template problem, or template goal.

### Required Editions

Create a template task for a specific care plan template, directly from that template’s related list. You can also create a custom Care Plan Template Tasks tab and add the tab to the Health Cloud custom apps. You can include any additional fields you need to the Care Plan Template Tasks object’s page layout.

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

1. If you’re creating a template task for a specific template, template problem, or template goal directly, go to that record’s related list. And then click **New** for Care Plan Template Tasks.
    
    If you’ve created a custom Care Plan Template Tasks tab, go to App Launcher, select the Care Plan Template Tasks tab, and click **New**.
2. Enter the following:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d207902e92">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d207902e95">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e92 ">
                  <samp class="parmname">Care Plan Template Task Name</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e95 ">Name of the task associated with the care plan template. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e92 ">
                  <samp class="parmname">Subject</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e95 ">The subject or name of the task.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e92 ">
                  <samp class="parmname">Active</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e95 ">Select to activate this care plan task and make it available to apply to a patient
                  or member.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e92 ">
                  <samp class="parmname">Assigned To</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e95 ">Name of the person who’s assigned to the task.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e92 ">
                  <samp class="parmname">Care Plan Template</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e95 ">
                  <p>Name of the care plan template that this task is related to. </p>
                  <p style="margin-bottom:0;">Don’t select values
                    for <strong class="uicontrol">Care Plan Template</strong>, <strong class="uicontrol">Care Plan Template
                      Problem</strong>, and <strong class="uicontrol">Care Plan Template Goal</strong> lookups in the
                    same template task. If you do, you’ll get a validation error. Use only one of these
                    lookups. Also, you’ll get another validation error if you don’t use any of these
                    lookups.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e92 ">
                  <samp class="parmname">Care Plan Template Problem</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e95 ">
                  <p>Name of the template problem that this task is related to. </p>
                  <p style="margin-bottom:0;">Don’t select values
                    for <strong class="uicontrol">Care Plan Template</strong>, <strong class="uicontrol">Care Plan Template
                      Problem</strong>, and <strong class="uicontrol">Care Plan Template Goal</strong> lookups in the
                    same template task. If you do, you’ll get a validation error. Use only one of these
                    lookups. Also, you’ll get another validation error if you don’t use any of these
                    lookups.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e92 ">
                  <samp class="parmname">Care Plan Template Goal</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e95 ">
                  <p>Name of the template goal that this task is related to. </p>
                  <p style="margin-bottom:0;">Don’t select values for
                    <strong class="uicontrol">Care Plan Template</strong>, <strong class="uicontrol">Care Plan Template
                      Problem</strong>, and <strong class="uicontrol">Care Plan Template Goal</strong> lookups in the
                    same template task. If you do, you’ll get a validation error. Use only one of these
                    lookups. Also, you’ll get another validation error if you don’t use any of these
                    lookups.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e92 ">
                  <samp class="parmname">Priority</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e95 ">The priority of the care plan task such as low, normal, or high.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e92 ">
                  <samp class="parmname">Description</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e95 ">A description of the task.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e92 ">
                  <samp class="parmname">Sort Order</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e95 ">Indicates the order in which tasks are sorted in the list of tasks.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e92 ">
                  <samp class="parmname">Status</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e95 ">The status of the care plan task such as in progress, complete, or new.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e92 ">
                  <samp class="parmname">Offset</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207902e95 ">The number of days to add as an offset date. Tasks that have an offset date add the
                  assigned number of days to the task start date. For example, if the care plan start date
                  is December 9 and a task offset is +7 days, the task’s due date is December 16.</td>

              </tr>
            </tbody>
          </table>
3. Click **Save**. The new template task opens in a new tab.