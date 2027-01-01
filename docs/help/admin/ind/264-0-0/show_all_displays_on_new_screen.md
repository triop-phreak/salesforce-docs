---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55c355989a80af615f70ac7c532995a8bb1fd2ca77c3d8193478af09fd5ca13d
title: Show All Displays on a New Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/show_all_displays_on_new_screen.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.show_all_displays_on_new_screen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4ed7c8f596cd0a1e9aef78ad5c0247c68fcd1b6da3144be102f228fa85ca537
description: To launch a new screen that shows a scrollable list of all the display record, add a button with icon to the Display cockpit card and assign action to the button. The section of the screen that shows the compilation of displays is the master list or parent list.
products:
  - Consumer Goods
release: "264"
---
# Show All Displays on a New Page

To launch a new screen that shows a scrollable list of all the display record, add a button with icon to the Display cockpit card and assign action to the button. The section of the screen that shows the compilation of displays is the master list or parent list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7402e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7402e60 ">To add and configure a master-detail page</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7402e60 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

## Add the Show All Displays Button

To launch a new page, add and configure the Show All button on the Display cockpit card.

1. Add a LinkBar section to the card container in $workspace/src/Application/PR/Application\_Cockpit/Application\_CockpitUI.userinterface.xml.
2. Add an image button with a label binding and an image binding to the link bar. Use these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Button label</td><td class="slds-cell-wrap">SHOW ALL DISPLAYS</td></tr><tr class=""><td class="slds-cell-wrap">ID of the icon to use in button</td><td class="slds-cell-wrap">Shelf.png</td></tr><tr class=""><td class="slds-cell-wrap">Button pressed event name for the button</td><td class="slds-cell-wrap">CardDisplay_showAllDisplays</td></tr></tbody></table>
    
    ```
    </CockpitList>
        <LinkBar>
           <ImageButton name="ShowAllDisplaysButton">
               <Bindings>
                  <Resource target="Text" type="Label" id="ShowAllDisplaysLink" defaultLabel="SHOW ALL DISPLAYS" bindingMode="ONE_WAY" />
                  <Resource target="Image" type="Image" id="Shelf" defaultImage="Shelf" />
               </Bindings>
               <Events>
                  <ButtonPressedEvent event="CardDisplay_showAllDisplays" />
               </Events>
           </ImageButton>
        </LinkBar>
     </CardContainer>
    <!-- Display Card END-->
    ```
3. Save your changes.
4. To test the changes, build the contracts by running this command. `sf modeler workspace build`
5. To view the changes in the simulation app, start the server by running this command. `sf modeler workspace server start`
6. Register the event in the VIEW action in $workspace/src/Application/PR/Application\_Cockpit/Application\_CockpitProcess.processflow.xml.
    
    ```
    <!- Card: Display ->
      <Event name="CardDisplay_loadData" action="CardDisplay_loadData" />
      <Event name="CardDisplay_showAllDisplays" action="CardDisplay_loadD
    ```
7. Use an action of action type PROCESS to call another process. To launch the master detail page, add a process action by using these details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">action name</td><td class="slds-cell-wrap">CardDisplay_loadDisplayDetails</td></tr><tr class=""><td class="slds-cell-wrap">actionType</td><td class="slds-cell-wrap">PROCESS</td></tr><tr class=""><td class="slds-cell-wrap">process</td><td class="slds-cell-wrap">MyDisplay::DisplayDetailsProcess</td></tr></tbody></table>
    
    ```
    <Action name="CardDisplay_loadDisplayDetails" actionType="PROCESS" process="MyDisplay::DisplayDetailsProcess">
    </Action>
    <!- Card: Display End-->
    ```

You can use an action of PROCESS action type to call another process with a VIEW action to show another Ul page. When you click the Back button in the new Ul page, the system navigates you back to the caller process.

![Shows the newly added Show All Displays button after configuring the cockpit card.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_show_all_displays_button.png)

## Create the Master Page

Define the master or parent and detail page pattern on the new page and then configure the master section.

1. To define the UI contract of the new page, add the MyDisplay\_DisplayDetailsUI.userinterface.xml contract at $workspace/src/MyDisplay/PR/MyDisplay\_DisplayDetails by running the command `sf modeler workspace add`
2. Configure the master-detail page pattern in the page header by using these details.
    
    1. pagePattern: `MasterDetailSectionPage` to use master (master list) detail (detail section) pattern
    2. masterSectionFlex: Specify the value of the page reserved for the master list in percent. For example, 40.
    3. detailSectionFlex: Specify the value of the page reserved for the detail section in percent. For example, 60.
    4. title: Specify a static title for the master page header. For example, Display Details
    
    ```
    <UIDescription name="MyDisplay::DisplayDetailsUI" schemaVersion="0.0.0.5";
        <Page pagePattern="MasterDetailSectionPage" masterSectionFlex="40" detailSectionFlex="60">
          <PageHeader>
             <Bindings>
                <Resource target="title" type="Label" id="DisplayDetailsTitle" defaultLabel="Display Details"/>
             </Bindings>
          </PageHeader>
    ```
