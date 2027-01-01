---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d41772f15ad4e582ed54f599fb860070635be3189ae96e2ef9e91267f9ce853
title: Salesforce Connectors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_connectors_salesforce_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_salesforce_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 491709f988a6f99e5a81976c9037497d66195d12264fe6b830bd008178f949aa
description: Use these connectors to sync your data in systems that are part of the Salesforce ecosystem, including external Salesforce orgs, to Salesforce Data Pipelines.
products:
  - Cross Cloud
release: "264"
---
# Salesforce Connectors

Use these connectors to sync your data in systems that are part of the Salesforce ecosystem, including external Salesforce orgs, to Salesforce Data Pipelines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17433e70">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17433e70 ">To create a remote connection:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17433e70 ">Add Analytics Remote Connections, Edit Analytics Dataflows, and Use Analytics
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17433e70 ">To use, edit, or delete a remote connection:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17433e70 ">Edit CRM Analytics Dataflows and use Analytics</td>

        </tr>
      </tbody>
    </table>

- **[Salesforce External Connections](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_salesforce_external_settings.htm&release=264.0.0&type=5)**  
    Use a Salesforce external connector to sync data from another Salesforce org to Salesforce Data Pipelines. External connectors require OAuth 2.0 for server to server communication.
- **[Salesforce Marketing OAuth 2.0 Connection](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_marketing_cloud_settings_oauth.htm&release=264.0.0&type=5)**  
    Create a remote connection using the Salesforce Marketing OAuth 2.0 connector to sync data from Marketing Cloud Engagement to Salesforce Data Pipelines.
- **[Customer 360 Global Profile Data Connection (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_c360_global_profile_data.htm&release=264.0.0&type=5)**  
    Use the Customer 360 Global Profile Data connector to access global profile data from connected orgs, along with other Salesforce and remote data, for integration into Salesforce Data Pipelines.