---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71381f81d1c4c17b0876d165c0fdb33e7daa05182af752a9cdcbd17a61f8be97
title: Create a Data 360 Salesforce CRM Connection for Sales Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_insights_data_cloud_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_insights_data_cloud_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79c066f624d281e9d6f307b1c3da685b34de963e50d0b932b5bb717e9ddd2ed3
description: Step 1 for setting up Sales Insights is to verify that your Salesforce org is connected in Data 360.
products:
  - Sales Cloud
release: "264"
---
# Create a Data 360 Salesforce CRM Connection for Sales Insights

Step 1 for setting up Sales Insights is to verify that your Salesforce org is connected in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales in <strong>Max Edition</strong> and <strong>Agentforce 1 Edition</strong>, or with Agentforce for Sales Add-On license in <strong>Core</strong>, <strong>Advanced</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5444e86">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5444e86 ">To set up Sales Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5444e86 ">Sales Insights Admin</td>

          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5444e86 ">To manage Sales Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5444e86 ">Data Cloud Architect (or System Administrator)</td>

          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5444e86 ">To use Sales Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5444e86 ">Tableau Next Limited Consumer and Data Cloud User</td>

          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5444e86 ">To manage and use Sales Insights in companion orgs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5444e86 ">Tableau Next Limited Consumer and Data Cloud One User</td>

          </tr>
        </tbody>
      </table>

Data 360 must be enabled and set up in the org where you’re installing Sales Insights. If Data 360 is already enabled, you could already have a Salesforce CRM connection. In this case, use these steps to verify that your Salesforce org is connected.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_important.png)

Important Sales Insights currently supports only an internal Salesforce connection.

1. On the Sales Insights setup page, at step 1, click **Go to Setup**.
2. On the Data Cloud Setup page, click **Connect an Org**.
3. Ensure that you have an internal Salesforce connection.
    
    1. If no connections are listed, click **Connect**. Then click **Connect** again for your Salesforce org. For more information, see [Set Up a CRM Salesforce Org Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&language=en_US)
    2. If connections exist, make sure that you have a connection to the Salesforce org where you want to create Sales Insights. If you don’t, click **New**, then **Connect to a Salesforce Org**, and then **Next**. Follow the wizard instructions to complete the procedure.
    
    Your Salesforce org is now connected as a data source and data action target.
4. Return to the Sales Insights Setup page to continue setting up Sales Insights.