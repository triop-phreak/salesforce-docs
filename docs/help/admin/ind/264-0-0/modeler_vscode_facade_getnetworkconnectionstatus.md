---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fa247abecce6005dffc8b24443f11a2475b7d50f18814fd338b89b8a4c27fc8
title: getNetworkConnectionStatus()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_getnetworkconnectionstatus.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_getnetworkconnectionstatus.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbad870ac681df2f2c6d1e4343444433d54bb5a96ddc5ce7ca9099c36f85effd
description: Get the current network status. This method can be called by customizers.
products:
  - Consumer Goods
release: "264"
---
# getNetworkConnectionStatus()

Get the current network status. This method can be called by customizers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Return Value

status

Type: Number

The network connection status. Valid values are:

- Utils.Connection.NONE: 0
- Utils.Connection.CELL: 1
- Utils.Connection.ETHERNET: 2
- Utils.Connection.WIFI: 3
- Utils.Connection.UNKNOWN: 4
- Negative number for any error

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
var status = Facade.getNetworkConnectionStatus();
var states = {};
states[Utils.Connection.NONE] = 'No network connection';
states[Utils.Connection.CELL] = 'Cell generic connection';
states[Utils.Connection.ETHERNET] = 'Ethernet connection';
states[Utils.Connection.WIFI] = 'WiFi connection';
states[Utils.Connection.UNKNOWN] = 'Unknown connection';
alert('Status: ' + states[status]);
```