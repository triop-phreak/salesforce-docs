---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b893c95bd5761f466a0450e6f7a6916b99c54fff865f7af2194f2c5881a4fe6
title: View Display Information on the Details Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/view_display_info_on_details_screen.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.view_display_info_on_details_screen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1c7fa5c8020673ca490961b2271030543d33eaa613187dd1a6fdef34147d15f
description: Create a Details page by using the master-detail pattern and link the page to a cockpit card button.
products:
  - Consumer Goods
release: "264"
---
# View Display Information on the Details Page

Create a Details page by using the master-detail pattern and link the page to a cockpit card button.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18912e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18912e60 ">To add and configure a master-detail page</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18912e60 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

Add UI controls to the detail section and bind the controls to the new business object properties. The process listens to the `itemSelected` event and uses the master detail handler action to load the business object. The business object represents one display record and the data source loads the record by using its primary key (pKey) or ID.

Use these instructions to add UI controls to the detail area in the $workspace/src/MyDisplay/PR/MyDisplay\_DisplayDetails/MyDisplay\_DisplayDetailsUI.userinterface.xml UI contract.

1. To group multiple controls, in MyDisplay\_DisplayDetailsUI.userinterface.xml, add a `GroupElement` with title binding.
    1. To show the display name, in `InputArea`, enter Info in name and title.
        
        `InputArea` supports dynamic binding.
    2. Bind `InputArea` to `CurrentDisplay` that represents one display record.
    3. To show the description, in `InputAreaMultiLine`, enter Name in name and label, and Name of the current display in value.
        
        `InputAreaMultiLine` supports multiple rows for longer texts.
    4. Bind `InputAreaMultiLine` to the `CurrentDisplay` object. In `name`, specify Description and in `noOfRows` enter 3.
2. To show the competitor display flag, add another `GroupElement` called type. Configure the `type` GroupElement by using these details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">name</td><td class="slds-cell-wrap">CompetitorDisplay</td></tr><tr class=""><td class="slds-cell-wrap">label</td><td class="slds-cell-wrap">Competitor Display</td></tr><tr class=""><td class="slds-cell-wrap">checkedValue</td><td class="slds-cell-wrap">competitorDisplay flag of the current display</td></tr></tbody></table>
    
    The detailSection configuration in MyDisplay\_DisplayDetailsUI.userinterface.xml should look like this.
    
    ```
    <Section sectionName="detailSection" sectionPattern="SingleAreaSection">
        <Area areaName="detailArea" areaPattern="GroupedElementsArea">
            <GroupElement name="Info">
                <Bindings>
                    <Resource target="Title" type="Label" id="DisplayDetailInfoGroup" defaultLabel="Info" />
                </Bindings>
                <InputArea name="Name">
                    <Bindings>
                        <Resource target="Label" type="Label" id="DisplayName" defaultLabel="Name" />
                        <Binding target="Value" binding="ProcessContext::CurrentDisplay.name" bindingMode="TWO_WAY" />
                    </Bindings>
                </InputArea>
                <InputAreaMultiLine name="Description" noOfRows="3">
                    <Bindings>
                        <Resource target="Label" type="Label" id="DisplayDescription" defaultLabel="Description" />
                        <Binding target="Value" binding="ProcessContext::CurrentDisplay.description" bindingMode="TWO_WAY" />
                    </Bindings>
                </InputAreaMultiLine>
            </GroupElement>
            <GroupElement name="Type">
                <Bindings>
                    <Resource target="Title" type="Label" id="DisplayDetailTypeGroup" defaultLabel="Type" />
                </Bindings>
                <CheckBox name="CompetitorDisplay">
                    <Bindings>
                        <Resource target="Label" type="Label" id="CompetitorDisplayCB" defaultLabel="Competitor Display" />
                        <Binding target="checkedValue" binding="ProcessContext::CurrentDisplay.competitorDisplay" bindingMode="TWO_WAY" />
                    </Bindings>
                </CheckBox>
            </GroupElement>
        </Area>
    </Section>
    ```
3. Save your changes.
4. To test the changes, build the contracts by running this command. `sf modeler workspace build`

- **[Load Selected Display](https://help.salesforce.com/s/articleView?id=ind.load_selected_display.htm&release=264.0.0&type=5)**  
    To load the display details, configure a master-detail action type in the process contract.
- **[Add a Business Object to Load the Display Details](https://help.salesforce.com/s/articleView?id=ind.add_business_object_to_load_details.htm&release=264.0.0&type=5)**  
    When you tap a list item on the parent list, for the master-detail handler to load the item detail, create a business object (CurrentDisplay).