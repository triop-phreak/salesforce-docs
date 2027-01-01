---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8562f9b97ce587d1d6055600cf6fcac70fedf0315b4e42c68811c1aad0cbf87
title: Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_attributes_datasource_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_attributes_datasource_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80066cf2f0668090fd387b6365eb79beb7edcd248e265c66305c5bd678471bdc
description: Use attributes and its sub elements to specify the columns you want to fetch from the database and build the SQL statement.
products:
  - Consumer Goods
release: "264"
---
# Attributes

Use attributes and its sub elements to specify the columns you want to fetch from the database and build the SQL statement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

Every datasource contract must have at least one attribute. To map object properties to the columns of the editable entities, you can also add attributes to the root node of the external datasource contract. The data source attributes are mapped to the simple properties in the business object.

The `Attributes` element is a container element that contains all attributes of a data source. By itself, it doesn’t have any attributes. However, it can contain these elements:

- `Attribute`: To specify a column from a database table. Each attribute has a unique identifier name, the database table name of the attribute, and the corresponding column of the table. Name, table, and column are required attributes. For example:
    
    ```
    <Attribute name="pKey" table="Visit" column="Id" />
    <Attribute name="description" table="Account_Template__c" column="Description_#Language#__c"/>
    ```
- `DerivedAttribute`: Optional. To specify unbound attributes with literal or calculated values. Specify a unique name of the unbound attribute and its literal value or a valid SQL calculation expression. Name and value are required attributes. For example,
    
    ```
    <DerivedAttribute name="mobilityRelevant" value="'1'" />
    <DerivedAttribute name="docTATypeForNew" value="' '" />
    ```
- `DateTimeAttribute`: Optional. To store date and time-related data in Salesforce. You can also add one or more DateTimeAttribute nodes under the PivotItems node of PivotItems. dateName, timeName, table, and column are the attributes of a DateTimeAttribute node. For example, use the dateName variable to fetch the visits for today or a particular date. For example,
    
    ```
    <DateTimeAttribute dateName="creationDate" timeName="creationTime" table="SF_File" column="CreatedDate" />
    ```
- `PivotItems`: To map different schemas. For more information see [PivotItems](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_pivotitems_datasource_contract.htm&release=264.0.0&type=5 "PivotItems in a datasource contract cover the differences between schemas.").