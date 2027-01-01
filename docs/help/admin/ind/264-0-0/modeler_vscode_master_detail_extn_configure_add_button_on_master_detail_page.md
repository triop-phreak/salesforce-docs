---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70011c132410e64a17c9d8129e034df96270ba29c9648d61cbbebffe1f8fd783
title: Configure an Add Button to the Master Detail Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_master_detail_extn_configure_add_button_on_master_detail_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_configure_add_button_on_master_detail_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8208e57e330ede54693841a0c6d0f165f2ff2bbcb86912dc3f04f561888160d3
description: Use Visual Studio Code based Modeler to add a button on the Master Detail dialog and trigger an event to open the Add Display wizard. When a user taps the Create button on the user interface, the Master-Detail process starts the Create wizard.
products:
  - Consumer Goods
release: "264"
---
# Configure an Add Button to the Master Detail Page

Use Visual Studio Code based Modeler to add a button on the Master Detail dialog and trigger an event to open the Add Display wizard. When a user taps the Create button on the user interface, the Master-Detail process starts the Create wizard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69667e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69667e60 ">To add a button action in master layout in VS Code Modeler</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69667e60 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

1. In Visual Studio (VS) Code based Modeler, add this code snippet to the `PageHeader` section of the user interface in MyDisplay\_MyDisplayDetailsUI.userinterface.xml.
    
    This code snippet creates the AddDisplay menu item, which is always visible. It includes bindings for a text label with the default value Add Display and an icon image with the ID Plus\_PB. The menu item also has an event listener for when the button is pressed, triggering the addDisplay event.
    
    ```
    <MenuItems>
      <MenuItem directlyVisible="true" itemId="AddDisplay">
        <Bindings>
          <Resource target="Text" type="Label" id="AddDisplay" defaultLabel="Add Display"/>
          <Resource target="Icon" type="Image" id="Plus_PB" />
        </Bindings>
        <Events>
          <ButtonPressedEvent event="addDisplay" />
        </Events>
      </MenuItem>
    </MenuItems>
    ```
2. Save your changes.
3. Add these codes to the respective sections of MyDisplay\_DisplayDetailsUI.processflow.xml.
    1. Add this snippet to the Declaration section.
        
        ```
        <Declaration name="Name" type="DomText" />
        <Declaration name="Description" type="DomLongDescription" />
        <Declaration name="CompetitorDisplay" type="DomBool" />
        <Declaration name="Type" type="DomDisplayType"/>
        ```
    2. Add this snippet to the Events section of the view action of the process.
        
        ```
        <Event name="addDisplay" action="LoadDisplayDetails.create"/>
        ```
    3. Add this snippet to the `DetailObject` section of the MASTER\_DETAIL\_HANDLER Action of the process.
        
        This code snippet includes various return values such as name, description, competitor display, and type. The autoSave attribute is set to FALSE, indicating that the wizard process won't automatically save any changes.
        
        ```
        <Create autoSave="FALSE">
          <WizardProcess name="MyDisplay::MyCreateNewWizardProcess" submitParameter="ProcessContext::AddDisplay_ButtonPressed">
            <ReturnValues>
              <Return name="ProcessContext::Name" value="Name" />
              <Return name="ProcessContext::Description" value="Description" />
              <Return name="ProcessContext::CompetitorDisplay" value="CompetitorDisplay" />
              <Return name="ProcessContext::Type" value="Type" />
              <Return name="ProcessContext::AddDisplay_ButtonPressed" value="buttonPressed" />
            </ReturnValues>
          </WizardProcess>
        </Create>
        ```
    4. Save your changes.
4. To check for validation errors, build the contracts by running this command: `sf modeler workspace build`.