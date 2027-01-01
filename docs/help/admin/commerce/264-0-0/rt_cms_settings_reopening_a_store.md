---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b121272dfd2c0c30090935c8a97cfac28fc2d911674f22d535eb3655cd30bb1f
title: Reopening a Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_reopening_a_store.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_reopening_a_store.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5808fe6c35377969ba0a1c2e4b6a3aa60fe9d12705f4fcb26c32c43854b9044b
description: If a store is closed prematurely in Point of Sale CMS, reopen it so associates can create a till.
products:
  - Commerce
release: "264"
---
# Reopening a Store

If a store is closed prematurely in Point of Sale CMS, reopen it so associates can create a till.

This section walks you through how to reopen a store in CMS for the same business day if it's been inadvertently closed at the store level.

## Identifying a Store To Be Reopened

If a store has inadvertently closed the store before the actual close of business, the associate receives this error message when attempting to create a till:

“Cash register can’t be opened after performing store close”

## How to Reopen a Store

Any user role can reopen a store in CMS with these steps:

1. Go to **Store Management \\> Stores**.
2. Select the pencil icon to edit the store that needs to be reopened.
3. Select **Open Store** under the **Re-Open Store** section.
4. This update filters down to the respective store. The store associate restarts the application and logs back in to open the store.