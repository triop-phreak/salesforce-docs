---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86da7cf73a80cfdf3393f4e14a9b96bf3ec4f364c3bd4b1be4c0aa1e1f49aa8d
title: Create the Connection from the Home Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_tpm_task_data_cloud_one_connect_home_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_tpm_task_data_cloud_one_connect_home_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e5cd8d66ef81bdc10fc8b9799cf25a94454c2ae3e2f8523091bfc293f70300a
description: Create the link to the companion org from the Data Cloud One setup menu.
products:
  - Consumer Goods
release: "264"
---
# Create the Connection from the Home Org

Create the link to the companion org from the Data Cloud One setup menu.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121798e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121798e64 ">Connect to companion org</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121798e64 ">Data Cloud Admin</td>

          </tr>
        </tbody>
      </table>

Make sure that you prepare you home org before proceeding with connecting the home org to a companion org.

- Assign the Data Cloud Admin permission set to your user to perform these steps in the home org.
- Enable the Manage and Run Retail Execution CPG system permission in the Data Cloud Salesforce Connector permission set.

1. From the Data Cloud Setup, in the Quick Find box, enter Data Cloud One, and then select **Data Cloud One**.
2. Click **New**.
3. Enter the user credentials for the companion org administrator and click **Allow**.
4. Enter a unique Remote Connection Name and click **Next**.
5. Select the data spaces from your data cloud instance to share with the companion org, and then click **Next**.
6. Select the **I Agree** checkbox to accept the terms and click **Connect**.
    
    The connection process begins.