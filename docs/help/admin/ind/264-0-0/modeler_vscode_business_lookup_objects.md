---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57bd8e698788ddcb2fea5da4dbe26a21a5eab23a29b25a748ca500759284cecc
title: Lookup Objects and How They Work
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_business_lookup_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_lookup_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74fa9e31cd39afddff54b11e60caffc1d0f84e8f5df10fa776977fc7f47ae2fe
description: A lookup object is a lightweight version of a regular business object. Use lookup objects to get access to a limited set of properties from another business object from another module, without loading the business object.
products:
  - Consumer Goods
release: "264"
---
# Lookup Objects and How They Work

A lookup object is a lightweight version of a regular business object. Use lookup objects to get access to a limited set of properties from another business object from another module, without loading the business object.

### Required Editions

Unlike a regular business object, a lookup object doesn't contain any nested objects or list objects.For example, in an order business object (module: Order), some lookup objects are specified. These lookup objects can be used to obtain the simple properties for different customers associated with the order, such as the orderer, the delivery recipient, and the broker.

```
BusinessObject(BoOrder)
 |---Simple Properties
 |---Nested Objects
 |---Lookup Objects
|---luOrderer (luOrderer)
|---luDeliveryRecipient (luCustomer)
|---luBrokerCustomer (luCustomer)
|---luOwner (luUser)
|---luResponsible (luUser)
 |---List Objects
 |---Methods
 |---Validations
```

These lookup objects are defined in another app, the BusinessPartner app. If a user performs a lookup that returns a PKey for an orderer, this PKey indicates the lookup object that returns the properties for the orderer.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

## How Lookup Objects Work

A lookup object is declared in a business object. For example, a lookup object called luOrderer is declared in the BoOrder contract:

```
<ObjectLookups>
   <ObjectLookup name="luOrderer" objectClass="LuCustomer" dataSourceProperty="ordererPKey" lookupProperty="pKey" loadMode="LoadImmediate"/>
   <ObjectLookup name="luDeliveryRecipient" objectClass="LuCustomer" dataSourceProperty="deliveryRecipientPKey" lookupProperty="pKey" loadMode="LoadImmediate"/>
   <ObjectLookup name="luBrokerCustomer" objectClass="LuCustomer" dataSourceProperty="brokerCustomerPKey" lookupProperty="pKey" loadMode="LoadImmediate"/>
</ObjectLookups>
```

luOrderer associates the attribute ordererPKey from the business object's data source with the lookup attribute, pKey. The LU contract in the Customer module, LuOrderer, defines the luOrderer attribute. luOrderer defines a list of simple properties of an orderer, which are queried from the LU data source, LU\_Orderer\_DS. These simple properties are:

```
<SimpleProperties>
  <SimpleProperty id="true" name="pKey" type="DomPKey" dataSourceProperty="pKey" />
  <SimpleProperty name="name" type="DomBpaName" dataSourceProperty="name" />
  <SimpleProperty name="hitClosedListing" type="DomBool" dataSourceProperty="hitClosedListing" />
  <SimpleProperty name="collectClosedListing" type="DomBool" dataSourceProperty="collectClosedListing" />
</SimpleProperties>
```

The identifying property is pKey, which has the previously mentioned value, ordererPKey from the definition of luOrderer in the business object <ObjectLookups> element. This pKey is used to retrieve the correct customer data via LU\_Orderer\_DS.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53410e84">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53410e87">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53410e90">Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d53410e84 ">name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53410e87 ">Specifies the unique name of the lookup object.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d53410e90 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d53410e84 ">objectClass</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53410e87 ">Specifies the class that the lookup object is based.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d53410e90 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d53410e84 ">dataSourceProperty</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53410e87 ">Specifies the name of the referenced property in the data source of the business
              object.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d53410e90 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d53410e84 ">lookupProperty</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53410e87 ">Specifies the referenced object lookup used to load the nested object.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d53410e90 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d53410e84 ">loadMode</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53410e87 ">
              <ul>
                <li>LoadImmediate: The link is fulfilled and the lookup object is instantiated when the
                  object is instantiated.</li>

                <li>LoadOnDemand: The link is fulfilled and the lookup object is instantiated when the
                  object lookup is accessed.</li>

              </ul>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d53410e90 ">Yes</td>

          </tr>
        </tbody>
      </table>