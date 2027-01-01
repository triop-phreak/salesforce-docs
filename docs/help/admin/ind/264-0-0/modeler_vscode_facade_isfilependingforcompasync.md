---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a75020a84c6ab8548f3a3862a966028b835dd95567bcee645c4f181678910ee
title: isFilePendingForCompressionAsync(filePath)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_isfilependingforcompasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_isfilependingforcompasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86ef3b2102a96c7dfb7e2c21a9d9a577b8e1ff1b42aaddb7c6a46bf200ba2a70
description: The Facade method isFilePendingForCompressionAsync(filePath) checks if the file is pending for compression or is compressed.
products:
  - Consumer Goods
release: "264"
---
# isFilePendingForCompressionAsync(filePath)

The Facade method `isFilePendingForCompressionAsync(filePath)` checks if the file is pending for compression or is compressed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

`filepath`: Refers to the path of the file for which compression status is to be checked.

## Returns

It returns a boolean. It can have two values: `true` or `false`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note Note: The method is supported only on the device. In HESA for Cloud, it returns `false`.

The method throws an exception when used in Consumer Goods Cloud.