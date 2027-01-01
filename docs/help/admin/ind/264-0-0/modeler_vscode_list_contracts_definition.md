---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35a9e8dfe5001a4195d1b6e27e04d907de5a91f580d65e8ebb6cd248cfac345c
title: List Object Contract Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_list_contracts_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_list_contracts_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69c23a9e91706c0bcd51789a770a234e4869850d1a992d2738636c621cdc83f3
description: Know about the elements and attributes that you can use to define a List Object contract.
products:
  - Consumer Goods
release: "264"
---
# List Object Contract Definition

Know about the elements and attributes that you can use to define a List Object contract.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

   
| Attribute | Description | Value or Pattern | Required |
| --- | --- | --- | --- |
| simpleEditorOnly | If this attribute is set to true, the Modeler prevents opening in the tree editor. | Boolean. Default value is false. | No |
| name | Unique name of the described list object. This attribute is used to identify the list object and to reference it in other contracts. | String | Yes |
| generateLoadMethod | Specifies whether the framework should generate a load method for this list object. If set to false, create the beforeLoadAsync or afterLoadAsync method files manually (based on your project requirements) and specify the new methods in the <Methods> element. | Boolean. Default value is true. | No |
| generateCreateMethod | Specifies whether a create method should be generated for this list object. If set to false, it prevents automatic generation of the createAsync method in the <Methods> element. | Boolean. Default value is true. | No |
| paging | Determines whether the list object data should be loaded using paging. If set to true, the paging feature is activated for a list. For more information, see [Paging](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_list_contracts_paging.htm&release=264.0.0&type=5 "Use the paging feature to load data from the database to the memory on a page-by-page basis. You can use paging when there is a large amount of data to load in a list. After the first set of data loads, you can work on the user interface and then scroll to the end of the loaded list when the next set of records loads from the database."). | Boolean | No |
| filter | Defines the advanced search mode, whether the search should be in-memory search or in-database search. See [Advanced Search](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_list_contract_advanced_search.htm&release=264.0.0&type=5 "The AdvancedSearch feature helps you filter your search based on certain criteria. You can define the advanced search capability in the ListObject contract by defining the searchable property on a grouped list."). | String | Yes |
| initialLoadPageSize | Defines the number of records to be fetched during paging from the database by using the datasource for the first load operation. | Integer | No |
| reloadPageSize | Defines the number of records to be fetched during paging from the database for any further load operations. | Integer | No |
| lightWeight | Possible values are false, only, and combined. When the lightWeight property is set to only or combined, then make sure that paging is set to 'false' and advanced search attributes are removed. | String. Default value is false. | No |

ListObject contract:

```
<ListObject name="Lo${NAME}" generateLoadMethod="true" schemaVersion="1.1">
  <DataSource name="${DATASOURCE_REFERENCE}" />
  <Item objectClass="Li${NAME}" />
  <Methods>
    <Method name="beforeSaveAsync" />
    <Method name="afterSaveAsync" />
    <Method name="afterLoadAsync" />
    <Method name="beforeLoadAsync" />
    <Method name="afterDoValidateAsync" />
    <Method name="beforeDoValidateAsync" />
  </Methods>
</ListObject>
```

## <DataSource> Attribute

The DataSource attribute defines the relation of the list object to the data source. It holds the SQL-statement to load the list. By convention, there is a 1:1 relationship between a business object and a datasource for the list object. Each list object contract has just one DataSource node. The only and required attribute of the DataSource element is the unique name of the data source. For example - `<DataSource name="DsLoMyBpaMED" />`

## <Item> Attribute

The Item attribute specifies the class of the list items that this list object contains. The item definition defines the structure and properties of the list items. Each List Object contract has exactly one Item element which specifies its List Item. The only and required attribute of the Item element is the objectClass of the list item. For example - `<Item objectClass="LiMyBpaMED" />`

## <Methods> Attributes

