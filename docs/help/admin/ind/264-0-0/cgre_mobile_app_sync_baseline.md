---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66e44862170b656cfd83cf1073efcb7000ceb74a2e4e85ae0011f726541a52ea
title: Install a Sync Configuration Baseline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_sync_baseline.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_sync_baseline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1cf7747b2bcd6f10bc3ec292c8deb5a712793a2cd2ac780156ef5dc799a3ff9
description: Install a pre-packaged baseline including client app, tracked objects, named queries, and fetch-tree nodes for Consumer Goods Cloud and Retail Execution mobile sync.
products:
  - Consumer Goods
release: "264"
---
# Install a Sync Configuration Baseline

Install a pre-packaged baseline including client app, tracked objects, named queries, and fetch-tree nodes for Consumer Goods Cloud and Retail Execution mobile sync.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d8726e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8726e63 ">To install the baseline:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8726e63 ">Sync Admin permission set, which grants Create access on Sync_Config__c, Sync_Tracked_Object_Config__c, Sync_Named_Query__c, and Sync_Named_Fetch_Tree_Nodes__c</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note

- If a required permission is missing, installation is blocked.
- Enable the Translation Workbench to avoid package installation failures on translations. See [Set Up your Org with Actionable List and Territory Management](https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_actionable_territory.htm&release=264.0.0&type=5 "Prepare your org by setting up Actionable List and Territory Management features required alongside Retail Execution.").

Partners and Systems Integrators (SIs) can complete the installation in a few clicks.

Before installing the baseline:

- Confirm that the Consumer Goods Cloud Mobile Sync managed package (Winter ’26 version or later) is installed in your org.
- In Setup, enter Static Resources in the Quick Find box, then select **Static Resources**. Confirm that SyncConfigBaseline\_RE\_264\_0 is present. This static resource ships bundled with the Winter ’27 managed package and contains the pre-packaged baseline configuration records (client app, tracked objects, named queries, and fetch-tree nodes).
- Assign the Sync Admin permission set to your user account.

1. From the App Launcher, find and select **Sync Configuration**.
2. Click **Add Sync Config**, and then select **Retail Execution**.
3. In the modal, click **Install**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)
    
    Note The installation runs synchronously and processes approximately 180 records in a few seconds.
4. Verify that the tree displays a new RE\_Sales node. Reopening the dropdown displays **Retail Execution** dimmed with a green checkmark indicating successful installation.
5. Click **Assignments** next to RE\_Sales, map the configuration to target profiles or users, and then save your changes. Assigned users receive the updated configuration on their next mobile sync.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note

- Installed records for RE v264.0 include 1 Sync Configuration (RE\_Sales), 39 Named Queries, 63 Named Fetch Tree Nodes, and 77 Tracked Object Configurations.
- The installation also writes a Sync\_Config\_State\_\_c row (Name=RE, Current\_Version\_\_c=264.0). This row drives the already installed state and future upgrades.
- Installation is additive; it never overwrites hand-built configurations. However, a manual RE\_Sales configuration conflicts with ClientApp\_ID\_\_c.

Run these SOQL queries in the Developer Console Query Editor to confirm the configuration state and record counts:

```
SELECT Name, cgc_sync_dev__Current_Version__c, cgc_sync_dev__Initial_Install_Version__c
FROM cgc_sync_dev__Sync_Config_State__c WHERE Name = 'RE'          -- expect 1 row, v264.0

SELECT COUNT() FROM cgc_sync_dev__Sync_Tracked_Object_Config__c
WHERE cgc_sync_dev__ClientApp_ID__c = 'RE_Sales'                    -- expect 77
```

- **[Connect Field Sets](https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_connect_field_sets.htm&release=264.0.0&type=5)**  
    Connect the field sets to tracked objects in Sync Management.