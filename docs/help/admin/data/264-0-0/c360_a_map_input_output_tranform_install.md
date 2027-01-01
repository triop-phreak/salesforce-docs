---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ba802a1917024925bde19555ae16fafe97a215f85c0baaf88fd08f1684c1341
title: Map Inputs and Outputs for a Transform Install
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_map_input_output_tranform_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_map_input_output_tranform_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4b6e3d6b768ce6a0d5b4fb6cd3d379c4bcb359575f9b92afff8b401fab82c9a
description: Map each transform input to the data lake object it reads from and each output to the one it writes to. Resolve which connection to use when the same object exists in multiple connections. Mapping ensures that each deployed copy of the transform reads from the connection you intend and writes to its own output, so you can reuse one packaged transform across connections without rebuilding it.
products:
  - Data 360
release: "264"
---
# Map Inputs and Outputs for a Transform Install

Map each transform input to the data lake object it reads from and each output to the one it writes to. Resolve which connection to use when the same object exists in multiple connections. Mapping ensures that each deployed copy of the transform reads from the connection you intend and writes to its own output, so you can reuse one packaged transform across connections without rebuilding it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d183074e71">User Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d183074e71 ">To map input and output for tranform install:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d183074e71 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, go to the **Data Transforms** page.
2. Click **New**.
3. Select **Create from Datakit**.
4. Choose the transform you want to deploy from the list of available transforms, and click **Next**.
5. In the New Data Transforms screen, review each input and output that the transform needs.
6. For each input, select the source DLO to read from. If a DLO in the target org matches the data kit name, it's preselected. To use a different DLO, select one from the list of available DLOs.
7. For each output, choose one of these options.
    
    - To write to an existing DLO, select it from the list.
    - If an output DLO was auto-created, it's preselected.
8. To write to a new DLO output, select **Create New DLO**.
9. Click **Apply**.
10. If you select to create a new DLO output, the create new panel opens for that output. Enter a name for the new DLO and click **Apply**.
11. Review your selections for each input and output.
12. To save the transform, click **Save**.

When you reinstall the data kit with the same set of inputs, Data 360 updates this transform. When you reinstall with a different set of inputs, Data 360 creates a new, independently managed transform.