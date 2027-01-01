---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eef229a85f58b94cd3474a04c68435d6d6fe707060e3d9222421012dcd28e73f
title: Implement a Menu to Generate PDF Reports for Store Displays
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/implement_a_menu_to_generate_pdf_reports_for_store_displays.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.implement_a_menu_to_generate_pdf_reports_for_store_displays.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aba2c4da28c360f8129e444be25124a8407eada63d7257a61b53205f6be69469
description: Configure the MyDisplay_DisplayDetailsUI.userinterface.xml contract to create a menu in the Displays cockpit card of the Consumer Goods offline mobile app. This new menu shows the button to generate PDF reports for store displays.
products:
  - Consumer Goods
release: "264"
---
# Implement a Menu to Generate PDF Reports for Store Displays

Configure the MyDisplay\_DisplayDetailsUI.userinterface.xml contract to create a menu in the Displays cockpit card of the Consumer Goods offline mobile app. This new menu shows the button to generate PDF reports for store displays.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13407e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13407e63 ">To implement a menu to generate PDF reports for store displays:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13407e63 ">CG Cloud Developer AND Admin</td>

          </tr>
        </tbody>
      </table>

For better usability, create menu items at the page level of the app UI and not at the area level. Menu items that you create at the page level appear in the master layout and detail layout areas of the mobile screen.

1. Open the Consumer Goods offline mobile app and go to the Your Day cockpit.
2. To create a menu item on the Displays cockpit card, open the MyDisplay\_DisplayDetailsUI.userinterface.xml contract located at $workspace/src/MyDisplay/PL/MyDisplayPDF.
3. Under the detailArea node, enter this code snippet:
    
    ```
    <MenuItems>
      <MenuItem directlyVisible="false" itemId="PrintPDF">
        <Bindings>
          <Resource target="Text" type="Label" id="PrintPDF" defaultLabel="Print PDF" />
          <Resource target="Icon" type="Image" id="ShowPrint_PB" />
        </Bindings>
        <Events>
          <ButtonPressedEvent event="printPDF" />
        </Events>
      </MenuItem>
    </MenuItems>
    ```
4. Save your changes.
5. To check for validation errors, build your contracts by running `sf mdl build`.