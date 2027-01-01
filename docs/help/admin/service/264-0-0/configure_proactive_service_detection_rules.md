---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1c94f7b5d909ca16c1814942c0f15dc6bde8b6f5047e7617b520ce6ee8121fa
title: Configure Proactive Service Detection Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/configure_proactive_service_detection_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.configure_proactive_service_detection_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 419d50c6b8d0877893b7bb3cd0b66a7f46f1ac38a14c3b9fed7225be3d8a3558
description: Define logic and criteria within Data 360 to identify customers who require outreach based on specific data thresholds or customer signals.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Configure Proactive Service Detection Rules

Define logic and criteria within Data 360 to identify customers who require outreach based on specific data thresholds or customer signals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">LWR</a> and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US&amp;type=5" target="_blank">Aura</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73792e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73792e69 ">To access Data 360 Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73792e69 ">System admin profile OR Data 360 Architect permission set </td>

          </tr>
        </tbody>
      </table>

Make sure that you’ve Data 360 data streams active, necessary Calculated Insights, and an active Service Campaign.

Detection rules continuously monitor your data streams. When a customer record meets your criteria, the rule creates a Service Campaign Member record and triggers the outreach component on your site. For example, a rule triggers when a battery health score falls below 20 percent.

1. From the App Launcher, find and select **Data 360**.
2. Select the **Detection Rules** tab and select **New**.
3. Enter a unique name in the Rule Name field.
4. Select the **Data Model Object** or **Calculated Insight** to monitor.
5. Define the filter criteria in the Condition builder.
6. Select **Create Service Campaign Member** in the Action dropdown menu.
7. Select the relevant Service Campaign.
8. Select **Active** to begin monitoring.
9. Save your changes.