The Method attribute lists all methods available for the list object. Every list object can have both generated and customized methods. Declare all methods of a list object, including pre-, post-, and replace methods in the <Method> sub elements in the <Methods> element. The only and required attribute of the Method sub element is the name of the method. For example:

```
<Methods>
  <Method name="beforeSaveAsync" />
  <Method name="afterSaveAsync" />
  <Method name="afterLoadAsync" />
  <Method name="beforeLoadAsync" />
  <Method name="afterDoValidateAsync" />
  <Method name="beforeDoValidateAsync" />
  <Method name="loadAsync" />
  <Method name="saveAsync" />
</Methods>
```

## <AdvancedSearchObjects> Attributes

AdvancedSearchObjects attribute contains specifications and profiles to support advanced search options in the app. For more information, see [Advanced Search](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_list_contract_advanced_search.htm&release=264.0.0&type=5 "The AdvancedSearch feature helps you filter your search based on certain criteria. You can define the advanced search capability in the ListObject contract by defining the searchable property on a grouped list."). The AdvancedSearchObjects element has no attributes but a list of AdvancedSearchObject sub elements. The only and required attribute of the AdvancedSearchObject sub element is its unique name.

Use the attributes in AdvancedSearchAttribute node to describe the Advanced Search layout. This table lists the attributes of the AdvancedSearchObject element.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34728e302">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34728e305">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34728e308">Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e302 ">label</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e305 ">Specifies the unique identification of this element.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e308 ">String</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e302 ">property</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e305 ">Specifies the name of a simple property. For in-memory advanced search, specify the
              list attribute on which search is executed. For in-database advanced search, specify the
              name of the conditional parameter.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e308 ">String</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e302 ">type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e305 ">Specifies the data type of the search property.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e308 ">
              <ul>
                <li>Boolean</li>

                <li>Date</li>

                <li>Lookup</li>

                <li>Number</li>

                <li>Selection</li>

                <li>Text</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e302 ">defaultValue</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e305 ">Specifies the default value pre-displayed.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e308 ">String</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e302 ">defaultOperator</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e305 ">Specifies the default operator depending on the value in type.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e308 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e302 ">toggleId</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e305 ">Specifies the toggle code used to determine possible selection values.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e308 ">String</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e302 ">dataSource</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e305 ">Specifies the data source used to determine possible selection values.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e308 ">A valid datasource</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e302 ">call</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e305 ">Specifies the business logic method executed to determine possible selection
              values.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e308 ">ProcessContext::&lt;Object&gt;.&lt;Method&gt;ApplicationContext::&lt;Object&gt;.&lt;Method&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e302 ">lookupProcess</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e305 ">Specifies the name of the lookup process used to determine available values. For
              example -DeliveryRecipient::LookupProcess</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e308 ">Process name</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e302 ">lookupProcessReturnValue</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e305 ">Specifies the return value of the specified lookup process. For example -
              bpaMainPKey</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e308 ">String</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e302 ">lookupObject</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e305 ">Specifies the name of the lookup object used by the advanced search attribute. For
              example - LuCustomer</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e308 ">String</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e302 ">lookupObjectDisplayValue</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e305 ">Specifies the value to display for the lookup object in the advanced search attribute.
              For example - name</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e308 ">String</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e302 ">visible</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e305 ">Indicates whether this search attribute is visible.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e308 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e302 ">editable</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e305 ">Indicates whether this search attribute is editable.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e308 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e302 ">alwaysToday</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e305 ">Indicates whether this date type attribute is fixed to the current date.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e308 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e302 ">dateOffset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e305 ">The number of days to add to any given date set for this date type attribute.Negative
              numbers are subtracted from the date.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e308 ">Integer</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e302 ">numberFormat</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e305 ">Specifies the number format for a number type parameter.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e308 ">String</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e302 ">stepSize</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e305 ">Specifies the step size for the number type parameter.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e308 ">Integer</td>

          </tr>
        </tbody>
      </table>

