---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d146a376c0ee79921ab8d222511afa3163cd9efdf8ce4b59bd4744a2eaa9ba7
title: Configure Shift Activities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_configure_shift_activities.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_shift_activities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82f7a16cf0f6c0b0b7214f1c081ff973df95769532e88c9104b54824c1f36beb
description: Generate optimized shift activity schedules to redistribute agent tasks based on real-time workload volumes, skills, fatigue parameters, and operational priorities, maximizing task productivity while maintaining balanced service coverage.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Configure Shift Activities

Generate optimized shift activity schedules to redistribute agent tasks based on real-time workload volumes, skills, fatigue parameters, and operational priorities, maximizing task productivity while maintaining balanced service coverage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Workforce Engagement</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35760e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35760e69 ">To configure shift activities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35760e69 ">Workforce Engagement Supervisor</td>

          </tr>
        </tbody>
      </table>

1. Open Service Cloud Command Center, and select **Intraday**.
    
    Ensure that a capacity plan has been associated with the Intraday component.
2. Click **Optimize Activities**.
3. Click **Submit**.
    
    When you run an optimization, current activities are overridden and re-optimized across the next 24 hours using your available shifts and resources.