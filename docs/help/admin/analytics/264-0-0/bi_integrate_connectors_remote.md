---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25f911819b80837766954fc0bbe5255784a45a8ba6ed40786a39539569364334
title: Connect to Data Outside of Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_connectors_remote.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_remote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69bc741691b35ae59567e3798dbcf139640f957ba50b8504b2473dd5406dacfd
description: Create a remote connection to sync external data with CRM Analytics. For each connector, we provide information on how to create the connection, configure its properties, and track important considerations.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Connect to Data Outside of Salesforce

Create a remote connection to sync external data with CRM Analytics. For each connector, we provide information on how to create the connection, configure its properties, and track important considerations.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important These connectors sync data from cloud-based systems without a firewall. You can’t use them to sync data from an on-premises system. Nor can you use them to sync data from cloud-based systems protected by a cloud firewall.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Datasets created by these connectors are deleted automatically after no less than 30 days. If any other features depend on these datasets, schedule the connections to update at least every 30 days.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34615e51">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34615e51 ">To create a remote connection:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34615e51 ">Add CRM Analytics Remote Connections, Edit CRM Analytics Dataflows, and Use CRM
              Analytics </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34615e51 ">To use, edit, or delete a remote connection:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34615e51 ">Edit CRM Analytics Dataflows and Use CRM Analytics</td>
          </tr>
        </tbody>
      </table>

- **[Salesforce Connectors](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_group.htm&release=264.0.0&type=5)**  
    Use these connectors to sync your data in systems that are part of the Salesforce ecosystem, including external Salesforce orgs, to CRM Analytics.
- **[Application Connectors](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_application_group.htm&release=264.0.0&type=5)**  
    Use these connectors to sync data from your external applications to CRM Analytics.
- **[Database Connectors](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_database_group.htm&release=264.0.0&type=5)**  
    Use these connectors to sync data from your external database services to CRM Analytics.
- **[Object Store and No SQL Connectors](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_object_store_nosql_group.htm&release=264.0.0&type=5)**  
    Use these connectors to sync data from your object store and non-SQL services to CRM Analytics.
- **[Pilot and Beta Connectors](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_pilot_beta.htm&release=264.0.0&type=5)**  
    You can use these connectors as a pilot or beta feature to sync external data with CRM Analytics. Before choosing a connector, review its pilot or beta instructions.
- **[Output Connectors](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_output_connectors.htm&release=264.0.0&type=5)**  
    Use output connectors to push data from CRM Analytics to the remote system. Output connectors can push as part of a data prep output node, and some can also push out unprepared data using sync.
- **[Private Connectors](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_private_connectors.htm&release=264.0.0&type=5)**  
    Use private connectors to push and pull data between CRM Analytics and external services AWS using a Virtual Private Connection (VPC). Supported services include Snowflake and Amazon S3. To use private input and output connectors you must configure a network connection, external credential, and named credential. These credentials provide the security and privacy required for the private connection.
- **[Add and Remove Remote Objects and Fields from Data Sync](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_replicate_connection.htm&release=264.0.0&type=5)**  
    Update data sync for connected external data sources to keep up with your changing business by adding objects, removing objects, and managing which fields are synced. Synced data is stored in CRM Analytics as objects that can be used in recipes.
- **[New Connector Version Upgrades and Considerations](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_new_version.htm&release=264.0.0&type=5)**  
    The remote connectors that you use to sync data to CRM Analytics have new versions. Customers new to CRM Analytics after August 1, 2021 use only the new connector versions, while customers before August 1 can choose when to upgrade. If you choose to be an early adopter, you can switch over to the new connector versions and try them out now. During the Spring ’22 release, we plan to auto-switch customers to the new connector version when it reaches or exceeds the level of functionality and performance of the legacy connector version. We plan to finish the auto-switching during the Summer ’22 release.