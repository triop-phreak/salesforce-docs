---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb4ec71284c56336ea44bf61cb13b7a844b9bc76dc992f760d3e1c72e95ca0cb
title: Scan Prefixes and Suffixes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_process_contract_scan_prefixandsuffix.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_scan_prefixandsuffix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d530b89137ee20835e6e5528e14020bd095b6c2d8c5386a0e75b5866e74757af
description: The scanner event sends all the data that’s included in a prefix-suffix bracket. The prefix and suffix are registered with the Bluetooth scanner and are added to each scanned result automatically. The event only contains the scanned code. For example, if you set ! as the prefix and carriage return as the suffix, scan a barcode representation of 123456 results in !123456\r sent to the device. The bar code event contains only 123456. You can change the prefix and suffix by calling the Facade.updateBTPrefixSuffixAsync() function.
products:
  - Consumer Goods
release: "264"
---
# Scan Prefixes and Suffixes

The scanner event sends all the data that’s included in a prefix-suffix bracket. The prefix and suffix are registered with the Bluetooth scanner and are added to each scanned result automatically. The event only contains the scanned code. For example, if you set ! as the prefix and carriage return as the suffix, scan a barcode representation of 123456 results in !123456\\r sent to the device. The bar code event contains only 123456. You can change the prefix and suffix by calling the `Facade.updateBTPrefixSuffixAsync()` function.

Facade.updateBTPrefixSuffixAsync(prefix\[Code\], suffix\[Code\]) takes either strings or numbers as the parameters. Here are some sample calls to set the scan prefix and suffix.

`Facade.updateBTPrefixSuffixAsync("!", "\n"); // Sets the prefix to "!" and the suffix toline feed (\n)`

`Facade.updateBTPrefixSuffixAsync(65, 32); // Sets the prefix to "A" and the suffix to " "`

`Facade.updateBTPrefixSuffixAsync("_", 13); // Sets the prefix zu "_" and the suffix tocarriage return (\r)`

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_important.png)

Important If the scanner settings don’t match the app settings, you can’t scan the barcodes correctly. Here are the default values.

  
| ASCII Value | HEX | Character |
| --- | --- | --- |
| 62 | 3E | \> |
| 13 | 0D | \\r |

If the default values don’t match your scanner settings, either change the app settings by calling the `Facade.updateBTPrefixSuffixAsync()` function or change the scanner settings to match the default values.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_important.png)

Important Barcode scan without a prefix or suffix doesn’t trigger the event.