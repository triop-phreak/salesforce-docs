---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd8915b45c31e7ca16ce50ffa7b201f20060fd8fb8611f2d0cd9a9c3b4276f67
title: getListAsync(objectClass, jsonQuery)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_getlistasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_getlistasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5acc702b642fd153d8e4616cf60d638ad67c0fbc2ba5dcb36b73133c6df1d863
description: Loads a list from the database. The result is a JSON object representation of the loaded list.
products:
  - Consumer Goods
release: "264"
---
# getListAsync(objectClass, jsonQuery)

Loads a list from the database. The result is a JSON object representation of the loaded list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

objectClass

Type: String

The class of the list to load.

jsonQuery

Type: JSON Object

Load parameters as a dictionary of parameterName:value.

## Return Value

JSON object representation of the loaded list.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
getListAsync: function (objectClass, jsonQuery) {
        var id = Utils.log.LogUtil.startLog("Facade.getListAsync", {
            "objectClass": objectClass,
            "jsonQuery": jsonQuery
        });
        if (!this.myProxy) {
            LogUtil.error(id, "No proxy found!");
            LogUtil.endLog(id);
            return null;
        }
        var result;
        if (this.myProxy.$className === getAppName() + ".facade.StaticDataProxy" ||
            this.myProxy.$className === "Utils.facade.StaticDataProxy") {
            result = this.myProxy.getListAsync(objectClass, jsonQuery);
        }
        else {
            var stmt = this.myProxy.getLoadStatement(objectClass, jsonQuery);
            result = this.myProxy.selectList(stmt);
        }
        var deferred = when.defer();
        result.then(function (data) {
            Utils.log.LogUtil.endLog(id);
            deferred.resolve(data);
        });
        return deferred.promise;
    }
```