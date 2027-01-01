---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3ee457d3d15964b1bb13211420b70f1c6b41f5d3ed01b028df5564fb6935434
title: Create a Data Graph from a Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_a_data_graph_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 840816927527fe1932c1284cd0b4a4dc3f44f15980835aeb4e61f0c8b382ae9b
description: Avoid the time involved in creating a data graph manually by using a data graph from a published data kit. You can deploy a data kit containing data graphs using both managed and unmanaged packages. Changes that you make to the original data graph don’t affect the data graph in the data kit.
products:
  - Data 360
release: "264"
---
# Create a Data Graph from a Data Kit

Avoid the time involved in creating a data graph manually by using a data graph from a published data kit. You can deploy a data kit containing data graphs using both managed and unmanaged packages. Changes that you make to the original data graph don’t affect the data graph in the data kit.

### Required Editions

When you deploy a data graph through a supported data kit workflow, Data 360 uses the target data space to determine the data graph API name. For deployments to non-default data spaces, Data 360 prefixes the API name with the data space name to help prevent naming conflicts across data spaces.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d165685e70">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165685e70 ">To create a data graph from a data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165685e70 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, search for and select **Data Graphs**.
2. Click **New**, and click **Use a Data Kit**.
3. Select a data kit.
    
    Only installed data kits are shown.
4. Select a data graph from the installed data kit and select **Next**.
    
    Only data graphs with a primary DMO that matches the data kit data graph's primary DMO are shown. If the data kit data graph’s primary DMO is a unified DMO, the DMO suffixes don’t have to match. For example, the data kit’s data graph has a primary DMO with the API name UnifiedIndividualR1, but only data graphs with the primary DMOs UnifiedIndividualR2 and UnifiedIndividualR3 exist. Then those two data graphs are shown.
    
    You can edit properties, related objects, and fields of new data graphs created from an unmanaged package. These aren't editable for data graphs created from a managed package. All the related objects and fields that the data graph references must exist in your org. If any don’t exist, you must create them or remove them from the data graph.