---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0c34829c3d11de1c09cd12b3fbfa124138d2fab63b068c67b5f9b12433b8ece
title: Customize the Patient Navigation Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_card_view_menu.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_card_view_menu.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecaec596751e07e13a39ccaa4e52683212e07ed1af3a93a4e1b6ef5992a5ef4b
description: Make it quick and easy for care coordinators to get to the information they need. Specify which subtabs open, and in what order, when a care coordinator opens a patient record in the console.
products:
  - Health
release: "264"
---
# Customize the Patient Navigation Component

Make it quick and easy for care coordinators to get to the information they need. Specify which subtabs open, and in what order, when a care coordinator opens a patient record in the console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21293e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e66 ">To customize the patient card navigation menu:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The Patient Navigation component helps care coordinators jump to the pages they need without leaving the patient console. Customize the tab navigation list with the items your care coordinators most frequently use. Add a navigation item to one of the default menu categories, or add a category with new child navigation options.

You can also configure the tab navigation menu to open standard and custom pages or URLs as either primary or secondary tabs. Clicking an item in the menu opens a new tab or subtab related to that patient’s records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note All navigation menu elements appear in alphabetical order. Categories are listed in alphabetical order, as are the subcategories beneath them.

1. From Setup, in the Quick Find box, enter Custom Settings, then select **Custom Settings**.
2. In the list of custom settings, click Manage next to the CardView Dropdown custom setting.
3. Click **New** and complete these fields:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:75%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21293e146">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21293e149">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e146 ">
                  <samp class="parmname">Name</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e149 ">Name of the parent category that contains child menu navigation items. The category
                  name is just a heading and isn’t a navigation link.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e146 ">
                  <samp class="parmname">Category Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e149 ">Enter the name of the custom label for the parent category that contains child menu
                  navigation items, for example Tab_Timeline. The category name is just a heading and isn’t
                  a navigation link. You can use a localized category name in this field. When a value
                  exists for this field, the Category Name field isn’t used.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e146 ">
                  <samp class="parmname">Category Name</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e149 ">Name of the parent category that contains child menu navigation items. The category
                  name is just a heading and isn’t a navigation link.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e146 ">
                  <samp class="parmname">Default Subtab</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e149 ">When selected, the related subtab appears by default in the Health Cloud
                  console.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e146 ">
                  <samp class="parmname">URL Parameter</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e149 ">
                  <p>(Optional) Add more URL parameters to the existing Visualforce page or URL to open
                    the new tab.</p>
                  <p style="margin-bottom:0;">URL parameter format key=value,key2=value</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e146 ">
                  <samp class="parmname">Tab Type</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e149 ">Specify the type of tab for this page: <kbd>Primary</kbd> or
                  <kbd>Subtab</kbd>. A primary tab is the main item to work on. A subtab is
                  related to an item on a primary tab.
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e146 ">
                  <samp class="parmname">Subcategory Name</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e149 ">
                  <p style="margin-bottom:0;">Name of the child category in the menu list. This text is the clickable link that opens
                    the page or tab.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e146 ">
                  <samp class="parmname">Subcategory Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e149 ">Customized label for the name of the child category in the menu list. This text is
                  the clickable link that opens the page or tab. Use a custom label to create a localized
                  category name in this field. When a value exists for this field, the Subcategory Name
                  field isn’t used.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e146 ">
                  <samp class="parmname">Subtab Sort Order</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e149 ">
                  <p>Indicates the order in which this tab appears in the console when it’s been selected
                    as a default tab.</p>
                  <p style="margin-bottom:0;">If you add a configuration record to the menu, then modify the sort
                    order. Since you can’t have two records with the same assigned sort order, create a
                    different version number for the new record.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e146 ">
                  <samp class="parmname">Page Type</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e149 ">
                  <p>Content type of the new page. Specify <kbd>VFpage</kbd>,
                    <kbd>URL</kbd>, or <kbd>LWC</kbd>.
                  </p>
                  <p style="margin-bottom:0;">Make sure to add external
                    URLs to the console’s allowlist so that console users can access that domain.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e146 ">
                  <samp class="parmname">URL</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e149 ">URL to access the page.</td>

              </tr>
            </tbody>
          </table>
4. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_example.png)

Example The following example shows how to add a subtab entitled All Medical Records to a category named Medical Records. The example uses a custom VF page that displays all of a patient’s medical records.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:75%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21293e339">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21293e341">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e339 "><samp class="parmname">Name</samp></td>
                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e341 ">All Medical Data.</td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e339 "><samp class="parmname">Category Label</samp></td>
                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e341 ">To use a localized or customized version of the Category Name field, enter it here.
                  When there’s a value in this field, it’s used instead of the value in Category Name.</td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e339 "><samp class="parmname">Category Name</samp></td>
                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e341 ">Medical Record</td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e339 "><samp class="parmname">Default Subtab</samp></td>
                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e341 ">Enabled so that the subtab shows by default when the page loads</td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e339 "><samp class="parmname">URL Parameter</samp></td>
                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e341 ">Not necessary</td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e339 "><samp class="parmname">Tab Type</samp></td>
                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e341 "><kbd>Subtab</kbd></td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e339 "><samp class="parmname">Subcategory Name</samp></td>
                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e341 ">All Medical Records </td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e339 "><samp class="parmname">Subcategory Label</samp></td>
                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e341 ">To use a localized or customized version of the Subcategory Name field, enter it here.
                  When there’s a value in this field, it’s used instead of the value in Subcategory
                  Name.</td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e339 "><samp class="parmname">Subtab Sort Order</samp></td>
                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e341 ">
                  <p>7.0</p>
                  <p style="margin-bottom:0;">This category displays in the seventh position on the menu.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e339 "><samp class="parmname">Page Type</samp></td>
                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e341 ">
                  <p><kbd>VFpage</kbd></p>
                  <p style="margin-bottom:0;">Make sure to add external URLs to the console’s allowlist so that console users can
                    access that domain.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e339 "><samp class="parmname">URL</samp></td>
                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d21293e341 ">/apex/&lt;VF page name&gt;</td>
              </tr>
            </tbody>
          </table>