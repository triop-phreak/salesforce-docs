---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a5ed7cddefa4dbc5679bc4014dbd146b3a49f322b6f330621552640cc8cd53d
title: Connect to Data Outside of Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_connectors_remote.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_remote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08f5e4ef049fa6172ac8305b8316055852c32950d5bd28cceba99be23921196f
description: Create a remote connection to sync external cloud data with Salesforce Data Pipelines.
products:
  - Cross Cloud
release: "264"
---
# Connect to Data Outside of Salesforce

Create a remote connection to sync external cloud data with Salesforce Data Pipelines.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_important.png)

Important These connectors sync data from cloud-based systems without a firewall. You can’t use them to sync data from an on-premises system. Nor can you use them to sync data from cloud-based systems protected by a cloud firewall.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)

Note Datasets created by these connectors are deleted automatically after no less than 30 days. If any other features depend on these datasets, schedule the connections to update at least every 30 days.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7096e53">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7096e53 ">To create a remote connection:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7096e53 ">Add CRM Analytics Remote Connections, Edit CRM Analytics Dataflows, and Use CRM
              Analytics </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7096e53 ">To use, edit, or delete a remote connection:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7096e53 ">Edit CRM Analytics Dataflows and Use CRM Analytics</td>
          </tr>
        </tbody>
      </table>

- **[Salesforce Connectors](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_salesforce_group.htm&release=264.0.0&type=5)**  
    Use these connectors to sync your data in systems that are part of the Salesforce ecosystem, including external Salesforce orgs, to Salesforce Data Pipelines.
- **[Application Connectors](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_application_group.htm&release=264.0.0&type=5)**  
    Use an application connector to sync data from an external application to Salesforce Data Pipelines.
- **[Database Connectors](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_connectors_database_group.htm&release=264.0.0&type=5)**  
    Use these connectors to sync data from your external database services to Salesforce Data Pipelines.
- **[Object Store and No SQL Connectors](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_object_store_nosql_group.htm&release=264.0.0&type=5)**  
    Use these connectors to sync data from your object store and non-SQL services to Salesforce Data Pipelines.
- **[Pilot and Beta Connectors](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_pilot_beta.htm&release=264.0.0&type=5)**  
    You can use these connectors as a pilot or beta feature to sync external data with Salesforce Data Pipelines. Before choosing a connector, review its pilot or beta instructions.
- **[Add and Remove Remote Objects and Fields from Data Sync](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_replicate_connection.htm&release=264.0.0&type=5)**  
    Update data sync for connected external data sources to keep up with your changing business by adding objects, removing objects, and managing which fields are synced. Synced data is stored in Salesforce Data Pipelines as objects that can be used in recipes.