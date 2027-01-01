---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db5e659a8f6cbf6d682bacd3267f0ed64c9bf9a7ca555dfb141d1daef892f3a7
title: Sample SQL Statement Generated From a Datasource Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_samplesql_datasource_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_samplesql_datasource_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0dee03fb15524fe41aa703ed966b794fe077c98b563e7d230fd99abdabda60e
description: This sample shows the SELECT statement generated for a datasource contract
products:
  - Consumer Goods
release: "264"
---
# Sample SQL Statement Generated From a Datasource Contract

This sample shows the SELECT statement generated for a datasource contract

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

This example demonstrates how the SELECT statement looks like for the `DsLoCustomerSalesRevenue` datasource. The application uses the column values for the  attributes specified in Attributes in the `Account_Sales_Data__c` table entity and builds the WHERE clause by using the code defined in `QueryCondition`. The values for the macros in `QueryCondition` are fetched from the parameter values.

```
<DataSource name="DsLoCustomerSalesRevenue" backendSystem="sf" businessObjectClass="LoCustomerSalesRevenue" external="false" editableEntity="Account_Sales_Data__c" schemaVersion="2.0">
  <Attributes>
    <Attribute name="pKey" table="Account_Sales_Data__c" column="Id" />
    <Attribute name="netSales" table="Account_Sales_Data__c" column="Sales_Volume__c" />
    <Attribute name="year" table="Account_Sales_Data__c" column="Year__c" />
    <Attribute name="monthNumInYear" table="Account_Sales_Data__c" column="Month__c" />
  </Attributes>
  <Entities>
    <Entity name="Account_Sales_Data__c" alias="" idAttribute="Id" />
  </Entities>
  <QueryCondition><![CDATA[
    Account_Sales_Data__c.Account__c = #bpaMainPKey#
    AND (Account_Sales_Data__c.Year__c = #year#
    OR Account_Sales_Data__c.Year__c = #year# - 1)
    ]]>
  </QueryCondition>
  <OrderCriteria>
    <OrderCriterion entity="Account_Sales_Data__c" attribute="Month__c" direction="ASC" />
    <OrderCriterion entity="Account_Sales_Data__c" attribute="Year__c" direction="ASC" />
  </OrderCriteria>
  <Parameters>
    <Parameter name="bpaMainPKey" type="TEXT" />
    <Parameter name="year" type="INTEGER" />
  </Parameters>
</DataSource>
```

SELECT statement for DsLoCustomerSalesRevenue datasource

```
SELECT
    Id AS pKey,
    Sales_Volume__c AS netSales,
    Year__c AS year,
    Month__c AS monthNumInYear
FROM Account_Sales_Data__c
WHERE Account_Sales_Data__c.Account__c = #bpaMainPKey#
    AND (Account_Sales_Data__c.Year__c = #year#
    OR Account_Sales_Data__c.Year__c = #year# - 1)
ORDER BY Month__c ASC, Year__c ASC
```