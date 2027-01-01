---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d54990d7bf1a0ad9776bbc2f20a66bf54b6aa52da3d471a5913d028a7b71da6
title: Add Expand and Collapse Settings on the Display Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_add_expand_collapse_setting_on_display_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_add_expand_collapse_setting_on_display_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5fbe85098f1b9cd131bfc4b566709061d084f0891b115bcd24da66eda8eaeee
description: Add user interactions to the Display cockpit card. Make the Display card collapsible and store the collapsed state.
products:
  - Consumer Goods
release: "264"
---
# Add Expand and Collapse Settings on the Display Card

Add user interactions to the Display cockpit card. Make the Display card collapsible and store the collapsed state.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17474e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17474e38 ">To customize CG Cloud offline mobile app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17474e38 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

After collapsing the Display card, when you switch to a different screen in the app such as the **All Activities** card and then return to the cockpit, the Display card continues to be in the collapsed state. To define this behavior, use the `isCollapsible` binding. The `isCollapsible` binding controls the expand-collapse settings of a card. The `isCollapsible` function gets a card name and returns a boolean value to indicate if the card can be collapsed.

To configure the expand or collapse setting, call the `isCollapsible` function in the `ProcessContext::CardController.isCardCollapsible` process contract.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note `CardController` is a business object of type `BoSalesCockpitHelper. BoSalesCockpitHelper` is a helper class containing properties and functions that you can use to orchestrate the card behavior. BoSalesCockpitHelper.businessobject.xml is located at $workspace/src/Utilities/BO/BoSalesCockpitHelper.

1. Configure the `isCollapsible` function so that it can handle the new Display card:
    
    ```
    case "CardDisplay": 
        collapsible = true;
        break;
    ```
2. Define the `IsCollapsible` binding in the UI contract and call the `isCardCollapsible` function of the card controller:
    
    ```
    <!-- Display Card START-->
     <CardContainer name="DisplayCard">
          <Bindings>
                <! -- Title and counter -->
                <Resource target="Title" type="Label" id="DisplayCardTitle" defaultLabel="Displays" />
               <Resource target="Information" type="Label" id="DisplayCardInfo" defaultLabel="Info / Counter" />
               <! -- Data loaded flag (by setting this card gets rendered) ->
               <Binding target="IsReadyToLoad" type="Text" binding="ProcessContext::CardDisplay_DataLoaded" bindingMode="ONE_WAY" />
                <! -- Subcomponent (e.g. used for no data message) —->
               <Binding target="DisplayedSubcomponentName" type="Text" binding="ProcessContext::CardDisplay_SubComponentName" bindingMode="ONE_WAY" />
                <!-- Defines id card is collapsible -->
                <Binding type="Text" target="IsCollapsible" call="ProcessContext::CardController.isCardCollapsible" bindingMode="ONE_WAY">
                    <Parameters>
                          <Input name="cardName" type="Literal" value="CardDisplay" />
                    </Parameters>
               </Binding>
          </Bindings>
          <VisibilityRoles allRoles="true" />
    ```
3. Save your changes.
4. Build the contracts by running the command `sf modeler workspace build` or the alias command `sf mdl ws build` in your workspace.
5. To test the changes, restart the simulator app.
    
    The display card is now collapsible.
6. To store the collapsed state, add a variable in the card controller object `BoSalesCockpitHepler`. Add the `CollapseState_CardDisplay` property in `BoSalesCockpitHelper`.
    
    ```
    <BusinessObject name="BoSalesCockpitHelper" schemaVersion="1.1">
         <DataSource name="DsBoSalesCockpitHelper" />
         <SimpleProperties>
           <SimpleProperty name="pKey" type="DomPKey" />
           <SimpleProperty name="collapseState_CardUserWelcome" type="DomBool" />
           <SimpleProperty name="collapseState_CardDisplay" type="DomBool" />
           <SimpleProperty name="collapseState_CardActivities" type="DomBool" />
           <SimpleProperty name="collapseState_CardSync" type="DomBool" />
           <SimpleProperty name="number0fListItems" type="DomInteger" />
    ```
7. Add the `CollapseState` binding to the card container definition.
    
    ```
    <!-- Defines id card is collapsible -->
      <Binding type="Text" target="IsCollapsible" call="ProcessContext::CardController.isCardCollapsible" bindingMode="ONE_WAY">
           <Parameters>
              <Input name="cardName" type="Literal" value="CardDisplay" />
           </Parameters>
      </Binding>
      <Binding target="CollapseState" type="Text" binding="ProcessContext::CardController.collapseState_CardDisplay" bindingMode="TWO_WAY" />
    </Bindings>
    <VisibilityRoles allRoles="true" />
    ```
8. Save your changes.
9. Build the contracts by running the command `sf modeler workspace build` or the alias command `sf mdl ws build` in your workspace.
10. To test the changes, restart the simulator app.

![The simulated app shows the collapsed Display card.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_display_expand_collapse_simulation.png)