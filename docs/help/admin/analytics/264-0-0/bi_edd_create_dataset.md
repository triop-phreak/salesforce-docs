---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dfcd966e381ef442ea4310c5d6616799fced3fd40a3c5e47e406400ef4bf297b
title: Create a Model from a Dataset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_create_dataset.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_create_dataset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12aa0098b9b8b6d7ec6544e33f28c34db435825b9ab3158c60a428ecdc89cf1e
description: Create a model to uncover the meaningful relationships among variables in a CRM Analytics dataset. Einstein Discovery augments your analysis by quickly sifting through huge amounts of data to uncover statistically significant correlations for you to investigate further.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Create a Model from a Dataset

Create a model to uncover the meaningful relationships among variables in a CRM Analytics dataset. Einstein Discovery augments your analysis by quickly sifting through huge amounts of data to uncover statistically significant correlations for you to investigate further.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66595e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66595e75 ">To create a model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66595e75 ">Create and Update Einstein Discovery Models</td>

          </tr>
        </tbody>
      </table>

There are three ways in which to launch the **Create Model** command:

- From the **Create** menu. When prompted, choose **Create from Dataset**.
- While viewing a lens.
- From the dataset dropdown, as described in step 1 that follows.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note You cannot create models from live datasets, which are described in [Explore Data Directly in Snowflake](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_direct_data_snowflake.htm&release=264.0.0&type=5 "After you complete setup, CRM Analytics Direct Data for Snowflake lets you run queries on the dataset associated with the connection in real time. You can also build dashboard charts and tables based on the queries you run on Snowflake data.").

1. **[Select a Dataset](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_setup_dataset.htm&release=264.0.0&type=5)**  
    Select the CRM Analytics dataset that contains the data you want to analyze.
2. **[Configure Model](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_setup_start.htm&release=264.0.0&type=5)**  
    Select the goal, title, and location for your model.
3. **[Select Model Options](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_setup_options.htm&release=264.0.0&type=5)**  
    Choose how you want to select the fields in your dataset to analyze. Einstein can select the fields for you automatically, or you can select and configure them manually.
4. **[Select Data Options](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_setup_data.htm&release=264.0.0&type=5)**  
    Manually select and configure the variables in your dataset for Einstein to analyze and use to build a predictive model.
5. **[Analyze Data](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_setup_analyze.htm&release=264.0.0&type=5)**  
    Einstein Discovery prepares your model, analyzes your data, and displays its progress along the way.