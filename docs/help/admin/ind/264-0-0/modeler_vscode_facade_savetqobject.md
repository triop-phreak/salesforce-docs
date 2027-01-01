---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22bcc7654c50c97d2a917c753df7365365cdfcc3087784e325d75ecb972925b4
title: Facade.saveTrackedObject(object description)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_savetqobject.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_savetqobject.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f4166ff55657a83bbaed2699ca24fc0cb5f2d01de1302e35e3b037430246e8e
description: This asynchronous method immediately commits the changes to an object when a save action is triggered in the Consumer Goods Cloud (CG Cloud) offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Facade.saveTrackedObject(object description)

This asynchronous method immediately commits the changes to an object when a save action is triggered in the Consumer Goods Cloud (CG Cloud) offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

This method is used when an object defined in the Salesforce backend (referred to as Salesforce objects here) to be saved matches with multiple CG Cloud offline mobile app business objects and vice versa.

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

promise = Facade.saveTrackedObject({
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