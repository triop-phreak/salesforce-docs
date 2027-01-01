---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c226d792669ca5f4806dc6c72db9d4010eb0876ceca951dc4d50d9f9b874608
title: Facade.putTrackedObjectInTransaction(object description)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_puttqobjectintransaction.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_puttqobjectintransaction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef4e09c4ec948a2409b12b60b8a75fc6715f9499b3b818987ae37aa0534b8113
description: This asynchronous method stores an object change related information in a queue and commits it as part of the next save action triggered by an Consumer Good (CG) Cloud offline mobile app user.
products:
  - Consumer Goods
release: "264"
---
# Facade.putTrackedObjectInTransaction(object description)

This asynchronous method stores an object change related information in a queue and commits it as part of the next save action triggered by an Consumer Good (CG) Cloud offline mobile app user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

For example, when a module in the CG Cloud offline mobile app is closed by tapping the Back button or when a process action manually triggers a save. This method is similar to the saveTQObject method, but is applicable only when a database transaction is kept open. For example, a Consumer Goods Cloud offline mobile app user relaunched the application while the order release was in progress. The created order isn’t saved in this scenario.

## Parameters

`object description`: The information of the object intended to be saved.

The object information includes the following parameters:

- `changeType`: Indicates the object change status and can have the following values: `N`: Indicates that the object is to be newly created. `U`: Indicates that the object is to be updated. `D`: Indicates that the object is to be deleted.
- `data`: Refers to the actual data to be saved in JSON format.
- `idAttribute`: Refers to a unique key attribute within a Salesforce object.
- `idProperty`: Refers to a unique key attribute within a business object.
- `name`: Refers to the name of an object defined in the Salesforce backend.
- `mapping`: Refers to the mapping between the simple property names of a business object and the attribute names of a Salesforce object.

## Returns

The method returns a promise (without any information).

## Example

```

promise = Facade.putTrackedObjectInTransaction({
name: mapping.tableName,
idAttribute: mapping.idColumn,
idProperty: mapping.idProperty,
mapping: mapping.columnMapping,
changeType: changeType,
data: data
}).then(function () {
return when.resolve(true);
});
```