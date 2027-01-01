---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9417c63aecda4551ab2f89a5d3e1c7c4d391752302c6688b5e4ea10292b5fc4
title: Open Display Record Detail From Cockpit Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/open_display_record_detail_from_cockpit_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.open_display_record_detail_from_cockpit_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3865da0b540903c3f64935b54f091353a81fc819cf178b094d5de8c56d4b5072
description: Sales reps can tap a display record on the cockpit card and launch the display detail page directly on a master detail screen. For example, when you tap the Summer Sale Dump Bin display on the Display cockpit card, the app opens the matching record in the master list and shows its details.
products:
  - Consumer Goods
release: "264"
---
# Open Display Record Detail From Cockpit Card

Sales reps can tap a display record on the cockpit card and launch the display detail page directly on a master detail screen. For example, when you tap the Summer Sale Dump Bin display on the Display cockpit card, the app opens the matching record in the master list and shows its details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29678e60">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29678e60 ">To add and configure a master-detail page</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29678e60 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

1. In your VS Code Modeler workspace, add an `ItemSelectedEvent` event for the cockpit card in Application\_CockpitUI.userinterface.xml by using these details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">event</td><td class="slds-cell-wrap">CardDisplay_itemSelected</td></tr><tr class=""><td class="slds-cell-wrap">Param name</td><td class="slds-cell-wrap">pKey</td></tr><tr class=""><td class="slds-cell-wrap">Param value</td><td class="slds-cell-wrap">.pKey</td></tr></tbody></table>
    
    The ItemSelectedEvent event configuration in Application\_CockpitUI.userinterface.xml looks this:
    
    ```
    <Binding target="Icon" type="Image" binding=".iconId" bindingMode="ONE_WAY" />
        </Bindings>
        </Items>
        <Events>
           <ItemSelectedEvent event="CardDisplay_itemSelected">
               <Params>
                   <Param name="pKey" value=".pKey" />
               </Params>
           </ItemSelectedEvent>
       </Events>
    </CockpitList>
    <LinkBar>
        <ImageButton name="ShowAllDisplaysButton">
    ```
2. Register the `ItemSelectedEvent` in the `VIEW` action in the Application\_CockpitProcess.processflow.xml process contract.
    
    ```
    <!-- Card: Display -->
    <Event name="CardDisplay_loadData" action="CardDisplay_loadData" />
    <Event name="CardDisplay_showAllDisplays" action="CardDisplay_loadDisplayDetails" />
    <Event name="CardDisplay_itemSelected" action="CardDisplay_showSelectedDisplayDetails" /›
    <! -- Card: Activities -->
    ```
3. To invoke the detail page, add the `CardDisplay_showSelectedDisplayDetails` action through the `ItemSelectedEvent`. Hand over a string called `Mode`, which a type of decision flag in the detail process.
    
    This action calls the new display detail process and hands over the pKey of the selected item (through the item selected event). This is needed to select the item in the master list.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <tbody><tr class="">
              <td class="slds-cell-wrap">name</td>
              <td class="slds-cell-wrap">CardDisplay_ShowSelectedDisplayDetails</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">actionType</td>
              <td class="slds-cell-wrap">PROCESS</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">process</td>
              <td class="slds-cell-wrap">MyDisplay::DisplayDetailsProcess</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">Param input name and value</td>
              <td class="slds-cell-wrap">
                <p>DisplayPKey</p> and <p>Event.pKey</p>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">Param input name, value, and type</td>
              <td class="slds-cell-wrap">
                <p>Mode</p>, <p>Cockpit</p>, and <p>Literal</p>
              </td>
            </tr>
          </tbody></table>
    
    The action configuration looks like this:
    
    ```
    <Action name="CardDisplay_showSelectedDisplayDetails" actionType="PROCESS" process="MyDisplay::DisplayDetailsProcess">
        <Parameters>
           <Input name="DisplayPKey" value="Event.pKey" />
           <Input name="Mode" type="Literal" value="Cockpit" />
        </Parameters>
    </Action>
    <!-- Card: Display  END-->
    ```
