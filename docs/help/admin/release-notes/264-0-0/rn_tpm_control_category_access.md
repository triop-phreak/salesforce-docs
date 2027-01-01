---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d805bbbfc628934bcabbc205d6c81277c1aae5483685c44269ccac5ee0c4f6a8
title: Control Category Access Checks When Copying Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tpm_control_category_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_control_category_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad5f5cff5cbd95d1cdd59fd934de28dffcc6c784c1136540407253ea54560143
description: Copy or derive a promotion when you have read/write access to the categories that apply to it, so extra product-share categories left over from creation don’t block you. On each sales organization, set Promotion Access Source to use either Product Shares or Effective Categories. With Effective Categories, access checks follow the categories tied to products in the promotion. New and upgraded sales organizations keep Product Share, the previous behavior, until you change the setting.
products:
  - Cross Cloud
release: "264"
---
# Control Category Access Checks When Copying Promotions

Copy or derive a promotion when you have read/write access to the categories that apply to it, so extra product-share categories left over from creation don’t block you. On each sales organization, set Promotion Access Source to use either Product Shares or Effective Categories. With Effective Categories, access checks follow the categories tied to products in the promotion. New and upgraded sales organizations keep Product Share, the previous behavior, until you change the setting.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Agentforce 1 editions with Consumer Goods Cloud Trade Promotion Management.

**Who:** To configure this setting, you need the TPM Master Data Admin permission set.

**How:** This setting defaults to **Product Share**. To use effective categories, open the sales organization record, set **Promotion Access Source** to **Effective Categories**, and save.

#### See Also

- [Set Promotion Access Source for a Sales Organization](https://help.salesforce.com/s/articleView?id=ind.tpm_control_category_access.htm&type=5&language=en_US)