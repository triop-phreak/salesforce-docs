---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 647394aa7688045165b0adbf38275284368052b7eb0adc1b5ba165d1e679f147
title: Create a Custom Service Graph Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmdb_create_srvc_gph_lyout.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_create_srvc_gph_lyout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f826fb457829eb795ae8d4461ad0a94a4a51449208c434f7813ceb011eb045a0
description: Create custom service graph layouts to control how configuration items and their relationships appear in the service graph. Custom layouts help you focus on the configuration item types and relationship types that matter most for a specific use case, such as infrastructure dependencies, application topology, or impact analysis.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Create a Custom Service Graph Layout

Create custom service graph layouts to control how configuration items and their relationships appear in the service graph. Custom layouts help you focus on the configuration item types and relationship types that matter most for a specific use case, such as infrastructure dependencies, application topology, or impact analysis.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have CMDB and Service Graph enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d131766e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131766e72 ">To create service graph layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131766e72 ">IT Service Configuration Item Manager</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **CMDB and Service Graph**.
2. In the navigation panel, select **Administration**, and then select **CMDB**.
3. Click **Service Graph Layouts**.
4. Click **New Layout**.
5. In the **Name** field, enter a name for the service graph layout.
6. Expand **Configuration Item Types**, and then select the configuration item types to include in the layout.
7. Expand **Configuration Item Relationship Types**, and then select the relationship types to include in the layout.
8. If you want to include configuration items discovered from external sources, select **Includes external configuration items**.
9. If you want to include configuration items discovered from external sources, select **Includes external configuration items**.

The service graph layout is available in the service graph viewer. You can apply the layout when viewing a service graph from a configuration item record to visualize relationships based on the selected configuration item types and relationship types.