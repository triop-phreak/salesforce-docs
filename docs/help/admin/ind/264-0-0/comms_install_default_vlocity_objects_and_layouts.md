---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7ae92edf664fdb2c61acb722bd55bd6a9dddf79fec705b8e1bac48a2baacec8
title: Install Default Vlocity Objects and Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_install_default_vlocity_objects_and_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_install_default_vlocity_objects_and_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0cb1e21421fcec1828843057cbef3d39b950363ff1ff90293b28c523cbf8eafb
description: "This job installs or restores the default Vlocity objects and layout for object classes, including:"
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Install Default Vlocity Objects and Layouts

This job installs or restores the default Vlocity objects and layout for object classes, including:

- Object class
- Object layout
- UI facet
- UI section

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d214966e59">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d214966e65">
            <p style="margin-bottom:0;">Summer '17 and later releases</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d214966e59 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="Summer '17 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d214966e65 ">
            <p style="margin-bottom:0;">None. Installs the EpcDefaultObjects
              DataPack.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d214966e59 ">
            <p style="margin-bottom:0;">Where to Run this Job</p>
          </td>

          <td data-label="Summer '17 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d214966e65 ">
            <p style="margin-bottom:0;">CMT Administration tab</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d214966e59 ">
            <p style="margin-bottom:0;">Risks of Running This Job</p>
          </td>

          <td data-label="Summer '17 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d214966e65 ">
            <p style="margin-bottom:0;">This job overwrites any changes made to default
              Vlocity objects, such as layout customizations in Vlocity Product
              Console.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d214966e59 ">
            <p style="margin-bottom:0;">When Not to Run This Job</p>
          </td>

          <td data-label="Summer '17 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d214966e65 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d214966e59 ">
            <p style="margin-bottom:0;">When to Run This Job</p>
          </td>

          <td data-label="Summer '17 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d214966e65 ">
            <ul>
              <li>
                <p>After installing ​Salesforce Industries
                  Communications, Media, and Energy for the first
                  time.</p>
              </li>

              <li>
                <p>To restore the default objects and layouts.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d214966e59 ">
            <p style="margin-bottom:0;">More Information</p>
          </td>

          <td data-label="Summer '17 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d214966e65 ">
            <p style="margin-bottom:0;">This job provides all object-related hierarchy
              elements. It imports the Vlocity Product Console default view. It also
              replaces the two, separate deprecated jobs for creating default object
              classes and layouts.</p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Resolving Import Errors](https://help.salesforce.com/s/articleView?id=ind.comms_resolving_import_errors.htm&release=264.0.0&type=5)**  
    The Install Default Vlocity Objects and Layouts job installs or restores the default Vlocity objects and layout for object classes. When running the Install Default Objects and Layouts EPC job, if you encounter the error `Import Error: No Configuration Found: Object Class Migration and you are using an org that uses deployed code`, perform these steps.