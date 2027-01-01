---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82cb7135e791e7e5167eb0e904d270e7acae5625c4bea7c3e6e347919a3bc4cb
title: Create Data Streams for Standard Data Model Objects for Agentforce Engagement (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_sdr_analytics_setup_so_data_streams.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_analytics_setup_so_data_streams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 559b4193ec4e6dba30449dfb387145ffd5239f0c7bc5d54a6d5371916d4c3afc
description: These include the User, Lead, Opportunity, and Opportunity Stage objects.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Create Data Streams for Standard Data Model Objects for Agentforce Engagement (Beta)

These include the User, Lead, Opportunity, and Opportunity Stage objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Sales and the Agentforce Engagement and <span>Data 360</span> add-ons.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26301e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26301e66 ">To create data model objects in <span>Data 360</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26301e66 ">Data Cloud Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, choose **Data Cloud**.
2. In the Data Cloud app, click the **Data Streams** tab.
3. Click **New**.
4. In the Connected Sources section, click **Salesforce CRM** and then click **Next**.
5. In the Salesforce Object list, select Lead, User, Opportunity, and Opportunity Stage. Click **Next**.
6. Select each object in the list and deselect all fields. Then select these specific fields for each object.
    
    - User
        - FullName
        - Username
        - Id
    - Lead
        - Company
        - Email
        - Converted Date
        - Converted To Opportunity
        - Created Date
        - Id
        - Lead Source
    - Opportunity
        - Id
        - Opportunity Stage Id
        - Total Amount
    - Opportunity Stage
        - Id
        - Api Name
        - Master Label
        - Sort Order
7. Click **Next**.
8. On the next screen, choose the default data space. If you have set up your agent in a separate data space, choose that one. The objects you previously selected appear in the Object list.
9. Click **Deploy**. Data 360 creates a data stream for each object, which includes the fields you selected.