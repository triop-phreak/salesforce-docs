---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b86d7d989c2bf85f5a57855cfa62e7be88ee03d9528862d08e3eafe542142af8
title: Business Object Contract Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_business_contracts_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_contracts_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19d3430abf150f1d37a8814cf3e4cac6e20d9162cbaeefba5ad4a032ada1995b
description: Use the elements and attributes of the Business Object contract to model and define a custom object.
products:
  - Consumer Goods
release: "264"
---
# Business Object Contract Definition

Use the elements and attributes of the Business Object contract to model and define a custom object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Attributes for Business Objects">
      <caption>Attributes for Business Objects</caption>
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75654e67">Attribute</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75654e70">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75654e73">Value/Pattern</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75654e76">Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d75654e67 ">name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75654e70 ">Specifies the unique name of the business object.</td>

          <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d75654e73 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d75654e76 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d75654e67 ">platformObject</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75654e70 ">
            <p>Specifies the object name for which quick actions are to be shown when these
              conditions are met:</p>
            <ul>
              <li>A simple property with ID as true is defined.</li>

              <li>You can define only 5 unique platform objects in a deployment package.</li>

              <li>Optional. Define <code>recordTypeId</code> of <code>DomId</code>
                type.</li>

            </ul>
          </td>

          <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d75654e73 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d75654e76 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d75654e67 ">generateLoadMethod</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75654e70 ">
            <p>Specifies whether a loadAsync method should be generated for this BO:</p>
            <ul>
              <li>True: Allows generation of the loadAsync method in the &lt;Methods&gt;
                element.</li>

              <li>False: Prevents generation of the loadAsync method in the &lt;Methods&gt;
                element.</li>

            </ul>
          </td>

          <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d75654e73 ">Boolean. Default is false.</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d75654e76 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d75654e67 ">generateCreateMethod</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75654e70 ">
            <p>Specifies whether a createAsync method should be generated for this BOs:</p>
            <ul>
              <li>True: Allows generation of the createAsync method in the &lt;Methods&gt;
                element.</li>

              <li>False: Prevents generation of the createAsync method in the &lt;Methods&gt;
                element.</li>

            </ul>
          </td>

          <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d75654e73 ">Boolean. Default is false.</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d75654e76 ">No</td>

        </tr>
      </tbody>
    </table>

The sub nodes of a business contract are:

- DataSource: Required. DataSource references the data source that is specified for the BO. Each business object contract has one DataSource node. The name of the datasource is the only attribute of the DataSource node, and is required. The specified datasource name must exist in the model.For example: for the Promotion object with BusinessOject name=”BoPromotion”, <DataSource name="DsBoPromotion" />SimpleProperties - Binds the UI elements.
- SimpleProperties: Simple properties contain a list of simple properties (1..N) of the BO. See Simple Properties.
- ObjectLookups: Also known as a lookup object (LU), an object lookup delivers a list of read-only attributes that replace the PKey in the UI. See About Lookup Objects and How They Work.
- NestedObjects: Contains the nested business objects. Nested objects have a 1:1 relation with other business objects. For example, the BoCall business object has a relation to the BoJobManager business object.
    
    ```
    <NestedObjects>   <NestedObject name="boJobManager" objectClass="BoJobManager" dataSourceProperty="pKey" nestingProperty="clbMainPKey" loadMode="LoadImmediate" /></NestedObjects>
    ```
    
    You can use the nesting alias (name) to get access to the properties and methods of a nested object. For example, in a process:
    
    ```
    <Action name="loadAndSetPrerequisites" actionType="LOGIC" call="ProcessContext::MainBO.boJobManager.loadAndSetPrerequisites">
    ```
- ListObjects: Binds a list to a business object. Contains a list of nested List Objects(0..n) of the business object.
- Methods: Use to declare all business object methods, including pre, post, and replace methods. Contains the methods (0…n) of the Business Object. Business objects can have both generated and customized methods. For example,
    
    ```
    <Methods>  <Method name="beforeSaveAsync" />  <Method name="afterSaveAsync" />  <Method name="beforeLoadAsync" />  <Method name="afterLoadAsync" /></Methods>
    ```
    
    For information about adding business logic contracts and the types of methods that are added to a business object, see Add Methods or Business Logic Contracts Automatically.
- Validations: Specifies the methods (business logic) that are used to validate the Business Object. For example,
    
    ```
    <Validations>  <Validation name="ValidateAsync" /></Validations>
    ```

Sample Business Object contract:

```
<BusinessObject name="BoMyNewBusinessObject" xmlns=".xsd" generateLoadMethod="false" generateCreateMethod="false" OERReference="" schemaVersion="1.1">
  <DataSource name="DsBoMyNewBusinessObject" />
  <SimpleProperties>
    <SimpleProperty>
	<Events>
	   <Event> </Event>
	</Events>
    </SimpleProperty>
  </SimpleProperties>
  <ObjectLookups>
	<ObjectLookup> </ObjectLookup>
  </ObjectLookups>
  <NestedObjects>
	<NestedObject> </NestedObject>
  </NestedObjects>
  <ListObjects>
	<ListObject>
	  <Events>
		<Event> </Event>
	  </Events>
</ListObject>
  </ListObjects>
  <Methods>
	<Method></Method>
  </Methods>
  <Validations>
	<Validation></Validation>
  </Validations>
</BusinessObject>
```