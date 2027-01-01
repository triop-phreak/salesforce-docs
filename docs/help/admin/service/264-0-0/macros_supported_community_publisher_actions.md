---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54ce6f799a80af311ee13ff3097b081001a7e88ba89097b5550d8b060dc179df
title: Experience Cloud Publisher Actions Supported in Macros
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/macros_supported_community_publisher_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.macros_supported_community_publisher_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdfe6cd82a9a65d249101f361fb0a0d846e562276f3168eb3434f8809b4a53c6
description: These actions are available when you click Select Community Action in the macro instructions. Community actions let you update and post to Salesforce Communities. You can create and run macros to perform these actions on the Community Publisher in the Salesforce Console for Service.
products:
  - Service Cloud
release: "264"
---
# Experience Cloud Publisher Actions Supported in Macros

These actions are available when you click **Select Community Action** in the macro instructions. Community actions let you update and post to Salesforce Communities. You can create and run macros to perform these actions on the Community Publisher in the Salesforce Console for Service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

To use these actions, you must have the Community Publisher enabled in your Salesforce org and added as a console component to the case page layout.

Bulk macros are not supported on Community Publisher actions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Community Publisher Actions Supported in Macros">
        <caption>Community Publisher Actions Supported in Macros</caption>
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:66.66666666666666%">
          <col style="width:16.666666666666664%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93341e74">Action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93341e77">Description</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d93341e80">Supported in Bulk Macros?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d93341e74 ">Replace Body</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93341e77 ">Clears the contents of the post and replaces it with the specified text.</td>

            <td data-label="Supported in Bulk Macros?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d93341e80 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d93341e74 ">Insert into Body</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93341e77 ">Adds a QuickText or Text into the Community post, but does not delete any existing
              text already there. The QuickText or Text is inserted at the cursor position.</td>

            <td data-label="Supported in Bulk Macros?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d93341e80 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d93341e74 ">Submit Action</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93341e77 ">
              <p>Tells the macro to perform these instructions when someone runs this macro. </p>
              <p style="margin-bottom:0;">A macro that contains a Submit Action instruction is irreversible. You must have the
                Manage Macros Users Can’t Undo user permission to create, edit, and run macros that contain
                instructions for performing irreversible actions.</p>
            </td>

            <td data-label="Supported in Bulk Macros?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d93341e80 ">No</td>

          </tr>
        </tbody>
      </table>