---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d268c97f24ae0e8ae088299685a53ea2110aeba7db6092b6118318d15fe29479
title: Set Up a B2C Commerce Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_connect_commerce_cloud_instance.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_connect_commerce_cloud_instance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0485b7987febad9fa54a1fdbca30a36052101e65923a251308fe01b1bfb9d1f
description: After you create your Data 360 instance, you can set up a B2C Commerce Connection. Then you can control the scope of data ingestion from B2C Commerce. The B2C Commerce connector only supports connections to production instances of B2C Commerce.
products:
  - Data 360
release: "264"
---
# Set Up a B2C Commerce Connection

After you create your Data 360 instance, you can set up a B2C Commerce Connection. Then you can control the scope of data ingestion from B2C Commerce. The B2C Commerce connector only supports connections to production instances of B2C Commerce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d46605e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46605e56 ">To create a connection</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46605e56 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before beginning, log in to B2C Commerce and have the URL that you use to log in to Business Manager accessible.

1. From Data Cloud Setup, select **B2C Commerce** under Salesforce Integrations.
2. To import data from a B2C Commerce instance, click **New**.
3. Log out of all Business Manager instances that you’re logged in to.
4. In a new tab, log in to the Business Manager instance that you’re using for the B2C Commerce connection.
5. Return to the Data Cloud tab.
6. In the Sync With B2C Commerce Business Manager dialog, enter the URL that you use for Business Manager, without the trailing forward slash.
7. Click **Next**.
8. To allow Data 360 to connect to the B2C Commerce instance and access all its data, click **Allow**.
9. Select the sites that you want to ingest data from, and click the right arrow.
    
    The selection appears under Selected Sites.

You can now create a data stream for the connected B2C Commerce instance.

- **[Add or Remove B2C Commerce Site Selections](https://help.salesforce.com/s/articleView?id=data.c360_a_edit_site_selection_commerce_cloud_connector.htm&release=264.0.0&type=5)**  
    In Data 360, you can change which sites B2C Commerce ingests data from after you have set up a connection. Make sure that there’s a B2C Commerce connection before editing the sites.
- **[Disconnect a B2C Commerce Instance Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_disconnect_a_cloud_instance_connection.htm&release=264.0.0&type=5)**  
    You can delete a connection to your B2C Commerce instance. Removing the connection stops data ingestion from your B2C Commerce instance to Data 360.

#### See Also

- [_Salesforce Help_: Disconnect a B2C Commerce Instance Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_disconnect_a_cloud_instance_connection.htm&release=264.0.0&type=5 "You can delete a connection to your B2C Commerce instance. Removing the connection stops data ingestion from your B2C Commerce instance to Data 360.")