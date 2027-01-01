---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f288c6eccffd32c747afd2e0e6d31593d403a0d8097b7ff7be460e399f59b3c
title: Set Up Personalization Features in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_data_graph_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_data_graph_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7992bfba25994cf10c9c2a3e406a744924ecb5cc3fcebb4e98559a49fe82c00d
description: When you personalize marketing messages using merge fields or dynamic content, you can improve the customer experience and increase engagement. Before you can start personalizing content, set up Personalization and configure a data graph based on the Unified Individual object. A data graph is also necessary for personalizing flow decisions.
products:
  - Marketing
release: "264"
---
# Set Up Personalization Features in Marketing Cloud Next

When you personalize marketing messages using merge fields or dynamic content, you can improve the customer experience and increase engagement. Before you can start personalizing content, set up Personalization and configure a data graph based on the Unified Individual object. A data graph is also necessary for personalizing flow decisions.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d82725e55">User permissions needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82725e55 ">To set up Personalization</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82725e55 ">
              <p><span>Data Cloud Architect</span> permission set</p>
              <p>AND</p>
              <p>Salesforce Admin profile</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Marketing Cloud Admin permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82725e55 ">To create a data graph:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82725e55 "><span>Data Cloud Architect</span> permission set</td>

          </tr>
          <tr class="">
            <td data-label="User permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82725e55 ">To select a data graph in <span>Marketing Cloud Next</span> setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82725e55 ">
              <p><span>Data Cloud Architect</span> permission set</p>
              <p>AND</p>
              <p>Salesforce Admin profile</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Marketing Cloud Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

## Set Up Personalization

To create dynamic content in your marketing emails and measure the effectiveness of personalized emails in your marketing campaign, first set up Personalization.

1. From Setup, in the Quick Find box, enter Customer and select **Customer Engagement**.
2. Click **Go to Personalization Setup**.
3. Click **Start Setup**.
4. Select the data space for your marketing data and click **Deploy**.
5. To view personalization metrics, enable CRM analytics and install the Personalization Pipeline Intelligence dashboard.

## Configure a Data Graph

To choose which attributes to use for personalization in marketing content and flow decisions, start with a data graph that’s based on the Unified Individual object. How you configure the data graph determines what data points are available when defining targeting rules for dynamic content or cross object merge fields.

1. In Data 360, [create a data graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&language=en_US) with these customizations.
    1. Select the data space for your marketing data.
    2. For the primary data model object (DMO), select **Unified Individual**, which consolidates an individual’s multiple lead and contact records into one record.
    3. Next to Unified Individual object, click ​​the plus icon to expand the related objects.
        
        ![Under Data Model Objects, a cursor clicks a plus icon next to Unified Individual (Primary Data Model Object)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_datagraph_expandprimaryobject.png)
    4. Add these required fields. Click the plus icon to expand an object, and, in the right panel, select fields for each related object.
        
         
        | Related Object | Required Field |
        | --- | --- |
        | Unified Individual > Unified Link Individual > **Individual** | Individual ID |
        | Unified Individual > Unified Link Individual > Individual > **Contact Point Email** | Email Address |
        | Unified Individual > Unified Link Individual > Individual > **Contact Point Phone** | Telephone Number |
    5. Select any additional objects and fields to use for personalization, such as **Account** > **Account Name**.
        
        Merge fields are designed to accept fields of the data type Text or Date only.
2. From Setup, in the Quick Find box, enter Customer and select **Customer Engagement**.
3. In the Configure Basic Personalization section, from the Data Graph dropdown, select the data graph that you created.
    
    In the Marketing app, without Salesforce Personalization, you can use only one data graph at a time.

Now the objects and fields you selected are available to use in merge fields and flow decisions.

If you edit your data graph or switch to a different data graph in Marketing Cloud Next setup, the updated data graph applies only to future content and campaigns. You can't reuse personalization points created for one data graph with a different data graph.

#### See Also

- [Personalization and Data 360 Setup](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup.htm&language=en_US)
- [Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graphs.htm&language=en_US)