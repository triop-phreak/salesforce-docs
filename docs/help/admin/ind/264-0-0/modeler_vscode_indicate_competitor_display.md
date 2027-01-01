---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54b01599df2840c73d7dee1a7b2f5b60b3cc5a32e04bba98fb290719a18de7e7
title: Indicate Competitor Displays
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_indicate_competitor_display.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_indicate_competitor_display.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4d063504b57bec458f6a053035773c38a5b48e5ac164b8d24316555f6e55021
description: Configure the Display card to indicate competitor displays with an icon.
products:
  - Consumer Goods
release: "264"
---
# Indicate Competitor Displays

Configure the Display card to indicate competitor displays with an icon.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21695e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21695e38 ">To customize CG Cloud offline mobile app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21695e38 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

You can use icons that are shipped in the app or upload new icons. In this exercise, we use an existing image.

1. To find out the available icons in the current mode, build the contracts by running the command `sf modeler workspace build` or the alias command `sf mdl ws build` in your workspace.
2. Open the appl/build/app/clockwork folder in a file explorer.
3. Select Shelf\_Dark\_Orange.svg for competitor displays and Shelf\_Lime.svg for non-competitor displays.
4. To set the image ID based on the competitor flag, add a derived attribute statement to DsLoMyDisplays\_sf.datasource.xml. To use SQL function, use derived attributes. To determine the correct icon ID, use a CASE WHEN construct .
    
    1. Add a simple property `iconId` to the list item in LiMyDisplays.listitem.xml.
    2. To show the icon, add a column to the page layout of the cockpit list .
    3. To load the `iconId`, define an image type binding and link it to the new icon column.
    
    ```
    <DataSource name="DsLoMyDisplays" backendSystem="sf" businessObjectClass="LoMyDisplays" external="false" editableEntity="Display_c" schemaVersion="2.0">
          <Attributes>
                <Attribute name="pKey" table="Display__c" column="Id" />
                <Attribute name="name" table="Display__c" column="Name" />
                <Attribute name="description" table="Display__c" column="Description__c" />
                <Attribute name="competitorDisplay" table="Display__c" column="Competitor_Display__c" />
               <DerivedAttribute name="iconId" value="CASE Competitor_Display__c WHEN '0' THEN 'Shelf_Lime' ELSE 'Shelf_Dark_Orange' END" />
          </Attributes>
          <Entities>
               <Entity name="Display__c" alias="" idAttribute="Id" />
          </Entities>
          <QueryCondition />
          <OrderCriteria>
                <OrderCriterion entity="Display__c" attribute="Name" direction="ASC" />
          </OrderCriteria>
           <Parameters />
      </DataSource>
    ```
5. Add a simple property to the `LoMyDisplay` list item linked to the new derived attribute.
    
    ```
    <ListItem name="LiMyDisplays">
             <SimpleProperties>
                    <SimpleProperty id="true" name="pKey" type="DomPKey" dataSourceProperty="pKey" />
                    <SimpleProperty name="name" type="DomText" dataSourceProperty="name" />
                    <SimpleProperty name="description" type="DomLongDescription" dataSourceProperty="description" />
                     <SimplePropertv name="competitorDisplav" tvDe="DomBool" dataSourcePropertv="competitorDisplay" />
                    <SimpleProperty name="iconId" type="DomString" dataSourceProperty="iconId" />
             </SimpleProperties>
     </ListItem>
    ```
6. Modify the Application\_CockpitUI.userinterface.xml UI contract to add a binding of type Image and a new list layout column.
    
    ```
      <CockpitList name="Display" hasBorder="false" dataSource="ProcessContext::CardDisplay_DisplayList.Items []">
            <Items name="Items" itemPattern="CardDisplayItems">
                   <ItemListLayout>
                         <Tablet>
                               <Default>
                                  <Col width="1em" layoutType="Image" bindingId="Icon" />
                                       <Row layoutType="itemIdentifierCockpit" bindingId="Row_Name" />
                                       <Row layoutType="itemSecondaryCockpit" bindingId="Row_Description" />
                                   </Col>
                               </Default>
                         </Tablet>
                         <Phone>
                               <Default>
                                     <Col width="1em" layoutType="Image" bindingId="Icon" />
                                        <Row layoutType="itemIdentifierCockpit" bindingId="Row_Name" />
                                     </Col>
                               </Default>
                         </Phone>
                  </ItemListLayout>
                  <Bindings>
                        <Binding target="Row_Name" type="Text" binding="name" bindingMode="ONE_WAY" />
                        <Binding target="Row Description" tvpe="Text" binding="description" bindingMode="ONE_WAY" />
                        <Binding target="Icon" type="Image" binding="iconId" bindingMode="ONE_WAY" />
                  </Bindings>
            </Items>
      </CockpitList>
    ```
7. Save your changes.
8. Build the contracts by running the command `sf modeler workspace build` or the alias command `sf mdl ws build` in your workspace.
9. To test the changes, restart the simulator app.

You can see the icons with the list items on the Display card.

![Use of icon provides a visual indication of competitior display records.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_display_indicate_competitor_display.png)