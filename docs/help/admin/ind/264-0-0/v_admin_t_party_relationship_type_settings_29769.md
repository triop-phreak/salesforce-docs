---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27f327674bc5e979f8c79593d61744d0d90bff81754159c3b69d6455097c2aac
title: Party Relationship Type Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_party_relationship_type_settings_29769.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_party_relationship_type_settings_29769.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 874333c447f7d2a903a6947ab878c2d6a605c90eec91e3b2f8caede945711e97
description: Party Relationship Types are templates for Party Relationships. You must define the objects in the relationship and the role for each object.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Party Relationship Type Settings

Party Relationship Types are templates for Party Relationships. You must define the objects in the relationship and the role for each object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Party Relationship Type Settings">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d367078e28">
            <p style="margin-bottom:0;">Setting</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d367078e33">
            <p style="margin-bottom:0;">Required?</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d367078e38">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d367078e43">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e28 ">
            <p style="margin-bottom:0;">Source Role</p>
          </td>
          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e33 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e38 ">
            <p style="margin-bottom:0;">The primary role in the relationship.</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e43 ">
            <p style="margin-bottom:0;"> <kbd>Board Member</kbd>
            </p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e28 ">
            <p style="margin-bottom:0;">Target Role</p>
          </td>
          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e33 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e38 ">
            <p style="margin-bottom:0;">The secondary role in the relationship.</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e43 ">
            <p style="margin-bottom:0;"> <kbd>Company</kbd>
            </p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e28 ">
            <p style="margin-bottom:0;">Label String</p>
          </td>
          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e33 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e38 ">
            <p>In party-bound Relationship Graphs, this is the label that appears when the mouse hovers over the relationship. The <code>{SOURCE}</code> and <code>{TARGET}</code> variables must be included.</p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                  <p>In any-object Relationship Graphs, this text is not used by default. However, you can reference it from the Relationship Graph Traversal object.</p>
                </div>
              </div>
            </div>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e43 ">
            <p style="margin-bottom:0;"> <kbd>{SOURCE} is a board member of {TARGET}</kbd>
            </p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e28 ">
            <p style="margin-bottom:0;">Source Party Type</p>
          </td>
          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e33 ">
            <p style="margin-bottom:0;">No</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e38 ">
            <p style="margin-bottom:0;">The object type for the primary role.</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e43 ">
            <p style="margin-bottom:0;"> <strong class="uicontrol">Contact</strong>
            </p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e28 ">
            <p style="margin-bottom:0;">Target Party Type</p>
          </td>
          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e33 ">
            <p style="margin-bottom:0;">No</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e38 ">
            <p style="margin-bottom:0;">The object type for the secondary role.</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e43 ">
            <p style="margin-bottom:0;"> <strong class="uicontrol">Account</strong>
            </p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e28 ">
            <p style="margin-bottom:0;">Color</p>
          </td>
          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e33 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e38 ">
            <p style="margin-bottom:0;">A hex value specifying the color of the line on the graph that depicts the relationship. See the <a href="https://www.w3schools.com/colors/colors_picker.asp" target="_blank">HTML Color Picker</a>.</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d367078e43 ">
            <p style="margin-bottom:0;"> <kbd>#ff3300</kbd> (Red-Orange)</p>
          </td>
        </tr>
      </tbody>
    </table>