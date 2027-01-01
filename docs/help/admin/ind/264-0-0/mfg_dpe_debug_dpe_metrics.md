---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7b7e3b9f3f7b6ed9fbaf7f83a4a4494ce34e6c543d2b265b16c433a3fd2833e
title: View the Record Count of Data Processing Engine Definition Nodes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_dpe_debug_dpe_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_dpe_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7395f5920fc2e157a748626660c9482feeefac292b19192821d6a77ff3fc5472
description: After you run a Data Processing Engine (DPE) definition, track the number of records that go through the nodes. Each debug node in the DPE definition updates the record count in the Data Processing Engine Node Metric object.
products:
  - Manufacturing
release: "264"
---
# View the Record Count of Data Processing Engine Definition Nodes

After you run a Data Processing Engine (DPE) definition, track the number of records that go through the nodes. Each debug node in the DPE definition updates the record count in the Data Processing Engine Node Metric object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32205e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32205e63 ">To create and save a Data Processing Engine definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32205e63 ">
              <ul>
                <li>Modify All Data</li>

                <li>Customize Application</li>

                <li>Data Pipelines Base User permission set</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Data Processing Engine Node Metric**.
2. Open the record of the Data Processing Engine definition node that you want to see the record count of.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note The name of the node metric record is in this structure: <Name of the node>-<Name of the DPE Definition>. For example, the name of a node metric record for the Program Rebate Type node in the Acme Partners Aggregate by Member definition is ProgramRebateType-Acme\_Partners\_Aggregate\_by\_Member.
3. Check the Record Count field.
    
    ![The Details tab on the Data Processing Engine Node Metric record page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_dpe_debug_node_metric.png)