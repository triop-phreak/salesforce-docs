---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7167d63276ba2204d3215622e74b3bb90f30c719b53786b3ef395e1394e63296
title: createDictionary()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_createdictionary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_createdictionary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abaae439d6aba2e7e1b2822bf6a1ab663501ba8d3668b00ac6f14f864bda4a8c
description: Dictionary API is used to create dictionary function. Dictionary is a small structure that allows the storage of key value pairs. There are no restrictions assigned to either the keys or the values.
products:
  - Consumer Goods
release: "264"
---
# createDictionary()

Dictionary API is used to create dictionary function. Dictionary is a small structure that allows the storage of key value pairs. There are no restrictions assigned to either the keys or the values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Description

A dictionary object is created by calling utils.createDictionary().

The following methods are used:

- keys(): Returns all stored keys as an array.
- add(<key>, <value>): Adds or overwrites an entry.
- remove(<key>): Removes an entry without returning the value.
- get(<key>): Returns the value for the given key. Is undefined if the key is unknown.
- containsKey(<key>): Checks for the existence of a key. Returns true if the key holds some value (even undefined). Returns false if the key is unknown.

## Example

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

var dict = Utils.createDictionary();

dict.add(1, 23);

dict.add(2, "Hello");

dict.add(42, true);

Each method and the return value is explained below:

Method: dict.keys();

Return Value: \["1"," 2", "42"\]

Method: dict.containsKey(1);

Return Value: true

Method: dict.containsKey(10);

Return Value: false

Method: dict.get(42);

Return Value: true

Method: dict.get(2);

Return Value: "Hello"

Method: dict.remove(1);

Method: dict.keys();

Return Value: \["2", "42"\]