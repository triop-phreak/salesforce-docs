---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 352e54582773dc0aa322cb5c92bff6bb11d3bc201a2517c61df9debc0a3eefae
title: Using Generative AI Capabilities to Gain Deeper Insights into Service Level Objective Customer Queries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_using_gen_ai_capabilities_to_gain_deeper_insights_into_slo_customer_queries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_using_gen_ai_capabilities_to_gain_deeper_insights_into_slo_customer_queries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26194887565d5db285b3458c329d6ae437114c199488a92409f9c4ae5f15e217
description: When customers contact you about service degradation, employ Einstein generative AI to analyze the Service Level Objective (SLO) data obtained from Data 360. For example, when usage data indicates that SLO thresholds are exceeded, Einstein can analyze the specific times and frequency of these breaches. It calculates the number of intervals where the asset was non-compliant and the percentage of time the asset’s performance didn’t meet the SLO. In cases where the customer experiences service degradation due to overuse, you can also identify opportunities to recommend plan upgrades to customers to prevent service performance issues and ensure a smoother user experience.
products:
  - Communications
release: "264"
---
# Using Generative AI Capabilities to Gain Deeper Insights into Service Level Objective Customer Queries

When customers contact you about service degradation, employ Einstein generative AI to analyze the Service Level Objective (SLO) data obtained from Data 360. For example, when usage data indicates that SLO thresholds are exceeded, Einstein can analyze the specific times and frequency of these breaches. It calculates the number of intervals where the asset was non-compliant and the percentage of time the asset’s performance didn’t meet the SLO. In cases where the customer experiences service degradation due to overuse, you can also identify opportunities to recommend plan upgrades to customers to prevent service performance issues and ensure a smoother user experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer editions</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59435e68">Required User
              Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d59435e68 ">To use Generative AI Capabilities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59435e68 ">
              <p>Service Console for Communications </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Business Processes for
                Communications</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_important.png)

Important This feature will be replaced by an Agentforce-based version in the Winter '26 release. If you're interested in using the Agentforce-based version of this feature, contact Salesforce.

Before you begin

- [Enable Einstein for Communications](https://help.salesforce.com/s/articleView?id=ind.comms_enable_einstein_for_communications_and_service_console.htm&language=en_US)
- [Set Up Data 360 Communications Cloud](https://help.salesforce.com/s/articleView?id=ind.comms_configure_settings_before_using_data_cloud_for_communications_cloud.htm&release=264.0.0&type=5 "Before you use the Communications Cloud data model objects, complete the basic setup required to work in Data 360. You must set up Data 360, enable the required Communications Cloud features, connect Data 360 to your Salesforce CRM org, and configure the security permissions.")
- [Create and Set Up Calculated Insight Object to Trigger Service Level Objective Notification Flow](https://help.salesforce.com/s/articleView?id=ind.comms_create_and_set_up_calculated_insight_object_to_trigger_slo_notification_flow.htm&release=264.0.0&type=5 "To get real-time insights based on your business data, create a calculated insight object and use them to trigger service level objective notifications flow.")
- [Customize Service Level Objective and Network Usage Data Fields](https://help.salesforce.com/s/articleView?id=ind.comms_customize_service_level_objective_and_network_usage_data_fields.htm&release=264.0.0&type=5 "To ensure that you prompt includes all the fields required for analysis, customize service level objective (SLO) data fields and network usage data fields.")

1. From the App Launcher, find and select **Communications Service Console**.
2. On the Accounts tab, select the customer’s account.
3. On the customer’s account record page, click **Assets**.
    
    The SLO Analysis Assistant appears.
4. For the asset that you want to check the SLO status of, expand the Manage menu and select **SLO status**.
5. To see a summarized analysis, select **SLO Analysis** as the inquiry type.
6. To see a detailed analysis, select **Detailed SLO Analysis** as the inquiry type.
    
    Based on your selection, the analysis appears.
7. Enter any questions you need further clarity on, and then click ![Service level objective send button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/SLO_Send.png)