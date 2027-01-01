---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9deb9b0517c1ab02119a6d7762950b3a12e671bfb5b183ffcff525811aed1ebd
title: getObjectAsync(objectClass, jsonQuery)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_getobjectasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_getobjectasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac6f3f40735422eb54c06eb50965c0dec3e0fd7b022c3efb404d78f6374c5557
description: Load an object from the database. The result is a JSON object representation of the loaded object.
products:
  - Consumer Goods
release: "264"
---
# getObjectAsync(objectClass, jsonQuery)

Load an object from the database. The result is a JSON object representation of the loaded object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

objectClass

Type: String

The class of the object to load.

jsonQuery

Type: JSON Object

Load parameters as a dictionary of parameterName:value.

## Return Value

JSON object representation of the loaded object.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
var me = this;
 var deferred =when.defer();
 var jsonParams = [];
 var jsonQuery = {};
 jsonParams.push( { "field": "ProductPKey", "value" : prdMainPKey });
 jsonParams.push( { "field": "UnitType", "value" :newUnit });
 jsonQuery.params = jsonParams;
 Facade.getObjectAsync("LuLogisticUnit",jsonQuery )
 then(function(lookupData) {
 var luLogisticUnit = BoFactory.instantiate("LuLogisticUnit",lookupData); 
deferred.resolve(luLogisticUnit.getPiecesPerSmallestUnit());

 });

 var result =deferred.promise;
```