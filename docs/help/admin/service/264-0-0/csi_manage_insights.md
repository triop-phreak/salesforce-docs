---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 042ccef1b2865879bef0c725a15c103fc5541a9d4b0dee07cf249d9fa062529c
title: Set Up Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/csi_manage_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.csi_manage_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db8dcefcae3bdd0690864d8c0689ebdcde61f22dd5a5d09ffd373bc31e499ed8
description: Set up your dashboard insights.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Set Up Insights

Set up your dashboard insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited,</strong> and <strong>Developer</strong> Editions with Data 360 enabled and the Customer Signals Intelligence add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5471e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5471e71 ">To set up insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5471e71 ">Data Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

To turn on clustering, you must [generate insights](https://help.salesforce.com/s/articleView?id=service.task_cxi_channels.htm&release=264.0.0&type=5 "Select standard channels to collect data from customer interactions, such as chat, survey, voice, case, or email.") for Contact Reasons.

1. From Setup, use Quick Find to go to Customer Signals Intelligence.
2. From Manage Insights, click **Set Up**.
3. Agree to the terms of use.
4. Select the AI provider that you want to use.
5. For actionable insights from granular contact reason data, turn on **Clustering Analysis**. The Clustering Transform groups contact reasons into clusters that are visually represented on the [CSI dashboard in a widget](https://help.salesforce.com/s/articleView?id=service.concept_tua_cxi_analytics_dashboard_customer_sentiment_insights.htm&type=5&language=en_US). Every time it runs, the transform generates a new set of clusters. Configuring clustering consumes Data Cloud and Flex credits.
    
    If you choose not to turn on Clustering Analysis, go to step 9.
6. To configure clustering, enter a minimum cluster size. For more focused insights, enter a smaller number to create more clusters by grouping fewer contact reasons. For broader insights, enter a larger number to create fewer clusters by grouping more contact reasons.
7. Select the date from when you want to process contact reasons into clusters. Only insights created on or after this date are used to create clusters.
    
    Use this date to leave out older or invalid insights from clustering. The date also controls how much data is processed and how many Flex credits are used.
8. You can run the [Clustering Transform manually](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_run.htm&type=5&language=en_US) or [schedule it](https://help.salesforce.com/s/articleView?id=service.csi_schedule_clustering.htm&release=264.0.0&type=5 "To ensure that the most up-to-date data is available by a particular time or to run a job during non-business hours, schedule the clustering transform."). Running the clustering transform consumes Data Cloud and Flex credits.
9. Save your changes.

- **[Schedule Clustering](https://help.salesforce.com/s/articleView?id=service.csi_schedule_clustering.htm&release=264.0.0&type=5)**  
    To ensure that the most up-to-date data is available by a particular time or to run a job during non-business hours, schedule the clustering transform.