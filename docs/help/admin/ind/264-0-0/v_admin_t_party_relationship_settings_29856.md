---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38ce3e36a824904704394ae9c4108268a2d86fa6bd8c048b7f3b349e50934134
title: Party Relationship Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_party_relationship_settings_29856.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_party_relationship_settings_29856.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8acf6ef34ea9550f25605a3e549a792205f68eda3699573b1969662430ea76e2
description: You must define the characteristics of a specific relationship, including the Ids of the related object records, their roles, and a value representing the strength of the relationship.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Party Relationship Settings

You must define the characteristics of a specific relationship, including the Ids of the related object records, their roles, and a value representing the strength of the relationship.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Party Relationship Settings">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191468e28">
            <p style="margin-bottom:0;">Setting</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191468e33">
            <p style="margin-bottom:0;">Required?</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191468e38">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191468e43">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e28 ">
            <p style="margin-bottom:0;">Relationship Name</p>
          </td>
          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e33 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e38 ">
            <p style="margin-bottom:0;">A name for this relationship.</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e43 ">
            <p style="margin-bottom:0;"> <kbd>Jane and Alex</kbd>
            </p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e28 ">
            <p style="margin-bottom:0;">Target Party Id</p>
          </td>
          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e33 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e38 ">
            <p style="margin-bottom:0;">The target party in the relationship. You can search for the target party by name.</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e43 ">
            <p style="margin-bottom:0;"> <kbd>Alex Lang</kbd>
            </p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e28 ">
            <p style="margin-bottom:0;">Source Party Id</p>
          </td>
          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e33 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e38 ">
            <p style="margin-bottom:0;">The source party in the relationship. You can search for the source party by Name.</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e43 ">
            <p style="margin-bottom:0;"> <kbd>Jane Doe</kbd>
            </p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e28 ">
            <p style="margin-bottom:0;">Primary Role</p>
          </td>
          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e33 ">
            <p style="margin-bottom:0;">No</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e38 ">
            <p style="margin-bottom:0;">An optional label to override the Source Role in the Party Relationship Type.</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e43 ">
            <p style="margin-bottom:0;"> <kbd>Aunt</kbd>
            </p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e28 ">
            <p style="margin-bottom:0;">Target Role</p>
          </td>
          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e33 ">
            <p style="margin-bottom:0;">No</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e38 ">
            <p style="margin-bottom:0;">An optional label to override the Target Role in the Party Relationship Type.</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e43 ">
            <p style="margin-bottom:0;"> <kbd>Nephew</kbd>
            </p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e28 ">
            <p style="margin-bottom:0;">Influence Score</p>
          </td>
          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e33 ">
            <p style="margin-bottom:0;">No</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e38 ">
            <p style="margin-bottom:0;">An integer from 1 to 5 indicating degree of influence.</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e43 ">
            <p style="margin-bottom:0;"> <kbd>4</kbd>
            </p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e28 ">
            <p style="margin-bottom:0;">Active</p>
          </td>
          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e33 ">
            <p style="margin-bottom:0;">No</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e38 ">
            <p style="margin-bottom:0;">Whether the relationship is currently active.</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e43 ">
            <p style="margin-bottom:0;">Checked</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e28 ">
            <p style="margin-bottom:0;">Relationship Start Date</p>
          </td>
          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e33 ">
            <p style="margin-bottom:0;">No</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e38 ">
            <p>When the relationship began.</p>
            <p style="margin-bottom:0;">For a Timeline graph, this value must be specified or the graph shows no data for the relationship.</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e43 ">
            <p style="margin-bottom:0;"> <kbd>3/4/1993</kbd>
            </p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e28 ">
            <p style="margin-bottom:0;">Relationship End Date</p>
          </td>
          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e33 ">
            <p style="margin-bottom:0;">No</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e38 ">
            <p style="margin-bottom:0;">When the relationship ended.</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e43 ">
            <p style="margin-bottom:0;">(no value)</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e28 ">
            <p style="margin-bottom:0;">Relationship Type</p>
          </td>
          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e33 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e38 ">
            <p style="margin-bottom:0;">A Party Relationship Type. You can search for the type by Source Role.</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e43 ">
            <p style="margin-bottom:0;"> <strong class="uicontrol">Relative</strong>
            </p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e28 ">
            <p style="margin-bottom:0;">Comment</p>
          </td>
          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e33 ">
            <p style="margin-bottom:0;">No</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e38 ">
            <p style="margin-bottom:0;">An optional text string to describe the relationship.</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e43 ">
            <p style="margin-bottom:0;"> <kbd>Alex looks up to Jane and takes her advice seriously.</kbd>
            </p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e28 ">
            <p style="margin-bottom:0;">Strength</p>
          </td>
          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e33 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e38 ">
            <p>An integer field that specifies the strength of the relationship.</p>
            <p>For a radial graph, specify the closeness of the relationship on a scale from 1 to 5.</p>
            <p>For a Sankey diagram, specify the thickness of the flow with a positive integer.</p>
            <p style="margin-bottom:0;">To display the Strength field for editing and configure its length, see Configure the Strength Field for Party Relationships.</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d191468e43 ">
            <p style="margin-bottom:0;"> <kbd>4</kbd>
            </p>
          </td>
        </tr>
      </tbody>
    </table>