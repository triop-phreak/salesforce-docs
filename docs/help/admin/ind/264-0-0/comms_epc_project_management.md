---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4eabe5974ca4238a051d8cf6a70c49e93d67f0adf94481111283899b6367533c
title: EPC Project Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_epc_project_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_epc_project_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15e80fc279f5bc0f7d761669a15577db4b6cc54d141416affd3c795d28bd039d
description: You can manage the lifecycle status of EPC Projects, move changes among EPC Projects, review the changes in a Project, remove changes from a Project, change Project owners, and remove projects.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# EPC Project Management

You can manage the lifecycle status of EPC Projects, move changes among EPC Projects, review the changes in a Project, remove changes from a Project, change Project owners, and remove projects.

EPC Projects have the following default states.

![EPC projects](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_project_lifecycle_status_flow.png)

- When you change the **Lifecycle Status** for the project, all referenced project items that are versioned (product, object type, and picklist) are set to the same state.
- You can’t move an item from one project to another if its **Lifecycle Status** is set to Released.
- You can’t delete an item from a project if its **Lifecycle Status** is set to Released.

When you open a project, its status is shown in the header area.

![Status](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_projects_current_status.png)

You can modify an EPC project as the following table describes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136113e90">
            <p style="margin-bottom:0;">Task</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136113e96">
            <p style="margin-bottom:0;">Steps</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d136113e90 ">
            <p style="margin-bottom:0;">Change a project.</p>
          </td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d136113e96 ">
            <p style="margin-bottom:0;">From the Projects page, click the arrow on the project row, and select <strong class="uicontrol">Edit</strong>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d136113e90 ">
            <p style="margin-bottom:0;">Remove a project.</p>
          </td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d136113e96 ">
            <p>From the Projects page, click the arrow on the project row, and select <strong class="uicontrol">Delete</strong>.</p>
            <p style="margin-bottom:0;">The change itself isn’t removed.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d136113e90 ">
            <p style="margin-bottom:0;">Assign the project to a new owner.</p>
          </td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d136113e96 ">
            <p>From the Projects page, click the arrow on the project row, and select <strong class="uicontrol">Change Owner</strong>.</p>
            <p style="margin-bottom:0;">In the Change Owner dialog box, search for the name of the new owner, select, and click <strong class="uicontrol">Submit</strong>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d136113e90 ">
            <p style="margin-bottom:0;">Change a project's status</p>
          </td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d136113e96 ">
            <p>You can change a project's status in two ways.</p>
            <ul>
              <li>
                <p>Click <strong class="uicontrol">Edit</strong> and select a state from the <strong class="uicontrol">Status</strong> list. </p>
              </li>

              <li>
                <p>Use the status buttons. <strong class="uicontrol">Change Status</strong> changes to the next state in sequence: Draft &gt; In-Review &gt; In-Test &gt; Released. <strong class="uicontrol">Released</strong> sets the project to the Released state from the In-Test or In-Review state. Click <strong class="uicontrol">Canceled</strong> if in the Draft, In-Test, or In-Review state.</p>
                <div>
                  <a name="comms_epc_project_management__uuid-838995cf-297e-e037-5a24-b395d4edb67b-en.png__d42e651435a1310"><!-- --></a><img id="comms_epc_project_management__uuid-838995cf-297e-e037-5a24-b395d4edb67b-en.png__d42e651435a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc__projects__status_buttons.png" alt="Change Status">
                </div>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d136113e90 ">
            <p style="margin-bottom:0;">Move a change to a different project.</p>
          </td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d136113e96 ">
            <p>Move a change from one project to another. You can move only one change at a time. Only the owner of the project can move items. You can’t move an item for a project if its <strong class="uicontrol">Lifecycle Status</strong> set to <strong class="uicontrol">Released</strong>.</p>
            <p>Only moving of whole bundles starting from root product is supported. Intermediate parents or child items can’t be moved on their own without moving the whole bundle.</p>
            <p>If any items conflict with existing items, you’re warned and can cancel or continue with the move. If you click <strong class="uicontrol">Proceed</strong> in the dialog box, the matching root is deleted in the root’s hierarchy in the target workset, and the new hierarchy inserted in its place.</p>
            <ol>
              <li>
                <p>From the list of changes in a project, select one item or multiple items to move.</p>
              </li>

              <li>
                <p>Click <strong class="uicontrol">Move</strong>.</p>
              </li>

              <li>
                <p>In the Move Project Items panel, select the project to move the selected items to.</p>
              </li>

              <li>
                <p>Click <strong class="uicontrol">Done</strong>.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d136113e90 ">
            <p style="margin-bottom:0;">Remove a change from a project.</p>
          </td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d136113e96 ">
            <p>Delete an item from the change history in a project. Only the owner of the project can remove items. You can’t delete an item for a project if its <strong class="uicontrol">Lifecycle Status</strong> set to <strong class="uicontrol">Released</strong>.</p>
            <p>The change itself isn’t removed.</p>
            <ol>
              <li>
                <p>From the list of changes in a project, select an item or multiple items to remove.</p>
              </li>

              <li>
                <p>Click <strong class="uicontrol">Delete</strong> and confirm the deletion.</p>
                <p>The change is removed from the project's history.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d136113e90 ">
            <p style="margin-bottom:0;">Review the changed item.</p>
          </td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d136113e96 ">
            <p>From the list of changes in a project, click the arrow for a change item and select <strong class="uicontrol">View Item</strong>.</p>
            <p style="margin-bottom:0;">The object with the change opens on a new page.</p>
          </td>

        </tr>
      </tbody>
    </table>