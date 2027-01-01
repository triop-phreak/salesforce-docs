---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4715fc4934ebeaa75b9ea68747d6a4962e4cb1a6acd96ef0148ae32810aa135
title: Launch Synchronous Impact Analysis
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_impact_analysis_launch_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_impact_analysis_launch_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9014c26ae22616697f1612cb59e250c58c77324d89419b2ae3d66e815042dd0
description: Use Impact Analysis to find policy clause versions, compliance control versions, and business operation processes that might reference or relate to a regulation clause version or a policy clause version. Launch synchronous Impact Analysis from a specific Regulation Clause Version or Compliance Policy Clause Version.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Launch Synchronous Impact Analysis

Use Impact Analysis to find policy clause versions, compliance control versions, and business operation processes that might reference or relate to a regulation clause version or a policy clause version. Launch synchronous Impact Analysis from a specific Regulation Clause Version or Compliance Policy Clause Version.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d7007e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e68 ">To use Process Compliance Navigator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e68 ">Compliance User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e68 ">To set up Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e68 ">Data Cloud org: Data Cloud Architect</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e68 ">To use prompt templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e68 ">Prompt Template User</td>

          </tr>
        </tbody>
      </table>

When you launch Impact Analysis from a Regulation clause version, it finds impacted policy clause versions, compliance control versions, and business operation processes.

When you launch Impact Analysis from a policy clause version, it finds impacted compliance control versions and business operation processes.

1. From the App Launcher, find and select **Process Compliance Navigator**.
2. Launch Synchronous Impact Analysis results for Regulation Versions.
    1. From the navigation bar, select **Regulation Version**.
    2. Select a Regulation Version, and then a Regulation Clause Version.
    3. Click **Launch Impact Analysis**.
    4. Select the type of records to find impacted records.
        
        Search for impacted policies, compliance controls, and business process records that relate to the regulation clause version.
    5. Click **Start**.
        
        View the impacted records.
3. Launch Synchronous Impact Analysis results for Compliance Policy Versions.
    1. From the navigation bar, select **Compliance Policy Version**.
    2. Select a Compliance Policy Version, and then a Compliance Policy Clause Version.
    3. Click **Launch Impact Analysis**.
    4. Select the type of records to find impacted records.
        
        Search for impacted policies, compliance controls, and business process records that relate to the compliance policy clause version.
    5. Click **Start**.
        
        View the impacted records.