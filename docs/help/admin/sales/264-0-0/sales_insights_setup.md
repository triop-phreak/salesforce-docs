---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11bf7e44ab98991731a8f326467dd32f9bf573f34b1c06695ce1fecc1f5668d0
title: Enable and Configure Sales Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_insights_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_insights_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd795fa7a2268c194d94d471eece437ca96f8d903f691b947e5c6f9d76cd77a3
description: Overview the steps to get started with Sales Insights. The steps here reflect the Sales Insights Setup page, where you have a guided experience to lead you through the process. For more information about any of the steps, click the Learn More links included here.
products:
  - Sales Cloud
release: "264"
---
# Enable and Configure Sales Insights

Overview the steps to get started with Sales Insights. The steps here reflect the Sales Insights Setup page, where you have a guided experience to lead you through the process. For more information about any of the steps, click the Learn More links included here.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales in <strong>Max Edition</strong> and <strong>Agentforce 1 Edition</strong>, or with Agentforce for Sales Add-On license in <strong>Core</strong>, <strong>Advanced</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23325e80">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23325e80 ">To set up Sales Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23325e80 ">Sales Insights Admin</td>

          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23325e80 ">To manage Sales Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23325e80 ">Data Cloud Architect (or System Administrator)</td>

          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23325e80 ">To use Sales Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23325e80 ">Tableau Next Limited Consumer and Data Cloud User</td>

          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23325e80 ">To manage and use Sales Insights in companion orgs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23325e80 ">Tableau Next Limited Consumer and Data Cloud One User</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_important.png)

Important Before beginning, complete these steps:

- Review the prerequisites and get your data ready for Sales Insights. See [Requirements and Considerations for Setting up Sales Insights.](https://help.salesforce.com/s/articleView?id=sales.sales_insights_considerations.htm&language=en_US)
- Assign the **Sales Insights** **Admin** permission to your admin user. This is the user who will configure and deploy Sales Insights.

From Setup, in the Quick Find box, enter Sales Insights, and then select **Sales Insights**. Each of these steps maps to the steps on the Sales Insights Setup page.

1. Verify that you’ve set up Data 360 with your Salesforce CRM connection. To complete this process, click **Go to Setup**. [Learn more](https://help.salesforce.com/s/articleView?id=sales.sales_insights_data_cloud_connect.htm&language=en_US).
2. Deploy one or more data kits. When Forecasting isn’t enabled, deploy the Sales Insights Data Kit. When Forecasting is enabled in your org, deploy the Forecasting Data Kit and install and deploy the Unmanaged Data Kit. [Learn more](https://help.salesforce.com/s/articleView?id=sales.sales_insights_install_sales_data_kit.htm&language=en_US).
3. Verify that you’ve installed the C360 Semantic Model. To complete this process, click **Go to Setup**. [Learn more](https://help.salesforce.com/s/articleView?id=sales.sales_insights_install_c360sdm.htm&language=en_US).
4. Confirm that the Tableau Included App Manager permission set is included in your System Admin profile. To go to the Permission Set page, click **Assign**. [Learn more](https://help.salesforce.com/s/articleView?id=sales.sales_insights_admin_permsets.htm&language=en_US).
5. Confirm that the Data Cloud Architect permission set is included in your System Admin profile. To go to the Permission Set page, click **Assign**. [Learn more](https://help.salesforce.com/s/articleView?id=sales.sales_insights_admin_permsets.htm&language=en_US).
6. Create the Sales Insights app. Click **Start** and follow the on-screen instructions for options such as forecasting and installing in additional data spaces. [Learn more](https://help.salesforce.com/s/articleView?id=sales.sales_insights_create.htm&language=en_US).
7. Assign the Tableau Next Limited Consumer permission set to your users. Every Sales Insights user needs this permission set. To go to the Permission Set page, click **Assign**. [Learn more](https://help.salesforce.com/s/articleView?id=sales.sales_insights_user_permsets.htm&language=en_US).
8. Assign the Data Cloud User permission set. Every Sales Insights user also needs this permission set. To go to the Permission Set page, click **Assign**. [Learn more](https://help.salesforce.com/s/articleView?id=sales.sales_insights_user_permsets.htm&language=en_US).

  
|   |   |   |
| --- | --- | --- |
|   |   |   |

- **[Create a Data 360 Salesforce CRM Connection for Sales Insights](https://help.salesforce.com/s/articleView?id=sales.sales_insights_data_cloud_connect.htm&release=264.0.0&type=5)**  
    Step 1 for setting up Sales Insights is to verify that your Salesforce org is connected in Data 360.
- **[Deploy the Data Kit(s) for Sales Insights](https://help.salesforce.com/s/articleView?id=sales.sales_insights_install_sales_data_kit.htm&release=264.0.0&type=5)**  
    Step 2 for setting up Sales Insights is to deploy the data kits for the data you want to use. You have the option to base Sales Insights upon Opportunity-based data, or if you have enabled Forecasting in your org, you can base Sales Insights upon Forecasting data.
- **[Install the C360 Semantic Model](https://help.salesforce.com/s/articleView?id=sales.sales_insights_install_c360sdm.htm&release=264.0.0&type=5)**  
    Step 3 for setting up Sales Insights is to verify that the C360 Semantic Model is installed. The C360 Semantic Model is a unified semantic model that serves as a central foundation to define and manage metrics derived from standard Salesforce objects. It defines the relationships between Sales Insights objects.
- **[Configure the Sales Insights Admin Permission Sets](https://help.salesforce.com/s/articleView?id=sales.sales_insights_admin_permsets.htm&release=264.0.0&type=5)**  
    Steps 4 and 5 for setting up Sales Insights is to confirm that the correct permission sets are assigned to the admin user. To manage Sales Insights, the Tableau Included App Manager permission set and the Data Cloud Architect permission set are both required.
- **[Create the Sales Insights App](https://help.salesforce.com/s/articleView?id=sales.sales_insights_create.htm&release=264.0.0&type=5)**  
    Step 6 for setting up Sales Insights is to create the Sales Insights app. Follow on-screen instructions that allow you to specify the data to use and the data space where to install your app.
- **[Configure Sales Insights User Permission Sets](https://help.salesforce.com/s/articleView?id=sales.sales_insights_user_permsets.htm&release=264.0.0&type=5)**  
    Steps 7 and 8 for setting up Sales Insights are to confirm that the correct permission sets are assigned to your Sales Insights users. To view Sales Insights dashboards, every user needs both the Tableau Next Limited Consumer permission set and the Data Cloud User permission set.