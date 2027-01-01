---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e02bf77d8c45653e66f57c040a1b8e280adc0563b35799f7be441625eea628c
title: Create a Member Coverage Data Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_data_graph.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_data_graph.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 898e461df92109c0544cbb7a4600bdde0b920e863a714e06aace9f259ee519b4
description: To bring together structured data from your member coverage Data Model Objects (DMOs), use the Member Coverage data graph.
products:
  - Health
release: "264"
---
# Create a Member Coverage Data Graph

To bring together structured data from your member coverage Data Model Objects (DMOs), use the Member Coverage data graph.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d148065e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148065e71 ">To deploy data kits components and manage data graphs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148065e71 ">Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note

If the Member Plan DMO Member Individual and Subscriber Individual fields are missing from your org, you must wait for the org update coming in late March‘26.

1. From the App Launcher, search for and select **Data Graphs**.
2. Select **New**, and then select **Use a Data Kit**.
3. Select the **PCC Member Coverage** data kit.
4. Select the **Member Coverage** data graph, and then select **Next**.

#### See Also

- [Build and Manage Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_build_and_manage_data_graphs.htm&language=en_US)