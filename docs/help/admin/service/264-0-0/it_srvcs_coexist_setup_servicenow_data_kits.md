---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42cadd920727c51a3f58579dff1c655f467173e15ecf29997acce7bb2cd92cd2
title: Set Up ServiceNow Data Kits for Coexist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_coexist_setup_servicenow_data_kits.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_setup_servicenow_data_kits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4046e0fd35dcf5053c1eab2cd10b530cddf8b5d76f458e88c4b4cfd99f8fcd15
description: Deploy the ServiceNow data kits to Data 360 so that the agent can search ServiceNow catalog items and knowledge articles.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set Up ServiceNow Data Kits for Coexist

Deploy the ServiceNow data kits to Data 360 so that the agent can search ServiceNow catalog items and knowledge articles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d123599e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123599e62 ">To deploy the ServiceNow data kits and rebuild search indexes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123599e62 "> Data Cloud Architect permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123599e62 ">To enable Connectors for <span>Data 360</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123599e62 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

Before you begin, get the ServiceNow instance URL and credentials for the connection.

You can complete data kit setup before or after setting up the ServiceNow IT Assistance Agent.

1. Set up Data 360 by following the steps in [Set Up Data 360 for IT Service](https://help.salesforce.com/s/articleView?id=service.it_srvcs_data_cloud_setup.htm&release=264.0.0&type=5 "Set up Data 360 for your IT Service business and configure settings that help users work with the IT Service Data Kit.").
2. Before creating the ServiceNow connection, complete [Configure IP Allowlisting for Coexist with ServiceNow](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_configure_ip_allowlisting.htm&release=264.0.0&type=5 "Allow connections from Salesforce and Data 360 to your ServiceNow instance. Complete the required IP allowlisting after provisioning and before configuring Coexist connections or the agent.").
3. Turn on Data 360 connectors.
    1. From **Data Cloud**, click the Setup icon and select **Data Cloud Setup**.
    2. In the Quick Find box, enter Feature Manager, and then select **Feature Manager**.
    3. For **Connectors**, click **Enable**.
4. Create the ServiceNow connection in Data 360.
    
    This connection is separate from the connection that the agent uses in the Automation app.
    
    1. In the Quick Find box, enter Other Connectors, select **Other Connectors**, and then click **New**.
    2. On the **Source** tab, select **ServiceNow**, and then click **Next**.
    3. Enter a connection name and API name, and the ServiceNow username, password, and connection URL.
    4. Click **Test Connection**.
    5. Save the connection.
5. Deploy **ServiceNow Service Catalog Data Kit**.
    
    Follow the deployment steps for an existing data kit in [Deploy Data Kit Components in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_deploy_data_kit_components.htm&type=5&language=en_US). Select the target **Data Space** and the ServiceNow connection for **Connection Name**.
    
    1. From the App Launcher, open **Data Cloud**, select **Data Streams**, and then open **Serv\_sfm\_ServiceNow\_Catalog\_Item**.
    2. Click **Refresh Now** and wait until **Last Run Status** is **Success**.
    3. In **Data Cloud**, select **Search Indexes** from the navigation bar.
        
        If you don't see **Search Indexes**, click **More** and select it.
    4. Open **ExternalServiceCatalog** and click **Rebuild**.
6. Deploy **ServiceNow Knowledge Article Data Kit** with the same ServiceNow connection.
    
    Use the same deployment procedure. Select the target **Data Space** and the same ServiceNow connection for **Connection Name**.
    
    1. From **Data Streams** in **Data Cloud**, open **Serv\_sfm\_ServiceNow\_Knowledge\_Article**.
    2. Click **Refresh Now** and wait until **Last Run Status** is **Success**.
    3. Go to **Search Indexes**, and rebuild **ExternalKnowledgeArticle**.
7. In Data 360, confirm that **Search Index Last Run Status** is **Ready** for the **ExternalServiceCatalog** and **ExternalKnowledgeArticle** search indexes.

In Agentforce Builder, open the ServiceNow IT Assistance Agent and use **Preview** to test ServiceNow knowledge and catalog searches.