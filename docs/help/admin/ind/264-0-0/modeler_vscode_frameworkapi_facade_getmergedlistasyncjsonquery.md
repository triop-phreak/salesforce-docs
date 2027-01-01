---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0f42e34f879bad5d11d1acbb103e6d5a6255c320a08ed1a5af6b85923c20d4a
title: getMergedListAsync(jsonQuery)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_facade_getmergedlistasyncjsonquery.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_facade_getmergedlistasyncjsonquery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfe547373be4a0628f138cdb25a8c71672c8055b599ba16b30613a9a280bb837
description: Used to load a list from the database by using the merge engine. The result is a JSON object representation of the loaded list.
products:
  - Consumer Goods
release: "264"
---
# getMergedListAsync(jsonQuery)

Used to load a list from the database by using the merge engine. The result is a JSON object representation of the loaded list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

jsonQuery (JSON object): Merge engine parameters

## Returns

JSON object representation of the loaded list.

## Example

```

var deferred = when.defer();
var me = this;
/ Get merge engine parameters
var mergeEngineParams = me.getMEParamsForProposalList(jsonParams);
/ Call merge engine
Facade.getMergedListAsync(mergeEngineParams)
 then(function(items) {
 / Add items to list
 me.addItems(items, jsonParams);
 / Default sort order
 me.orderBy({ "prdId":"ASC" });
 deferred.resolve(me);
 );
var promise =deferred.promise;
```