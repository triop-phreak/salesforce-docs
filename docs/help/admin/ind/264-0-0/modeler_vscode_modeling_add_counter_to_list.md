---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f94a8521f9faec72bc44d093310a617add208e6d18a33a794a406b7013a5c6c
title: Add a Counter to the Display List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_modeling_add_counter_to_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_modeling_add_counter_to_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad55627c96be6c57208d297a9f44339bb78a5c6c070b70f414ebfe4f985345a3
description: Add a counter to show the number of display records that are visible on the card and the total number of display records.
products:
  - Consumer Goods
release: "264"
---
# Add a Counter to the Display List

Add a counter to show the number of display records that are visible on the card and the total number of display records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54282e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54282e38 ">To customize CG Cloud offline mobile app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54282e38 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

Define a new function to determines the counter information.

1. To create a business logic, run the command in your workspace: `sf modeler workspace add`
2. Select `businesslogic` as the resource type. Provide the required inputs to add the businesslogic contract as per the instructions in the command.
3. Enter a name for the businesslogic function and add the function to `LoMyDisplays`. For example, `GetInfoForDisplayCard`.
    
    ```
    ? Select the resource you want to add. businesslogic
    ? Specify a name for the businesslogic: GetInfoForDisplayCard
    ? Select the module to which businesslogic 'GetInfoForDisplayCard' should be added. MyDisplay
    ? Select a suitable option for businesslogic 'GetInfoForDisplayCard'. method
    ? Select the reference object to which you want to add the businesslogic method. LoMyDisplays
    ? Do you really want to create the businesslogic 'GetInfoForDisplayCard'? Yes
    ```
    
    The `add` command creates a new function and registers it in the list object:
    
    ```
    <ListObject name="LoMyDisplays" generateLoadMethod="true" schemaVersion="1.1">
      <DataSource name="DsLoMyDisplays"/>
      <Item objectClass="LiMyDisplays"/>
      <Methods>
        <Method name="beforeSaveAsync"/>
        <Method name="afterSaveAsync"/>
        <Method name="afterLoadAsync"/>
        <Method name="beforeLoadAsync"/>
        <Method name="afterDoValidateAsync"/>
        <Method name="beforeDoValidateAsync"/>
      <Method name="myGetInfoForDisplayCard"/></Methods>
    </ListObject>
    ```
    
    ![These businesslogic method files are automatically created by the framework.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_display_businesslogic_files.png)
    
    The `myGetInfoForDisplayCard` function determines the count of the list items to show in the card depending on the form factor and the overall count. The `myGetInfoForDisplayCard` function returns a string that you can use to bind to the card.
    
    ```
      * @function myGetInfoForDisplayCard
      * @this LoMyDisplays
      * @kind listobject
      * gamespace CUSTOM
      * @returns info
      */
    function myGetInfoForDisplayCard(){
            var me = this;
    //////////////////////////////////////////////////////////////
    //        Add your customizing javaScript code below..      //
    //////////////////////////////////////////////////////////////
         // determine the max number of list items to show in card (depending on form factor)
         var limitDueToFormFactor = Utils.isPhone() ? 3 : 5;
    
         // number of loaded list items
         var numberOfListItems = me.getCount();
         // info text to show in card
         var info;
    
         // if you have less then 3/5 items show less number otherwise show 3/5
         // e.g. tablet mode and there are loaded 12 records --> 5 / 12
         // e.g. tablet mode and there are loaded 2 records --> 2 / 2
         var shownItems = numberOfListItems > limitDueToFormFactor ? limitDueToFormFactor : numberOfListItems;
    
         if (numberOfListItems > 0) {
            info = shownItems + " / " + numberOfListItems;
         }
         else {
             info = " "
         }
    ```
    
    ![The method definition to configure the counter.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_display_myGetInfoForDisplayCard_method.png)
4. Integrate the function call into the process flow. Create a process variable to store the counter text.
    
    ```
    <!-- Card: Display -->
    <Declaration name="CardDisplay_DataLoaded" type="DomBool"/>  
    <Declaration name="CardDisplay_SubComponentName" type="String"/>
    <Declaration name="CardDisplay_DisplayList" type="LoMyDisplays"/>
    <Declaration name="CardDisplay_InformationText" type="String" />
    ```
5. Add an action on the `loadData` action that calls the new function. Use the `LOGIC` action type and ensure that the new function is defined on the `LoMyDisplays` list (`CardDisplay_DisplayList`).
    
    ```
    <!-- Card: Display START-->
          <Action name="CardDisplay_loadData" actionType="LOAD" type="LoMyDisplays"
                <Return name="ProcessContext::CardDisplay_DisplayList" />
                <TransitionTo action="CardDisplay_loadInformationText"/>
          </Action>
          <Action name="CardDisplay_loadInformationText" actionType="LOGIC" call="ProcessContext::CardDisplay_DisplayList.myGetInfoForDisplayCard">
                <Parameters>
                     <Input name="loItems" value="ProcessContext::CardDisplay_DisplayList"/>
                     <Input name="type" value="Display" type="Literal" />
                </Parameters>
                <Return name="ProcessContext: :CardDisplay_InformationText" />
                <TransitionTo action="CardDisplay_setSubcomponentName"/>
    ```
6. To point to the new process variable filled by the newly created function, modify the card binding in the UI contract.
    
    ```
     <!-- Title and counter -->
        <Resource target="Title" type="Label" id="DisplayCardTitle" defaultLabel="Displays" />
        <Binding target="Information" type="Text" binding="ProcessContext::CardDisplay_InformationText" bindingMode="ONE_WAY" />
    ```
7. Build the contracts by running the command `sf modeler workspace build` or the alias command `sf mdl ws build` in your workspace.
8. To test the changes, restart the simulator app.