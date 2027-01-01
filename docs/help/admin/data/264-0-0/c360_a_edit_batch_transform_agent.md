---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fc5c69a766a5ed65b3ba65a021ec173667fb040399c10c87a7591bd1f6f03bf
title: Edit Batch Data Transforms with the Transform Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_edit_batch_transform_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_edit_batch_transform_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3bd90cebd59bc85947005fdb5b2e430cd5151242c575586f9f1e28055dd8f59
description: Use the Transform Agent to change a saved transform, its run schedule, or a transform you haven’t saved. Confirm each change, and undo it if needed.
products:
  - Data 360
release: "264"
---
# Edit Batch Data Transforms with the Transform Agent

Use the Transform Agent to change a saved transform, its run schedule, or a transform you haven’t saved. Confirm each change, and undo it if needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d216078e69">User Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216078e69 ">To edit a batch data tranform with the transform agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216078e69 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Users with the Data Cloud User permission set can view a transform’s details and schedule but can’t edit them.

Make sure the Transform Agent is enabled in your org. See [Enable the Transform Agent](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_transform_agent.htm&release=264.0.0&type=5 "Turn on the Transform Agent so users can create, run, and manage batch data transforms in natural language.").

The agent asks you to confirm each change before it saves. If you decline, the agent doesn’t save the change.

1. From the App Launcher, find and select **Data Cloud**.
2. In the Data Transforms page, click a transform that you created with the Transform Agent, click the dropdown arrow, and then click **Edit**.
    
    The Data Transform Builder (Transform Agent) opens with a data preview of the transform and the Transform Agent panel side by side, so you can continue editing the transform. To start from anywhere else in the Data Cloud app, click **Astro**, and then select **Transform Agent**.
3. Describe the edits you want to make to the Transform Agent.
4. Review the proposed change, and then confirm it.

**Undo or Redo a Change**

To reverse a change, ask the agent to undo it. To reapply a change that you reversed, ask the agent to redo it.

- You can undo and redo confirmed and unconfirmed changes in the current conversation.
- A new conversation has nothing to undo or redo.
- You can’t undo a run. To stop a run that’s in progress, ask the agent to cancel it.