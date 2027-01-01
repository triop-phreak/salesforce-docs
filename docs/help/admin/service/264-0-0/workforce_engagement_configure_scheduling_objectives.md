---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3cf53721104c9f5e08a69192cb03c0732e3552308b197744e27d3c98c69e3b5
title: Configure Scheduling Objectives
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_configure_scheduling_objectives.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_scheduling_objectives.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b08d3038e816c9e64cc9b05a857ba6388f9e7221b7e5e87ed6df7af495a2667
description: Establish maximum thresholds for continuous high-effort tasks and enforce required rest intervals during agent shifts.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Configure Scheduling Objectives

Establish maximum thresholds for continuous high-effort tasks and enforce required rest intervals during agent shifts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Workforce Engagement</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74741e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74741e69 ">To configure scheduling objectives:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74741e69 ">Workforce Engagement Planner</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Scheduling Objectives in the Quick Find box, and click **New**.
2. Enter a descriptive name in Scheduling Objective Name (e.g., Max Continuous Calls).
3. Set Scheduling Objective Type to Fatigue and Scheduling Category to Shift.
4. Select a Limit Type:
    
    - Activity Count: Limits the maximum consecutive instances of a high-effort task.
    - Duration: Limits the maximum continuous time spent on a high-effort task.
5. Select the target Activity Type (e.g., Calls).
6. Enter values for Maximum Activity Count / Duration and Minimum Rest Time in Minutes.
7. Click **Save**.