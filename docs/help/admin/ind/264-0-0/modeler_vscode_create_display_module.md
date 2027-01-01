---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a25fa991b03dd4779acd98f7ff17c24324b89f1280577ef358dea2d7977ed16
title: Add Display Module and List Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_create_display_module.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_create_display_module.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6c58e8fbc4ba96b81d762d8a4d727e853da18023db7c97d383ba30e1d8f4893
description: Create the Display module and add the resources related to the Display functionality to the module, such as list object, data source, and processes.
products:
  - Consumer Goods
release: "264"
---
# Add Display Module and List Object

Create the Display module and add the resources related to the Display functionality to the module, such as list object, data source, and processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50892e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50892e38 ">To customize CG Cloud offline mobile app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50892e38 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

1. Create a module named Display by running the `sf modeler workspace add` command in your workspace.
    
    ```
    ? Select the resource you want to add. module
    ? Specify a name for the module: Display
    ? Do you really want to create the module 'Display'? Yes
    Successfully created module 'MyDisplay'.
    ```
2. Add a list object by running the `sf modeler workspace add` command in your workspace.
    
    ```
    ? Select the resource you want to add. listobject
    ? Specify a name for the listobject: Displays
    ? Select the module to which listobject 'Displays' should be added. MyDisplay
    ? Do you really want to create the listobject 'Displays'? Yes
    Successfully created listobject 'LoMyDisplays'.
    ```
    
    The application creates the structure of the list object with default functions, list object and list item files, and with a related data source.
    
    ![Thisis the Displays listobject file structure created automatically.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_display_listobject_files.png)
3. Define the fields of list items. Use LiMyDisplays.listitem.xml to configure the structure and fields of the list items.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_tip.png)
    
    Tip You can refer to the code snippet available at $workspace/contractSnippets/YourModule Section/BO/LO\_ListObject/\_snippets. The contractSnippets directory contains templates or code snippets which illustrate the structure of different Modeler components. `<SimpleProperty name="${#Name#}" type="${#Domain#}" dataSourceProperty="${#DataSourceProperty#}" />`
    
    1. To load the display name, use `DomText`. `<SimpleProperty name="description" type="DomLongDescription" dataSourceProperty="description" />`
    2. To load the display description, use `DomLongDescription`. `<SimpleProperty name="competitorDisplay" type="DomBool" dataSourceProperty="competitorDisplay" />`
    3. To load the competitor checkbox for a display, use `DomBool`.
    
    ```
    <ListItem name="LiMyDisplays">
      <SimpleProperties>
        <SimpleProperty id="true" name="pKey" type="DomPKey" dataSourceProperty="pKey" />
        <SimpleProperty name="name" type="DomText" dataSourceProperty="name" />
        <SimpleProperty name="description" type="DomLongDescription" dataSourceProperty="description" />
        <SimpleProperty name="competitorDisplay" type="DomBool" dataSourceProperty="competitorDisplay" />
      <SimpleProperties>
    </ListItem>
    ```
4. To generate SQL Statement, define the SQL Statement definition in a meta language in the DsLoMyDisplays\_sf.datasource.xml data source file. Specify the tables and their selected attributes to query, and the idAttribute of the table.
    
    ```
    <DataSource name="DsLoMyDisplays" backendSystem="sf" businessObjectClass="LoMyDisplays" external="false" editableEntity="Display__c" schemaVersion="2.0">
      <Attributes>
        <Attribute name="pKey" table="Display__c" column="Id" />
        <Attribute name="name" table="Display__c" column="Name" />
        <Attribute name="description" table="Display__c" column="Description__c" />
        <Attribute name="competitorDisplay" table="Display__c" column="Competitor_Display__c" />
      </Attributes>
      <Entities>
        <Entity name="Display__c" alias="" idAttribute="Id" />
      </Entities>
      <QueryCondition/>
      <OrderCriteria />
      <Parameters/>
    </DataSource>
    ```
5. Save your changes.
6. Build the contracts by running the command `sf modeler workspace build` or the alias command `sf mdl ws build` in your workspace.
7. To test the changes, restart the simulator app.