3. To show the list of displays, define the master section by using this code.
    
    1. Define a data source that points to the display list and use the GroupedList element to specify the master list.
        
        ```
        <Section sectionName="masterSection" sectionPattern="SingleAreaSection">
               <Area areaName="mainArea" areaPattern="SingleElementArea">
                      <GroupedList name="displayList" master="true" dataSource="ProcessContext::DisplayList.items []">
                             <Items name="Items" itemPattern="displayDetailsDisplayListItems">
                                    <ItemListLayout>
                                           <Tablet>
                                                  <Default>
                                                         <Col width="1em" layoutType="Image" bindingId="Icon" />
                                                         <Col flex="1">
                                                                <Row layoutType="itemIdentifierCockpit" bindingId="Row_Name" />
                                                                <Row layoutType="itemSecondaryCockpit" bindingId="Row_Description" />
                                                         </Col>
                                                  </Default>
                                           </Tablet>
                                           <Phone>
                                                  <Default>
                                                         <Col width="lem" layoutType="Image" bindingId="Icon" />
                                                         <Col flex="1">
                                                                <Row layoutType="itemIdentifierCockpit" bindingId="Row_Name" />
                                                         </Col>
                                                  </Default>
                                           </Phone>
                                    </ItemListLayout>
                                    <Bindings>
                                           <Binding target="Row_Name" type="Text" binding=".name" bindingMode="ONE_WAY" />
                                           <Binding target="Row_Description" type="Text" binding=".description" bindingMode="ONE_WAY" />
                                           <Binding target="Icon" type="Image" binding=".iconId" bindingMode="ONE_WAY" />
                                    </Bindings>
                             </Items>
                      </GroupedList>
               </Area>
        </Section>
        ```
    2. Create an empty area element as a placeholder for the detail section.
    
    ```
    <Section sectionName="detailSection" sectionPattern="SingleAreaSection">
            <Area areaName="mainArea" areaPattern="GroupedElementsArea">
            </Area>
    </Section>
    ```
4. To load the display list and render the new UI page, configure the MyDisplay\_DisplayDetailsProcess.processflow.xml process contract at $workspace/src/MyDisplay/PR/MyDisplay\_DisplayDetails.
    
    1. In `defaultAction`, enter `ShowDisplayDetails`.
        
        When the process to render the UI starts, the system first calls the `defaultAction`.
    2. To store the display list, enter `DisplayList` in `name` and `LoMyDisplays` in `type`.
    
    ```
    <Process name="MyDisplay::DisplayDetailsProcess” defaultAction="ShowDisplayDetails" schemaVersion="0.0.0.5"›
       <Entry>
         <ProcessContext>
             <Declarations>
                <Declaration name="DisplayList" type="LoMyDisplays" />
             </Declarations>
             <Parameters>
             </Parameters>
         </ProcessContext>
    ```
5. To load the display list in ProcessContext::DisplayList, use an entry action.
    
    Entry actions are called when the process starts and are independent of any conditions or events. You can define multiple entry actions.
    
    1. Reuse the display list LoMyDisplay and store it in the process variable.
    2. Define a Return subnode for the entry action.
    
    ```
    </ProcessContext>
         <EntryActions>
              <Action name="loadDisplayList" actionType="LOAD" type="LoMyDisplays"
                  <Return name="ProcessContext::DisplayList" />
              </Action>
          </EntryActions>
        </Entry>
    ```
6. To link the process with the UI definition, define the VIEW action.
    
    The UI is referenced via the name we used in the UI contract.
    
    ```
    <Body>
      <Actions>
      <!-- View Action -->
         <Action name="ShowDisplayDetails" actionType="VIEW">
            <UIDescription>MyDisplay::DisplayDetailsUI</UIDescription>
            <Events>
            </Events>
         </Action>
      </Actions>
    </Body>
         </Process>
    ```
7. Save your changes.
8. To test the changes, build the contracts by running this command. `sf modeler workspace build`
9. Refresh the simulator app.
10. On the Display card, click **SHOW ALL DISPLAYS**.

The new UI page opens as shown.

![Images shows the master or parent list page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_master_screen.png)