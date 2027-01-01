---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38afaaf99737ef2336e76039082f703b44e697d11ffd19c024bdfcda71184015
title: loadLookupsAsync(jsonParams)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_loadlookupsasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_loadlookupsasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8195ac3289bf86dd9cc4ba22f9e62e1a765c028e66394d2d89bcf79ce069b6d3
description: Load lookups. Lookups are read-only objects that contain limited information about a special business object.
products:
  - Consumer Goods
release: "264"
---
# loadLookupsAsync(jsonParams)

Load lookups. Lookups are read-only objects that contain limited information about a special business object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

jsonQuery

Type: JSON Object

Load parameters.

## Return Value

A lookup object.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
var jsonParams = JSON.parse('[{"objectClass":"LuCustomerIsMainDeliveryRecipient", "pKey": "' + pKey+ '", "reference":"luCustomerIsMainDeliveryRecipient"},{"objectClass":"LuCustomerIsMainPayer", "pKey": "' + pKey + '","reference":"luCustomerIsMainPayer"},{"objectClass":"LuCustomerIsMainBillRecipient", "pKey": "' + pKey + '","reference": "luCustomerIsMainBillRecipient"},{"objectClass":"LuCustomerIsMainBroker", "pKey": "' + pKey + '","reference": "luCustomerIsMainBroker"}]');
  Facade.loadLookupsAsync(jsonParams)
        .then(function(lookups) {
             mainDelivRecPKey = lookups.luCustomerIsMainDeliveryRecipient.getFromPKey();
             mainPayerPKey =lookups.luCustomerIsMainPayer.getFromPKey();
             mainBillRecPKey =lookups.luCustomerIsMainBillRecipient.getFromPKey();
             if(me.getBoOrderMeta().getHideBroker() == "0"){
             mainBrokerPKey =lookups.luCustomerIsMainBroker.getFromPKey();
                   if(Utils.isDefined(mainBrokerPKey)){
                   me.setBrokerCustomerPKey(mainBrokerPKey);
                    }
                    else{
                    me.setBrokerCustomerPKey(" ");
                    }
                    }
                   else{
                         me.setBrokerCustomerPKey(" ");
                    }
var jsonParams = JSON.parse('[{"objectClass":"LuCustomerIsMainDeliveryRecipient", "pKey": "' + pKey+ '", "reference":"luCustomerIsMainDeliveryRecipient"},{"objectClass":"LuCustomerIsMainPayer", "pKey": "' + pKey + '","reference":"luCustomerIsMainPayer"},{"objectClass":"LuCustomerIsMainBillRecipient", "pKey": "' + pKey + '","reference": "luCustomerIsMainBillRecipient"},{"objectClass":"LuCustomerIsMainBroker", "pKey": "' + pKey + '","reference": "luCustomerIsMainBroker"}]');
 Facade.loadLookupsAsync(jsonParams)
```