---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62ebd02bbf683ec46d53a66b51c568578b5248ebd87419f8e5b9e9a29d3b49f2
title: Enable Net Zero Cloud Automation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_enable_automation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_automation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a69a786a7f5307406c9852ea0e2356d901855a99b9d07d4d7d1ea73231d11d3c
description: You can automate Net Zero Cloud tasks.
products:
  - Net Zero
release: "264"
---
# Enable Net Zero Cloud Automation

You can automate Net Zero Cloud tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6382e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e78 ">To view setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e78 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e78 ">To enable the setting for automatic assignment of carbon footprints to energy use
              records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e78 ">Enable Auto-Assign Carbon Footprint to Energy Use Record</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e78 ">To enable the setting for automatic creation of carbon footprints:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e78 ">Enable Auto-Create Carbon Footprints</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e78 ">To enable the setting for the default reporting year type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e78 ">Manage Default Reporting Year Type</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e78 ">To enable the setting for building energy intensity calculations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e78 ">Edit Building Energy Intensity</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e78 ">To enable the setting for materiality assessment calculations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e78 ">Edit Materiality Assessment</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e78 ">To clone and activate the Calculate Materiality Assessment Topic Scores data
              processing engine job to create and conduct materiality assessment surveys:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e78 ">Manage Materiality Assessments</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Net Zero, and then select **Net Zero Configurations**.
2. Choose the task settings that you want to automate.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d6382e186">Settings</th>
                <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d6382e189">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Settings" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e186 ">General Configurations: Set Default Reporting Year Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e189 ">
                  <p>Set the default reporting year type for the carbon footprint.</p>
                  <p>Picklist Values:</p>
                  <ul>
                    <li>Fiscal Year</li>
                    <li>Calendar Year</li>
                  </ul>
                  <p style="margin-bottom:0;">Default: Calendar Year</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Settings" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e186 ">Auto-Assign Carbon Footprints: Assign Carbon Footprint to Energy Use
                  Records</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e189 ">
                  <p>Assign a carbon footprint automatically to the energy use records based on the
                    emissions source and date range.</p>
                  <p style="margin-bottom:0;">Default: Off</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Settings" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e186 ">Auto-Assign Carbon Footprints: Auto-Create Carbon Footprints</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e189 ">
                  <p>Create carbon footprints automatically for the selected reporting year type if a
                    carbon footprint doesn’t exist for a particular asset within the reporting
                    period.</p>
                  <p style="margin-bottom:0;">Default: Off</p>
                </td>

              </tr>



              <tr class="">
                <td data-label="Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e186 ">Building Energy Intensity (BEI) Setup: Set Data Processing Engine</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e189 ">
                  <p>Set the data processing engine job name for building energy intensity
                    calculations.</p>
                  <p style="margin-bottom:0;">For more information about the Calculate Building Energy Intensity data
                    processing job, see <a href="https://help.salesforce.com/s/articleView?id=ind.netzero_setup_learn_about_net_zero_cloud_data_processing_engine_templates.htm&amp;release=264.0.0&amp;type=5" title="Net Zero Cloud provides Data Processing Engine templates to process high-volume calculations based on custom or standard objects. After you copy and activate the templates, run the Data Processing Engine jobs and track their execution by using Monitor Workflow Services.">Learn About <span>Net Zero Cloud</span> Data Processing Engine Templates</a>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e186 ">Setup
                  Materiality Assessment: Set Data Processing Engine</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6382e189 ">
                  <p>Clone the Calculate Materiality Assessment Topic Scores data processing engine job
                    and set the cloned job name for scoring materiality assessment.</p>
                  <p style="margin-bottom:0;">Default: Off</p>
                </td>

              </tr>
            </tbody>
          </table>

When your users create an energy use record without the carbon footprint information, you can automatically assign or create a carbon footprint. See [Conditions for Automatic Creation of Carbon Footprints](https://help.salesforce.com/articleView?id=netzero_manager_conditions_for_auto_carbon_footprint_creation.htm&language=en_US).