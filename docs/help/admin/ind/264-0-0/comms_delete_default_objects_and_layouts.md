---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1913a3bbd8299aea84a57e9a875b97e8ed45a4716aad2e9654ccc399bdec481
title: Delete Default Objects and Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_delete_default_objects_and_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_delete_default_objects_and_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f05f696a038ae74f2d11e9b2e80e63f765cd85cca764e2f26e7713e5faa163a4
description: This job deletes the layouts that the Install Default Vlocity Objects and Layouts job creates.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Delete Default Objects and Layouts

This job deletes the layouts that the Install Default Vlocity Objects and Layouts job creates.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d407525e32">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d407525e38">
            <p style="margin-bottom:0;">Summer '17 and later</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d407525e32 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="Summer '17 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d407525e38 ">
            <p style="margin-bottom:0;"><span class="apiname">deleteDefaultLayouts</span> in
              <span class="apiname">EPCPostInstallService</span>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d407525e32 ">
            <p style="margin-bottom:0;">Where to Run this Job</p>
          </td>

          <td data-label="Summer '17 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d407525e38 ">
            <p>From the Vlocity CMT Administration page:</p><a name="comms_delete_default_objects_and_layouts__uuid-c3383d4d-0af7-457a-e700-75c2b36fba0f_procedure-idm231801826574462"><!-- --></a>
            <ol id="comms_delete_default_objects_and_layouts__uuid-c3383d4d-0af7-457a-e700-75c2b36fba0f_procedure-idm231801826574462">
              <li>
                <p>Click&nbsp;EPC Jobs. The EPC Jobs page
                  appears.</p>
              </li>

              <li>
                <p>Click the&nbsp;Start&nbsp;button
                  beside&nbsp;CREATE DEFAULTCONTEXTUAL ADJUSTMENT
                  DATA.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d407525e32 ">
            <p style="margin-bottom:0;">Risks of Running This Job</p>
          </td>

          <td data-label="Summer '17 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d407525e38 ">
            <p style="margin-bottom:0;">This job deletes all default layouts and facets in
              Vlocity Product Console. Before running, record any configuration changes
              so you can re-implement them, if needed.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d407525e32 ">
            <p style="margin-bottom:0;">When to Run This Job</p>
          </td>

          <td data-label="Summer '17 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d407525e38 ">
            <ul>
              <li>
                <p>If your layouts include any customizations and you want to restore
                  the default layouts or facets</p>
              </li>

              <li>
                <p>When you are prepared to re-create all customized layouts and
                  facets</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d407525e32 ">
            <p style="margin-bottom:0;">More Information</p>
          </td>

          <td data-label="Summer '17 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d407525e38 ">
            <p>The Delete Default Objects and Layouts job removes
              <strong class="uicontrol">ObjectFacet__c</strong> and
              <strong class="uicontrol">ObjectLayout__c</strong> data.
            </p>
            <p>The Delete
              Default Objects and Layouts job may be useful if a problem occurs in a
              layout or facet.</p>
            <p style="margin-bottom:0;">After running the Delete Default Objects and
              Layouts job, run the Install Default Vlocity Objects and Layouts
              job.</p>
          </td>

        </tr>
      </tbody>
    </table>