---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d1175cb7fbac06bfc52ad9f55de88d3b9f0e75a54d4da6b51094daf07251e37
title: Configure the Number of Visible Records in a List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_modeling_add_counter_number_of_shown_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_modeling_add_counter_number_of_shown_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c713e3129b04f90ca68218ed0cd4f9bf28de86832affb4c4ebbe14d0022a91e3
description: Limit the number of visible list items to show and sort the items in alphabetical order on the card.
products:
  - Consumer Goods
release: "264"
---
# Configure the Number of Visible Records in a List

Limit the number of visible list items to show and sort the items in alphabetical order on the card.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32779e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32779e38 ">To customize CG Cloud offline mobile app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32779e38 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

To optimize app performance and usability, limit the number of visible list items in the card to 5 in tablet mode and 3 in phone mode in a card. The framework supports a maximum of 20 list items to show on a card in the CG Cloud offline mobile app.

1. To sort the display list in alphabetical order and show the first five display records, add an order criteria to the `DsLoMyDisplays` data source contract.
    
    ```
    <DataSource name="DsLoMyDisplays" backendSystem="sf" businessObjectClass="LoMyDisplays" external="false" editableEntity="Display__c" schemaVersion="2.0">
          <Attributes>
                <Attribute name="id" table="Display__c" column="Id" />
                <Attribute name="name" table="Display__c" column="Name" />
                <Attribute name="description" table="Display__c" column="Description_c" />
                <Attribute name="competitorDisplay" table="Display__c" column="Competitor_Display_c" />
          </Attributes>
           <Entities>
               <Entity name="Display__c" alias="" idAttribute="Id" />
           </Entities>
           <QueryCondition/>
           <OrderCriteria>
                <OrderCriterion entity="Display__c" attribute="Name" direction="ASC" />
           </OrderCriteria>
           <Parameters/>
      </DataSource>
    ```
2. Create the `ReduceNumberOfListItems` business logic function in `LoMyDisplays` by using the `sf modeler workspace add` CLI command.
    
    ```
    ? Select the resource you want to add. businesslogic
    ? Specify a name for the businesslogic: ReduceNumberOfListItems
    ? Select the module to which businesslogic 'ReduceNumberOfListItems' should be added. MyDisplay
    ? Select a suitable option for businesslogic 'ReduceNumberOfListItems'. method
    ? Select the reference object to which you want to add the businesslogic method. LoMyDisplays
    ? Do you really want to create the businesslogic 'ReduceNumberOfListItems'? Yes
    Successfully created businesslogic 'LoMyDisplays.MyReduceNumberOfListItems'
    ```
3. Use these functions to determine and show the number of display records.
    
    - `Utils.isPhone()` - Returns true in phone mode
    - `<List>.getAllItems()` - Returns an array with all list items
    - `<List>.removeAllItems()` - Removes all items from the list object
    - `<List>.addItems(itemArray)` - Adds the given item array to the list object
    
    ```
    * @function myReduceNumber0fListItems
      * @this LoMyDisplays
      * @kind listobject
      * @namespace CUSTOM
      */
     function myReduceNumber0fListItems(){
           var me = this;
    
    //////////////////////////////////////////////////////////////
    //        Add your customizing javaScript code below..      //
    //////////////////////////////////////////////////////////////
    // determine the max number of list items to show in card (depending on form factor)
           var limitDueToFormFactor = Utils.isPhone() ? 3 : 5;
    
           // get all items as array
           var displayItems = me.getAllItems();
    
           // reduce items
           displayItems.splice(limitDueToFormFactor);
    
           //clear list
           me. removeAllItems ();
    
           // add reduced items
           me.addItems (displayItems) ;
    ```
    
    ![Shows the logic defined for ReduceNumberOfListItems function.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_display_shown_records_ReduceNumberOfListItems_method.png)
4. To call the `ReduceNumberOfListItems` function, modify the action flow in Application\_CockpitProcess.processflow.xml.
    
    ```
       <!-- Card: Display START-->
          <Action name="CardDisplay_loadData" actionType="LOAD" type="LoMyDisplays" >
               <Return name="ProcessContext::CardDisplay_DisplayList" />
               <TransitionTo action="CardDisplay_loadInformationText"/>
          </Action>
          <Action name="CardDisplay_loadInformationText" actionType="LOGIC" call="ProcessContext::CardDisplay_DisplayList.myGetInfoForDisplayCard">
               <Parameters>
                     <Input name="loItems" value="ProcessContext::CardDisplay_DisplayList"/>
                     <Input name="type" value="Display" type="Literal" />
               </Parameters>
                <Return name="ProcessContext::CardDisplay_InformationText" />
               <TransitionTo action="CardDisplay_reduceListItems"/>
          </Action>
          <Action name="CardDisplay_reduceListItems" actionType="LOGIC" call="ProcessContext::CardDisplay_DisplayList.myReduceNumberOfListItems">
               <TransitionTo action="CardDisplay_setSubcomponentName" />
          </Action>
    ```
5. Build the contracts by running the command `sf modeler workspace build` or the alias command `sf mdl ws build` in your workspace.
6. To test the changes, restart the simulator app.

![The simulation app shows the display records sorted alphabetically.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_display_shown_records_simulation.png)