---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5639880d161f8bd9fb8d0df6aeaa9bc1ecb72f459e708f3a171e8e5b3b46a8be
title: Define the Display Card Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_define_display_card_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_define_display_card_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d68f731430e293d53a721ffc346187ade023c2b207c30e9592f395e47737370
description: Define the process flows such as, how to load and store data, call functions and processes, and input validation within the app
products:
  - Consumer Goods
release: "264"
---
# Define the Display Card Process

Define the process flows such as, how to load and store data, call functions and processes, and input validation within the app

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13019e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13019e38 ">To customize CG Cloud offline mobile app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13019e38 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

1. Identify the process contract that corresponds to a UI page. Run this command in the Chrome debugger console window: `Framework.getProcessContext().__spec.name`
    
    For the “Your Day” page, the search returns this value: `Application::CockpitProcess`
2. Open Application::CockpitProcess.processflow.xml in VS Code based Modeler.
3. Add these process variables to the process context declarations.
    
    - `ProcessContext::CardDisplay_DataLoaded` - to indicate if data is loaded
    - `ProcessContext::CardDisplay_SubComponentName` - to store the subcomponent name.
    
    The two bindings are defined in the UI contract. The prefix `ProcessContext::` is a naming convention. The prefix defines that the binding variables are defined in the process context section of the process contract.
    
    ```
    <!-- Card: Display -->
    <Declaration name="CardDisplay_DataLoaded" type="DomBool" />
    <Declaration name="CardDisplay_SubComponentName" type="String" />
    ```
4. In the `VIEW` action, register `LoadContainerData`.
    
    The `CardDisplay_loadData` event is defined in the `LoadContainerData` node in the UI contract. The process contract uses the `CardDisplay_loadData` event, to start a control flow when an event is triggered and calls the `CardDisplay_loadData` action.
    
    ```
    <!-- Card: Display-->
    <Event name="CardDisplay_loadData" action="CardDisplay_loadData" />
    ```
5. Define actions to fill the process context variables for `CardDisplay_DataLoaded` and `CardDisplay_SubComponentName` after an event is triggered.
    
    1. Define an action that the event directly triggers and set the data loaded flag. You can use a static message and set it directly to loaded.
    2. To call, use `actionType=LOGIC` and the `Utils.identity` function provided by the framework.
        
        The `identity` function takes the boolean input value and writes it to the `CardDisplay_DataLoaded` process variable.
    3. Set the `TransitionTo` node to call the next action `CardDisplay_setSubcomponentName`.
    4. Set `CardDisplay_setSubcomponentName` to static until you define a list.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)
        
        Note Create a list and then configure the message component to appear only if no records are available to show.
        
        The app shows the no data message component.
    
    ```
    <!-- Card: Display START-->
                 <Action name="CardDisplay_loadData" actionType="LOGIC" call="Utils.identity">
                           <Parameters>
                                 <Input name="value" value="1" type="Literal" />
                           </Parameters>
                           <Return name="ProcessContext::CardDisplay_DataLoaded" />
                           <TransitionTo action="CardDisplay_setSubcomponentName"/>
                  </Action>
    ```
    
    ```
    <Action name="CardDisplay_setSubcomponentName" actionType="LOGIC" call="Utils.identity">
                         <Parameters>
                               <Input name="value" value="CardNoDataMessageUiPlugin" type="Literal" />
                         </Parameters>
                         <Return name="ProcessContext::CardDisplay_SubComponentName" />
                 </Action>
    <!-- Card: Display END-->
    ```
6. Configure the `Utils.identity` function to write the string `CardNoDataMessageUiPlugin` into the process variable.
    
    The framework provides the `Utils.identity` function. The function takes the input parameter and returns it again to write it into the context variable.
7. Save your changes.
8. Build the contracts by running the command `sf modeler workspace build` or the alias command `sf mdl ws build` in your workspace.
9. To test the changes, restart the simulator app.
    
    Switch on the device toolbar to register the clicks on the UI in the simulation mode. In Mac, launch Developer Tools and then press command+shift+M.