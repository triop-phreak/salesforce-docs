---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 273995a54112540cbe3cc22130d7de18a0841f29782635628acc00697fd0cf75
title: Manage Configuration Item Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmdb_manage_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_manage_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd59d084fb071b603ee7d6c98fa6ec3b118dcc7707d88ca46c2f0b70a0816808
description: Add or remove supported component records from a configuration item (CI) to maintain accurate infrastructure and software associations.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Manage Configuration Item Components

Add or remove supported component records from a configuration item (CI) to maintain accurate infrastructure and software associations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have CMDB and Service Graph enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24480e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24480e72 ">To create or delete components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24480e72 ">IT Service Configuration Item Manager</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_important.png)

Important You can create or delete only certain component types from the **Components** tab of a CI record. Supported component types include network adapter, software instance, installed software, network storage disk, and peripheral device.

1. From the App Launcher, find and select **CMDB and Service Graph**.
2. In the navigation panel, select **Configuration Items**, and then select **All Configuration Items**.
3. Click the required CI record and then select the **Components** tab.
4. Select the required component type.
5. To add a component, click **New Component**.
6. Enter the required component details.
7. Save your changes.
8. To delete a component, click **Delete Component**.