4. To invoke the new master detail page through the item selected event, configure the new display detail process in the MyDisplay\_DisplayDetailsProcess.processflow.xml process contract by using these instructions.
    1. To enable selection of an item from the master list, define the input parameters transferred from the cockpit process in the MyDisplay::DisplayDetailsProcess.processflow.xml by using these details.
        
        The
        
        ```
        <Declarations>
           <Declaration name="DisplayList" type="LoMyDisplays" />
           <Declaration name="CurrentDisplay" type="BoMyDisplay" />
        </Declarations>
        ```
    2. In the Input parameter, enter Mode as the decision flag in the detail process.
        
        ```
        <Parameters>
            <Input name="DisplayPKey" type="DomPKey" />
            <Input name="Mode" type="String" />
        </Parameters>
        ```
        
        The configuration of Declaration and Parameter nodes looks like this:
        
        ```
        <ProcessContext>
           <Declarations>
                <Declaration name="DisplayList" type="LoMyDisplays" />
                <Declaration name="CurrentDisplay" type="BoMyDisplay" />
           </Declarations>
           <Parameters>
                 <Input name="DisplayPKey" type="DomPKey" />
                 <Input name="Mode" type="String" />
           </Parameters>
        </ProcessContext>
        ```
    3. To change the flow, add the default action called `SelectItemFromCockpit_Decision`.
        
        ```
        <Process name="MyDisplay::DisplayDetailsProcess"  defaultAction="SelectItemFromCockpit_Decision" schemaVersion="0.0.0.5">
        ```
    4. To ensure that the item detail page is launched from the Display cockpit card, define the decision action of DECISION action type.
        
        The system checks the input param Mode. If the mode is not Cockpit, the framework calls the VIEW action. If the mode is Cockpit, the framework calls the new action `SelectItemFromCockpit`.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <tbody><tr class="">
                  <td class="slds-cell-wrap">name</td>
                  <td class="slds-cell-wrap">SelectItemFromCockpit_Decision</td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap">actionType</td>
                  <td class="slds-cell-wrap">DECISION</td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap">parameter</td>
                  <td class="slds-cell-wrap">ProcessContext::Mode</td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap">Case value and action</td>
                  <td class="slds-cell-wrap">Cockpit <p>SelectItemFromCockpit</p>
                  </td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap">CaseElse action</td>
                  <td class="slds-cell-wrap">ShowDisplayDetails</td>
                </tr>
              </tbody></table>
        
        The configuration of decision action looks like this:
        
        ```
        <!-- Check whether the process is called directly from cockpit-->
        <Action name="SelectItemFromCockpit_Decision" actionType="DECISION" parameter="ProcessContext::Mode">
             <Case value="Cockpit" action="SelectItemFromCockpit" />
             <CaseElse action="ShowDisplayDetails" />
        </Action>
        ```
5. To set the current item of the list to the display primary key (pKey) as input parameter, define a new action.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <tbody><tr class="">
              <td class="slds-cell-wrap">name</td>
              <td class="slds-cell-wrap">SelectItemFromCockpit</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">actionType</td>
              <td class="slds-cell-wrap">LOGIC</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">call</td>
              <td class="slds-cell-wrap">ProcessContext::DisplayList.setCurrentByPKey</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">Parameters Input name and value</td>
              <td class="slds-cell-wrap">pkey <p>ProcessContext::DisplayPKey</p>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">Parameters Input name, value, and type</td>
              <td class="slds-cell-wrap">selected, <p>true</p>, and <p>Literal</p>
              </td>
            </tr>
          </tbody></table>
    
    The master detail handler loads the appropriate detail business object based on the pKey.
    
    ```
    <!-- If directly called from cockpit set the current item of the master list to the given pkey (selected in cockpit card)-->
    <Action name="SelectItemFromCockpit" actionType="LOGIC" call="ProcessContext::DisplayList.setCurrentByPKey">
        <Parameters>
           <Input name="pKey" value="ProcessContext: :DisplayPKey" />
           <Input name="selected" type="Literal" value="true" />
        </Parameters>
        <TransitionTo action="ShowDisplayDetails" />
    </Action>
    <!-- View Action -->
    <Action name="ShowDisplayDetails" actionType="VIEW">
    ```
6. Save your changes.
7. To test the changes, build the contracts by running this command. `sf modeler workspace build`
8. Refresh the simulator app.
9. On the Displays cockpit card, click the **Summer Sale Dump Bin** item. The details page of Summer Sale Dump Bin opens on the master detail page.

![Shows the list of displays records on the Display cockpit card.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_open_display_from_cockpit_1.png) ![Shows the master-detail page of the record selected by the user.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_open_display_from_cockpit_2.png)