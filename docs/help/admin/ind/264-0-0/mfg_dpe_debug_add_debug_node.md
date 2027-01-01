---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1293b2e7bde98256f9a75c7d06672275da737fdf3ab4e5038c6650d80a02d6d
title: Add a Debug Node to a Data Processing Engine Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_dpe_debug_add_debug_node.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_add_debug_node.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 739bf54ff15809506dc62ae816c3358b776247d57391ba90ac9a1248a0482943
description: To track the number of records that pass through specific nodes in a Data Processing Engine (DPE) definition, add debug nodes to the DPE definition by using the Data Processing Engine Debug object. Then, download the modified DPE definition as a JSON file.
products:
  - Manufacturing
release: "264"
---
# Add a Debug Node to a Data Processing Engine Definition

To track the number of records that pass through specific nodes in a Data Processing Engine (DPE) definition, add debug nodes to the DPE definition by using the Data Processing Engine Debug object. Then, download the modified DPE definition as a JSON file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94481e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94481e63 ">To view and select an object or its fields in a Writeback Object node</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94481e63 ">Create access on the object and the fields. If the Data Source node contains related
              object fields, Read access on the related object and fields also is required.</td>

          </tr>
        </tbody>
      </table>

Associate a debug node with an existing node in a DPE definition to count the number of records that pass through the existing node.

1. From the App Launcher, find and select **Data Processing Engine Debug**.
2. Select the DPE definition that you want to add the debug nodes to.
3. To select the nodes that you want to add a corresponding debug node for, expand the relevant node type picklist, and select the nodes.
    
    You can add a debug node for nodes of these node types.
    
    - Data Sources
    - Filters
    - Joins
    - Groups and Aggregates
4. To view the path of nodes with their source and target, select **Show Mappings**.
5. Click **Download JSON File**.
    
    ![The Data Processing Engine Debug page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_dpe_debug_add_node.png)
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_tip.png)
    
    Tip To plan where to add debug nodes, visualize the nodes of a DPE definition and their connections.