## Required and Optional Attributes by Parameter Type

This table lists the required and optional attributes depending on the advanced search parameter type.

      
| Attribute | Boolean | Date | Lookup | Number | Selection | Text |
| --- | --- | --- | --- | --- | --- | --- |
| label | required | required | required | required | required | required |
| property | required | required | required | required | required | required |
| type | required | required | required | required | required | required |
| defaultValue | optional | optional | optional | optional | optional | optional |
| defaultOperator | optional | optional | optional | optional | optional | optional |
| toggleId | prohibited | prohibited | prohibited | prohibited | Group A: One required | prohibited |
| dataSource | prohibited | prohibited | prohibited | prohibited | Group A: One required | prohibited |
| call | prohibited | prohibited | prohibited | prohibited | Group A: One required | prohibited |
| lookupProcess | prohibited | prohibited | required | prohibited | prohibited | prohibited |
| lookupProcessReturnValue | prohibited | prohibited | required | prohibited | prohibited | prohibited |
| lookupObject | prohibited | prohibited | required | prohibited | prohibited | prohibited |
| lookupObjectDisplayValue | prohibited | prohibited | required | prohibited | prohibited | prohibited |
| Parameters/Input | prohibited | prohibited | optional | prohibited | prohibited | prohibited |
| visible | optional | optional | optional | optional | optional | optional |
| editable | optional | optional | optional | optional | optional | optional |
| alwaysToday | prohibited | optional | prohibited | prohibited | prohibited | prohibited |
| dateOffset | prohibited | optional | prohibited | prohibited | prohibited | prohibited |
| numberFormat | prohibited | prohibited | prohibited | optional | prohibited | prohibited |
| stepSize | prohibited | prohibited | prohibited | optional | prohibited | prohibited |

Here’s the explanation of the earlier table by using an example.

```
< AdvancedSearchAttribute label = "LoPrmContracts_PhaseId" property="phase" type="Selection" toggleId="PrmContractPhase" />
< AdvancedSearchAttribute label = "LoPrmContracts_DateFromId" property="dateFrom" type="Date"/>
< AdvancedSearchAttribute label = "LoPrmContracts_DateThruId" property="dateThru" type="Date"/>
< AdvancedSearchAttribute label = "RefSightDistance" property="distance" latitudeProperty="latitude" longitudeProperty="longitude" stepSize="2" editable="true" type="Distance" />
< AdvancedSearchAttribute label = "LoPrmContracts_Owner" property="ownerPKey" lookupProcess="USER::LookupProcess" lookupProcessReturnValue="userPKey" lookupObject="LuUser" lookupObjectDisplayValue="name" type="Lookup" />
<AdvancedSearchObjects>
    <AdvancedSearchObject name="AsoContracts">
      <AdvancedSearchAttributes profileId="default">
        <AdvancedSearchAttribute label="LoPrmContracts_PhaseId" property="phase" type="Selection" toggleId="PrmContractPhase" />
        <AdvancedSearchAttribute label="LoPrmContracts_DateFromId" property="dateFrom" type="Date" />
        <AdvancedSearchAttribute label="LoPrmContracts_DateThruId" property="dateThru" type="Date" />
  < AdvancedSearchAttribute label = "RefSightDistance" property="distance" latitudeProperty="latitude" longitudeProperty="longitude" stepSize="2" editable="true" type="Distance" />
        <AdvancedSearchAttribute label="LoPrmContracts_Owner" property="ownerPKey" lookupProcess="User::LookupProcess" lookupProcessReturnValue="userPKey" lookupObject="LuUser" lookupObjectDisplayValue="name" type="Lookup" />
      </AdvancedSearchAttributes>
    </AdvancedSearchObject>
  </AdvancedSearchObjects>
```

