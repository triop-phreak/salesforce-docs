---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41cf2945cdf30b0a2d31472b0148745899225e52764ce4ea0b79834376ad316a
title: Business Logic Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_business_logic_contract_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_logic_contract_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74e4008bd854e12a5540733c2c3111547d0cf6ea3fff5a6daa10ab5827999bfb
description: Use business logic contracts to design the behavior of the Consumer Goods Cloud offline mobile app and its features. Business logic contract comprises JavaScript methods that you can use to define how to process and transform data, set access rules, set validations, and perform actions based on certain rules and requirements.
products:
  - Consumer Goods
release: "264"
---
# Business Logic Contracts

Use business logic contracts to design the behavior of the Consumer Goods Cloud offline mobile app and its features. Business logic contract comprises JavaScript methods that you can use to define how to process and transform data, set access rules, set validations, and perform actions based on certain rules and requirements.

Unlike other contracts, business logic contracts are editable only as Javascript code. The main block of a business logic contract is the function body. You can define the logic in Javascript code in this body indicated by insertion ranges in the bl.js file. The business logic contract can also optionally receive parameters, and return a value to its caller.

You can use these Javascript tags to define the business logic function.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9140e48">Tag Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9140e51">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9140e54">Value/Pattern</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9140e57">Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Tag Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e48 ">function</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e51 ">Specifies the unique name of the businessLogic function.</td>

            <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e54 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e57 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Tag Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e48 ">this</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e51 ">Specifies the name of the LO, BO, or LU object that this function belongs to.
              The name value is also part of the business logic filename.</td>

            <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e54 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e57 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Tag Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e48 ">kind</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e51 ">Specifies the type of object this function belongs to. For example,
              "businessobject".</td>

            <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e54 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e57 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Tag Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e48 ">async</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e51 ">Specifies whether the method is asynchronous or synchronous The. load, create
              and save methods are always asynchronous. If the method is declared as async then
              the function returns a promise. If async isn’t specified, the method is
              synchronous.</td>

            <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e54 ">async</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e57 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Tag Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e48 ">namespace</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e51 ">Indicates whether the method was created in design mode (core) or customizing
              mode. Possible values are CORE or CUSTOM. If you are a Salesforce client or an
              implementation partner, always use CUSTOM to enable a seamless release
              upgrade.</td>

            <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e54 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e57 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Tag Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e48 ">param</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e51 ">Defines a parameter the function accepts. Insert additional param tags to
              specify more than one parameter. Make sure the value in the param tag matches the
              function signature.</td>

            <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e54 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e57 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Tag Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e48 ">extends</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e51 ">Specifies the base class of the LO, BO, and LU objects that this function
              belongs to.</td>

            <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e54 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e57 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Tag Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e48 ">maxRuntime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e51 ">Specifies the maximum time taken to execute the Business Logic function. It is
              measured in milliseconds and supports only integer values. If the max time is
              exceeded, an error is logged.</td>

            <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e54 ">Integer</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e57 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Tag Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e48 ">returns</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e51 ">
              <p>Specifies the type and variable name in which the return value is stored.
              </p>
              <p style="margin-bottom:0;">The framework evaluates the returns value and generates a return statement from
                it. When you define your methods, do not use a return statement because the
                framework takes care of it. You should define only the variable name which should
                be returned through the returns tag.</p>
            </td>

            <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e54 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d9140e57 ">No</td>

          </tr>
        </tbody>
      </table>

## Create a Business Logic Contract

Use the `sf modeler workspace add` command to add new business logic files or methods. Alternatively, manually copy the business logic template files from `$workspace/contractSnippets` and adapt the files as needed. See Add Modules and Contracts.

## Sample Business Logic Contract

```
 * @function afterCreateAsync
 * @this BoFastOrderValidation
 * @kind TODO_ADD_BUSINESS_OBJECT_TYPE
 * @async
 * @namespace CORE
 * @param {Object} result
 * @param {Object} context
 * @returns promise
 */
function afterCreateAsync(result, context){
    var me = this;
    ///////////////////////////////////////////////////////
    //                                                   //
    //   Add your customizing javaScript code below.     //
    //                                                   //
    ///////////////////////////////////////////////////////
    
var promise=when.resolve(result);
me.setLoFastOrderProducts(context.jsonQuery.fastOrderProductsForGrid);

    ////////////////////////////////////////////////////
    //                                                //
    //   Add your customizing javaScript code above.  //
    //                                                //
    ////////////////////////////////////////////////////

    return promise;
}
```

- **[Edit and Access Rights](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_logic_edit_access_rights_parent.htm&release=264.0.0&type=5)**  
    Control the edit and access rights for UI elements directly in the UI contract for certain UI elements, and indirectly via business objects and their simple properties.
- **[Naming Conventions](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_logic_edit_access_naming_connventions.htm&release=264.0.0&type=5)**  
    Asynchronous methods and constants for business objects follow specific naming conventions.
- **[Getter and Setter Functions](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_logic_edit_access_getters_and_setters.htm&release=264.0.0&type=5)**  
    Define and control access to simple properties, nested objects, and listed objects by using getter and setter functions.
- **[Standard Methods](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_logic_edit_access_standard_methods.htm&release=264.0.0&type=5)**  
    All business objects have both standard methods and customized methods. The standard methods are automatically available to all objects. For example, LoadAsync and DoValidateAsync.LoadAsync load the simple properties of an object from the database, and loads all nested objects of a business object recursively. DoValidateAsync validates the consistency of an object before it’s saved.