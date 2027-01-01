---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85d1e17e8981fb1b3afcbbd218f88f06f5b3ca62de349fca69322aa53f362d69
title: Create a Configuration Item Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmdb_create_citype.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_create_citype.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bae1be755286ce9214a52b011f5697bc50a1dbac193e9cae1a63d73912a1230
description: Define a new configuration item (CI) type to represent a specific asset category in Configuration Management Database (CMDB). Each CI type includes required attributes, relationships, and rules that apply to the assets it manages.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Create a Configuration Item Type

Define a new configuration item (CI) type to represent a specific asset category in Configuration Management Database (CMDB). Each CI type includes required attributes, relationships, and rules that apply to the assets it manages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have CMDB and Service Graph enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106644e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106644e72 ">To create configuration item types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106644e72 ">IT Service Configuration Item Type Manager</td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, find and select **CMDB and Service Graph**.
2. In the navigation panel, select **Administration**, and then select **CMDB**.
3. Click **CI Type Manager**.
4. Click **New** and then complete the details:.
    
    | Field | Description |
    | --- | --- |
    | Configuration Item Type Name | Name for the new CI type. For example, database server, laptop, or load balancer. |
    | Parent Configuration Item Type | CI type that serves as the parent. Use this field to create a hierarchy and group similar CI types together. For example, the laptop CI type can be a child of the CI type named device . |
    | Description | Description of the type of assets this CI type represents. For example, CI type for all business laptops. |
    | Mark as Component | Classification that identifies CIs of this type as part of larger systems or services. For example, hard drive can be a component of a database server. |
5. Click **Save**.

The CI type is added to the Configuration Item Type Manager list.