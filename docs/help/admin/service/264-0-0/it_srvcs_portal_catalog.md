---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c34b93b68fabb3a0638ed4acb3d202ae89529ee61a6b9dfc913b6d9d80cc67d
title: Set Up Service Catalog for the Employee Services Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_portal_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_portal_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81a32c64b4c90f4aad992b008124f492c4e9769d0b5c9b012e72649d12b96045
description: The Employee Services portal ships with a Service Catalog page on both the Agentic Center and Agentforce Employee Center templates. Configure the Unified Catalog component on the page to show your IT service offerings to employees.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set Up Service Catalog for the Employee Services Portal

The Employee Services portal ships with a Service Catalog page on both the Agentic Center and Agentforce Employee Center templates. Configure the Unified Catalog component on the page to show your IT service offerings to employees.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95257e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95257e74 ">To customize an Experience Builder site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95257e74 ">Create and Setup Experiences</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Sites, and then select **All Sites** under Digital Experiences.
2. Open your Employee Services portal site in **Builder** mode.
3. From the page picker at the top of Builder, select **Service Catalog**.
4. Select the **Unified Catalog** component on the page.
5. In the configuration panel, enter the record ID of the catalog you want to link to and configure other information.
    
    If you don't enter the record ID of a specific catalog, all active service processes in your org will be available on the portal.
6. Publish the changes.