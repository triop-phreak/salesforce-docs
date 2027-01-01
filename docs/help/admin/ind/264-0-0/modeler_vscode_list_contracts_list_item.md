---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cef4c0b86ebd1f823285e5efd7b033182950412e29ff7f516857daa3a50f568
title: List Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_list_contracts_list_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_list_contracts_list_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a7b1c8f1c16a0ba555277c1c0b31f91176d9df8863dbf166f9e02113e969f80
description: List items are visible entities in a list in the app's user interface. You can edit and save the values of a list item by using the methods provided by its respective list object.
products:
  - Consumer Goods
release: "264"
---
# List Item

List items are visible entities in a list in the app's user interface. You can edit and save the values of a list item by using the methods provided by its respective list object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

Every list item must have one simple property with pKey attribute. This simple property must use `pKey`as name value and `DomPKey` as the domain value, `pkey` as the database field id, and id set to true. This simple property definition is the unique identifier of the list item. There must only exist one attribute with the id attribute set to true.

```
<SimpleProperty id="true" name="pKey" type="DomPKey" dataSourceProperty="pKey" />
```

A list item consists of one or more simple properties that you can define by using this XML code.

```
<ListItem name="LiMyBpaMED">
  <SimpleProperties>
    <SimpleProperty id="true" name="pKey" type="DomPKey" dataSourceProperty="pKey" />
    <SimpleProperty name="name" type="DomBpaName" dataSourceProperty="name" />
    <SimpleProperty name="customerId" type="DomId" dataSourceProperty="customerId" />
    <SimpleProperty name="mainAddress" type="DomText" dataSourceProperty="mainAddress" />
    <SimpleProperty name="street" type="DomText" dataSourceProperty="street" />
    <SimpleProperty name="zipCode" type="DomText" dataSourceProperty="zipCode" />
    <SimpleProperty name="city" type="DomText" dataSourceProperty="city" />
    <SimpleProperty name="countryState" type="DomText" dataSourceProperty="countryState" />
    <SimpleProperty name="prio" type="DomText" dataSourceProperty="prio" />
    <SimpleProperty name="classOfTrade" type="DomText" dataSourceProperty="classOfTrade" />
    <SimpleProperty name="tradeOrg" type="DomText" dataSourceProperty="tradeOrg" />
    <SimpleProperty name="tradeOrgPKey" type="DomText" dataSourceProperty="tradeOrgPKey" />
    <SimpleProperty name="grouping1" type="DomText" dataSourceProperty="grouping1" />
    <SimpleProperty name="substitutedUsrPKey" type="DomPKey" dataSourceProperty="substitutedUsrPKey" />
    <SimpleProperty name="subValidFrom" type="DomDate" dataSourceProperty="subValidFrom" />
    <SimpleProperty name="subValidThru" type="DomValidThru" dataSourceProperty="subValidThru" />
    <SimpleProperty name="substituted" type="DomBool" dataSourceProperty="isSubstituted" />
    <SimpleProperty name="managed" type="DomBool" dataSourceProperty="managed" />
  </SimpleProperties>
  <NestedListObjects>
    <ListObject name="nestedLO" objectClass="LoNestedList" />
  </NestedListObjects>
</ListItem>
```