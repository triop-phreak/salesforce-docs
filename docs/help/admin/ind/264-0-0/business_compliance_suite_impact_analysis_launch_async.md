---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3085e6a404e446d10f6079e67da6715a09290e3d6b3c5cb99de5e460dfe629ef
title: Launch Asynchronous Impact Analysis
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_impact_analysis_launch_async.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_impact_analysis_launch_async.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3072eb5a0144c5802dd0f73711eb621bcce329ca2b5a0903b860d998e12364c
description: Use Impact Analysis to find policy clause versions, compliance control versions, and business operation processes that might reference or relate to the selected regulation version or compliance policy version. Launch asynchronous Impact Analysis from a Regulation Version or Compliance Policy Version.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Launch Asynchronous Impact Analysis

Use Impact Analysis to find policy clause versions, compliance control versions, and business operation processes that might reference or relate to the selected regulation version or compliance policy version. Launch asynchronous Impact Analysis from a Regulation Version or Compliance Policy Version.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d3671e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3671e69 ">To use Process Compliance Navigator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3671e69 ">Compliance User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3671e69 ">To set up Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3671e69 ">Data Cloud org: Data Cloud Architect</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3671e69 ">To use prompt templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3671e69 ">Prompt Template User</td>

          </tr>
        </tbody>
      </table>

When you launch Impact Analysis from a Regulation version, it finds impacted policy clause versions, compliance control versions, and business operation processes.

When you launch Impact Analysis from a Policy Version, it finds impacted compliance control versions, and business operation processes.

To launch an asynchronous Impact Analysis, a Regulation Version must have one or more associated active Regulation Clause Versions.

To launch an asynchronous Impact Analysis, a Compliance Policy Version must have one or more associated active Compliance Policy Clause Versions.

You can't launch a new Impact Analysis on a record while one is in progress for it. Wait for the current job to finish before relaunching.

1. From the App Launcher, find and select **Process Compliance Navigator**.
2. Launch Asynchronous Impact Analysis results for Regulation Versions.
    1. From the navigation bar, select **Regulation Version**.
    2. Select a Regulation Version, with associated active Regulation Clause Versions.
    3. Click **Launch Impact Analysis**.
    4. Select the type of records to find impacted records.
        
        Search for impacted policies, compliance controls, and business process records that relate to the regulation version.
    5. Click **Start Analysis**.
        
        View the status in the Impact Analysis section on the Regulation Version record.
3. Launch Asynchronous Impact Analysis results for Compliance Policy Versions.
    1. From the navigation bar, select **Compliance Policy Version**.
    2. Select a Compliance Policy Version, with associated active Compliance Policy Clause Versions.
    3. Click **Launch Impact Analysis**.
    4. Select the type of records to find impacted records.
        
        Search for impacted compliance controls and business process records that relate to the policy version.
    5. Click **Start Analysis**.
        
        View the status in the Impact Analysis section on the Compliance Policy Version record.