In this example, if the parameter type is Selection, the required attributes are label, property, and type. It should also include any one of these attributes: toggleId, dataSource, or call, as specified in the table. If the parameter type is Date, the required attributes are label, property, and type. If the parameter type is Distance, the required attributes are label, property, type, longitudeProperty, and latitudeProperty. If the parameter type is Lookup, the required attributes are label, property, type, lookupProcess, lookupProcessReturnValue,lookupObject, and lookupObjectDisplayValue.

## <Parameter> Attribute

<Parameter> describes the parameters passed to a certain Process. Parameter is only applicable if the parent <AdvancedSearchAttribute> is of type Lookup. The <Parameter> element contains the <Input> element. <Parameter> itself does not have anyattributes. The table lists the attributes of the <Input> element.

  
| Attribute | Description | Required |
| --- | --- | --- |
| name | Specifies the unique name of the input parameter. | Yes |
| type | Specifies the type of the input parameter. | No |
| value | Reference to a ProcessContext, ApplicationContext, Event variable, or literal value. | Yes |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
<AdvancedSearchAttribute label = "LoPayCttPayment_PaymentType" property="paymentType" lookupProcess="PaymentTemplate::MetaLookupProcess" lookupProcessReturnValue="metaPKey" lookupObject="LuPaymentType" lookupObjectDisplayValue="text" type="Lookup">
<Parameters >
   <Input name = "metaType" type="Literal" value="ContractPayment" />
</Parameters >
</AdvancedSearchAttribute >
```

## AdvancedSearchAttribute Default Value Macros

These macros can be used as default values where applicable:

 
| Makro | Description |
| --- | --- |
| #SalesOrg# | Sales organization of the currently logged in user. |
| #Language# | Language of the currently logged in user. |
| #Client# | Client id of the currently logged in user. |
| #UserPKey# | PKey of the currently logged in user. |
| #Today# | Current date without time. |
| #MaxDate# | System wide maximum date. |
| #MinDate# | System wide minimum date. |
| #Now# | Current date and time. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
<AdvancedSearchAttribute label="ToDo_Responsible" property="responsiblePKey" defaultValue="#UserPKey#" lookupProcess="User::TeamLookupProcess" lookupProcessReturnValue="userPKey" lookupObject="LuUser" lookupObjectDisplayValue="name" type="Lookup" />
```

## <AdvancedSearchAttribute> Comparators

These comparators are valid for the defaultOperator attribute of the <AdvancedSearchAttribute>element.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34728e1325">Search Field Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34728e1328">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34728e1331">Meaning</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Search Field Type" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d34728e1325 ">Text</td>

            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1328 ">CT</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1331 ">Contains</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1328 ">CN</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1331 ">Contains Not</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1328 ">EQ</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1331 ">Equals</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1328 ">NE</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1331 ">Not equals</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1328 ">LT</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1331 ">Smaller</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1328 ">GT</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1331 ">Greater</td>

          </tr>
          <tr class="">
            <td data-label="Search Field Type" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d34728e1325 ">Number</td>

            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1328 ">EQ</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1331 ">Is</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1328 ">NE</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1331 ">Is not</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1328 ">LT</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1331 ">Before</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1328 ">GT</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1331 ">After</td>

          </tr>
          <tr class="">
            <td data-label="Search Field Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d34728e1325 ">Selection</td>

            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1328 ">EQ</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1331 ">Is</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1328 ">NE</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1331 ">Is not</td>

          </tr>
          <tr class="">
            <td data-label="Search Field Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d34728e1325 ">Lookup</td>

            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1328 ">EQ</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1331 ">Is</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1328 ">NE</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1331 ">Is not</td>

          </tr>
          <tr class="">
            <td data-label="Search Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34728e1325 ">Distance</td>

            <td data-label="Operator" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d34728e1328 d34728e1331 ">WI (Within) is the only supported operator. No
              defaultOperator is supported and the WI operator is implicitly used.</td>

          </tr>
        </tbody>
      </table>