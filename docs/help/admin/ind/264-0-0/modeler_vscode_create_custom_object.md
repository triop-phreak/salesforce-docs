---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecd34f7690fd58f1425285b30c25b3b2eb73ef4e3982aba58c9fce9e19d00967
title: Create a Custom Salesforce Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_create_custom_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_create_custom_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ece75b9c26de86ccd4a105f239372773dbb8d446a803f253e2612ce6f555bad
description: To store the display information in Salesforce, create a custom object named Display with custom fields.
products:
  - Consumer Goods
release: "264"
---
# Create a Custom Salesforce Object

To store the display information in Salesforce, create a custom object named Display with custom fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51634e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51634e63 ">To create a custom object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51634e63 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager and in Create, click **Custom Object**.
2. Define the custom object with these details.
    1. In Label, enter Display.
    2. In Object Name, select **Display**.
    3. In Description, enter Holds information about the displays placed in a store.
    4. In Record Name, specify **Display Name**.
    5. In Data Type, select **Text**.
3. Add fields to the Displays object by using the information in this table.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <thead class="slds-text-title_caps ">
              <tr><th class="slds-cell-wrap" scope="col" id="d51634e159">Field Label</th>
              <th class="slds-cell-wrap" scope="col" id="d51634e162">Field Name</th>
              <th class="slds-cell-wrap" scope="col" id="d51634e165">Data Type</th>
              <th class="slds-cell-wrap" scope="col" id="d51634e168">Sample Description</th>
            </tr></thead>
            <tbody><tr class="">
              <td class="slds-cell-wrap" data-label="Field Label" headers="d51634e159">
                <strong class="uicontrol">Description</strong>
              </td>
              <td class="slds-cell-wrap" data-label="Field Name" headers="d51634e162">Description__c</td>
              <td class="slds-cell-wrap" data-label="Data Type" headers="d51634e165">Text Area (Long) - 1024 chars</td>
              <td class="slds-cell-wrap" data-label="Sample Description" headers="d51634e168">Description of the display.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field Label" headers="d51634e159">
                <strong class="uicontrol">Competitor Display</strong>
              </td>
              <td class="slds-cell-wrap" data-label="Field Name" headers="d51634e162">Competitor_Display__c</td>
              <td class="slds-cell-wrap" data-label="Data Type" headers="d51634e165">Checkbox</td>
              <td class="slds-cell-wrap" data-label="Sample Description" headers="d51634e168">Indicates if the display is from a competitor.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field Label" headers="d51634e159">
                <strong class="uicontrol">Type</strong>
              </td>
              <td class="slds-cell-wrap" data-label="Field Name" headers="d51634e162">Type__c</td>
              <td class="slds-cell-wrap" data-label="Data Type" headers="d51634e165">
                <p>Picklist</p>
                <p>For picklist values, add these entries in Value.</p>
                <ul>
                  <li>Dump Bin</li>

                  <li>Freestanding</li>

                  <li>Glorifier</li>

                  <li>Isle</li>

                  <li>Shelf</li>

                  <li>Table</li>

                </ul>

              </td>
              <td class="slds-cell-wrap" data-label="Sample Description" headers="d51634e168">Type of display.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field Label" headers="d51634e159">
                <strong class="uicontrol">Sales Org</strong>
              </td>
              <td class="slds-cell-wrap" data-label="Field Name" headers="d51634e162">Sales_Org__c</td>
              <td class="slds-cell-wrap" data-label="Data Type" headers="d51634e165">
                <p>Picklist</p>
                <p>Use the <strong class="uicontrol">Use global picklist value set</strong> option and select
                  <strong class="uicontrol">Sales Org</strong> from the list.
                </p>
              </td>
              <td class="slds-cell-wrap" data-label="Sample Description" headers="d51634e168">Describes the sales org the display belongs to.</td>
            </tr>
          </tbody></table>
4. Save your changes.

- **[Configure Permissions on Display Card](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_configure_permissions_on_display_card.htm&release=264.0.0&type=5)**  
    Assign permissions to Consumer Goods Cloud (CG Cloud) users and system administrators to grant access to visits and tasks.
- **[Set Up a Tab Page](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_set_tab_page.htm&release=264.0.0&type=5)**  
    Admins or sales reps can quickly search for and open the Display page in the org through App Launcher when you create a custom tab for Display.
- **[Create Demo Data](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_create_demo_data.htm&release=264.0.0&type=5)**  
    Add display items to the Display object. You can create sample data manually or by importing a CSV file through the Data Import Wizard.