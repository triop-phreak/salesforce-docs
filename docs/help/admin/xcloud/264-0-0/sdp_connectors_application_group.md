---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9962592aeee40e602d53e9be391c28d8b75449160d749f79625b0bac943662c5
title: Application Connectors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_connectors_application_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_application_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6715bd834741d7ac07732f3ee9d1e163d7774fbc4ac58cbaab88ba8075a0cdcc
description: Use an application connector to sync data from an external application to Salesforce Data Pipelines.
products:
  - Cross Cloud
release: "264"
---
# Application Connectors

Use an application connector to sync data from an external application to Salesforce Data Pipelines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31761e70">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31761e70 ">To create a remote connection:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31761e70 ">Add Analytics Remote Connections, Edit Analytics Dataflows, and Use Analytics
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31761e70 ">To use, edit, or delete a remote connection:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31761e70 ">Edit CRM Analytics Dataflows and use Analytics</td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_important.png)

Important These connectors sync data from cloud-based systems. You can’t use these connectors to sync data from an on-premises system.

- **[Google Analytics 4 Connection](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_ga4_settings.htm&release=264.0.0&type=5)**  
    Create a remote connection using the Google Analytics 4 connector to sync Google Analytics data to Salesforce Data Pipelines.
- **[Microsoft Dynamics 365 Sales Connection](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_msdynamics_settings.htm&release=264.0.0&type=5)**  
    Create a remote connection using the Microsoft Dynamics 365 Sales connector to sync sales data from your Microsoft Dynamics 365 account to Salesforce Data Pipelines.
- **[NetSuite Connection](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_netsuite.htm&release=264.0.0&type=5)**  
    Create a remote connection using the NetSuite connector to sync data from NetSuite to Salesforce Data Pipelines.
- **[Oracle Eloqua Connection](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_oracle_eloqua.htm&release=264.0.0&type=5)**  
    Create a remote connection using the Oracle Eloqua connector to sync data from Oracle Eloqua to Salesforce Data Pipelines.