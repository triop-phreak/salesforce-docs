---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84a67907cb395e10a6ab77559dac33501cb2da28389ca2526a337ccbc82a54a1
title: Custom Quick Actions Supported in Macros
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/macros_supported_custom_quick_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.macros_supported_custom_quick_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99d1e1681c7a305328b98d0d5b9105663346099646e0e27ad8fb3ad94999bc99
description: These actions are available when you click Select Name of Quick Action in the macro instructions. You can create and run macros to perform custom quick actions in the Salesforce Console for Service.
products:
  - Service Cloud
release: "264"
---
# Custom Quick Actions Supported in Macros

These actions are available when you click **Select Name of Quick Action** in the macro instructions. You can create and run macros to perform custom quick actions in the Salesforce Console for Service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

To use these actions, you must have Quick Actions defined in your Salesforce org and added to the case feed page layout.

Bulk macros are not supported on Quick Actions for social actions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Custom Quick Actions Supported in Macros">
        <caption>Custom Quick Actions Supported in Macros</caption>
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:66.66666666666666%">
          <col style="width:16.666666666666664%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106833e76">Action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106833e79">Description</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d106833e82">Supported in Bulk Macros</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d106833e76 ">Replace <samp class="parmname">&lt;text field&gt;</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d106833e79 ">Clears the contents of the text field and replaces it with the specified text.</td>

            <td data-label="Supported in Bulk Macros" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d106833e82 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d106833e76 ">Add to <samp class="parmname">&lt;text field&gt;</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d106833e79 ">Adds the specified text to the end of the text field, but does not delete any existing
              text already there. The Text is inserted at the cursor position.</td>

            <td data-label="Supported in Bulk Macros" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d106833e82 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d106833e76 ">Submit Action</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d106833e79 ">
              <p>Tells the macro to perform these instructions when someone runs this macro. </p>
              <p>A macro that contains a Submit Action instruction is irreversible. You must have the
                Manage Macros Users Can’t Undo user permission to create, edit, and run macros that contain
                instructions for performing irreversible actions.</p>
              <p style="margin-bottom:0;">A macro that contains a Submit Action instruction can be run as a bulk macro. You must
                have the Run Macros on Multiple Records user permission to run bulk macros.</p>
            </td>

            <td data-label="Supported in Bulk Macros" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d106833e82 ">Yes</td>

          </tr>
        </tbody>
      </table>