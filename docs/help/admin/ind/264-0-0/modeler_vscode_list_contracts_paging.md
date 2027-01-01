---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c34c7054fcaa8b6eed1523b1d23c6c9ccab8322a26d59b5561a0b68529069590
title: Paging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_list_contracts_paging.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_list_contracts_paging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4dd58812242bffce6ca3e0be26346e04f70a63390e0749ea58fc7914f5f7444
description: Use the paging feature to load data from the database to the memory on a page-by-page basis. You can use paging when there is a large amount of data to load in a list. After the first set of data loads, you can work on the user interface and then scroll to the end of the loaded list when the next set of records loads from the database.
products:
  - Consumer Goods
release: "264"
---
# Paging

Use the paging feature to load data from the database to the memory on a page-by-page basis. You can use paging when there is a large amount of data to load in a list. After the first set of data loads, you can work on the user interface and then scroll to the end of the loaded list when the next set of records loads from the database.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

You can combine paging with the Advanced Search feature. However, only in-database search is supported with paging. This is because in in-memory search, only the loaded list in the memory is searched. As a result, search isn’t performed on the data that is yet to be loaded.

To enable paging for a list, set the paging attribute to True, as shown in this example.

```
<ListObject name="LoCustomerOverview" generateLoadMethod="false" paging="true"xmlns="BoSchema.xsd"></ListObject>
```

## Paging Size

For special lists, you can include new attributes to define the paging size of the lists to be loaded. In addition to the existing paging attribute, you can include these two attributes, `initialLoadPageSize` and `reloadPageSize`, in the root element for a ListObject contract as shown in this example.

```
<ListObject name="LoPrmContracts" generateLoadMethod="true" filter="InDatabase" paging="true" schemaVersion="1.1" initialLoadPageSize="20" reloadPageSize="5">
```

- `initialLoadPageSize`: Defines the number of records that are fetched from the SQLite database by using the datasource for the first load operation.
- `reloadPageSize`: Defines the number of records that are fetched from the SQLite database for any further load operations.

If you don’t define any of these attributes, it takes the default framework value of 200 rows.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
<ListObject name="LoIssueOverview" generateLoadMethod="false" schemaVersion="1.1" filter="InDatabase" paging="true">
  <DataSource name="DsLoIssueOverview" />
  <Item objectClass="LiIssueOverview" />
  <Methods>
    <Method name="beforeSaveAsync" />
    <Method name="afterSaveAsync" />
    <Method name="afterLoadAsync" />
    <Method name="beforeLoadAsync" />
    <Method name="afterDoValidateAsync" />
    <Method name="beforeDoValidateAsync" />
  </Methods>
  <AdvancedSearchObjects>
    <AdvancedSearchObject name="AsoIssue">
      <AdvancedSearchAttributes profileId="default">
        <AdvancedSearchAttribute label="AsoIssue_Text" property="text" type="Text" />
        <AdvancedSearchAttribute label="AsoIssue_IssueType" property="svcMetaPKey" type="Lookup" lookupProcess="ServiceRequest::MetaLookupForASOProcess" lookupProcessReturnValue="svcRequestMetaPKey" lookupObject="LuSvcRequestMeta" lookupObjectDisplayValue="text">
          <Parameters>
            <Input name="metaType" value="Issue" type="Literal" />
            <Input name="issueType" value="CustomerIssue" type="Literal" />
          </Parameters>
      </AdvancedSearchAttributes>
    </AdvancedSearchObject>
  </AdvancedSearchObjects>
</ListObject>
```