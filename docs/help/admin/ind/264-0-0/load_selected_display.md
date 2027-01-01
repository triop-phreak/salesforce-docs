---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5b7a0f6c2e7cdee885c12fc50e189c861c4a590a6eb187c353faeb390d7357b
title: Load Selected Display
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/load_selected_display.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.load_selected_display.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4f34a95f98bbf0bef69c7329bf35f9f6e2ccbf2cfe5f5e2d777e3d79d368ca1
description: To load the display details, configure a master-detail action type in the process contract.
products:
  - Consumer Goods
release: "264"
---
# Load Selected Display

To load the display details, configure a master-detail action type in the process contract.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15085e60">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15085e60 ">To configure a master-detail action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15085e60 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

The master-detail action type is a two-pane page pattern. This action type consists of a master or parent list section and a details section. When a user taps an item from the parent list, the app loads the detailed information of that item in the adjacent details section.

1. To store the display detail, define a process variable in MyDisplay\_DisplayDetailsProcess.processflow.xml in your VS Code Modeler workspace by using this information
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Declaration name</td><td class="slds-cell-wrap">CurrentDisplay</td></tr><tr class=""><td class="slds-cell-wrap">Declaration value</td><td class="slds-cell-wrap">BoMyDisplay</td></tr></tbody></table>
    
    ```
    <Process name="MyDisplay::DisplayDetailsProcess" defaultAction="ShowDisplayDetails" schemaVersion="0.0.0.5">
       <Entry>
         <ProcessContext>
            <Declarations>
                <Declaration name="DisplayList" type="LoMyDisplays" />
                <Declaration name="CurrentDisplay" type="BoMyDisplay" />
            </Declarations>
          <Parameters>
          </Parameters>
          </ProcessContext>
        <EntryActions>
    ```
2. To return the pKey property of the grouped list or master list item, define an itemselected event in MyDisplay\_DisplayDetailsUI.userinterface.xml.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">event</td><td class="slds-cell-wrap">itemSelected</td></tr><tr class=""><td class="slds-cell-wrap">Param name</td><td class="slds-cell-wrap">pKey</td></tr><tr class=""><td class="slds-cell-wrap">Param value</td><td class="slds-cell-wrap">.pkey</td></tr></tbody></table>
    
    ```
    </Items>
               <Events>
                   <ItemSelectedEvent event="itemSelected" resetMultiAreas="true"›
                      <Params>
                         <Param name="pKey" value=".pKey" />
                      </Params>
                  </ItemSelectedEvent>
               </Events>
           </GroupedList>
       </Area>
    </Section>
    ```
3. Register the item selected event in the VIEW action of the process contract.
    
    ```
    <Events>
       <Event name="itemSelected" action="LoadDisplayDetails" />
    </Events>
    ```
4. Create a master detail action, triggered from the item selected event, by using these details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Action name</td><td class="slds-cell-wrap">LoadDisplayDetails</td></tr><tr class=""><td class="slds-cell-wrap">actionType</td><td class="slds-cell-wrap">MASTER_DETAIL_HANDLER</td></tr><tr class=""><td class="slds-cell-wrap">MasterList name</td><td class="slds-cell-wrap">ProcessContext::DisplayList</td></tr><tr class=""><td class="slds-cell-wrap">ItemUnselected type</td><td class="slds-cell-wrap">RELOAD</td></tr><tr class=""><td class="slds-cell-wrap">DetailObject name</td><td class="slds-cell-wrap">ProcessContext::CurrentDisplay</td></tr><tr class=""><td class="slds-cell-wrap">objectClass</td><td class="slds-cell-wrap">BoMyDisplay</td></tr><tr class=""><td class="slds-cell-wrap">Save type</td><td class="slds-cell-wrap">DIRTY</td></tr><tr class=""><td class="slds-cell-wrap">confirmation</td><td class="slds-cell-wrap">FALSE</td></tr><tr class=""><td class="slds-cell-wrap">validate</td><td class="slds-cell-wrap">TRUE</td></tr></tbody></table>
    
    ```
    <Action name="LoadDisplayDetails" actionType="MASTER_DETAIL_HANDLER">
         <MasterList name="ProcessContext::DisplayList">
              <ItemUnselected type="RELOAD" />
         </MasterList>
         <DetailObject name="ProcessContext::CurrentDisplay" objectClass="BoMyDisplay">
               <Save type="DIRTY" confirmation="FALSE" validate="TRUE" />
         </DetailObject>
    </Action>
    ```
5. Save your changes.
6. To test the changes, build the contracts by running this command. `sf modeler workspace build`