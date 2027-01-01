---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da5028e26e31412eb66bf0b8c409f2108411b0b9ddadf42336ae193501461e9b
title: Manage High Scale Price Books Better with Delete-All Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_hspd_delete_all_mode_w9332185_lb.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_hspd_delete_all_mode_w9332185_lb.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22147d328c6a87bdbbb93e4a0c421843895d50fdb3c6d4ba936333485b8621ca
description: To quickly clean up old prices in your system, you can now use delete-all mode when importing read-only price books.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage High Scale Price Books Better with Delete-All Mode

To quickly clean up old prices in your system, you can now use delete-all mode when importing read-only price books.

How: Use `<price-table product-id="SKU A" mode="delete all">` to delete all price entries for an SKU, regardless of the start times of the price entries. For more information, see [Importing price books](https://help.salesforce.com/s/articleView?id=cc.b2c_pricebook_object_import_export.htm&type=5&language=en_US).