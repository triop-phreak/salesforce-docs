---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 916bec8301bd32fbbb9d117bd6df30954c9057db2f8fe3f2c09b91c24b524ef8
title: Store Creation CMS Configuration and Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms__settings_store_creation_cms_configuration_and_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms__settings_store_creation_cms_configuration_and_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83bcac1c14b8ee1ad3cee34cb2676d1f6dac7812077426ac9504927f7846a569
description: Create, edit, close, reopen, or delete stores directly within Point of Sale CMS.
products:
  - Commerce
release: "264"
---
# Store Creation CMS Configuration and Setup

Create, edit, close, reopen, or delete stores directly within Point of Sale CMS.

## Create Stores

1. In CMS, go to **Store Management \\> Stores**.
2. Select **Create** in the upper right.
3. Enter the values for all required fields using the Field Descriptions Table as guidance.
4. Select **Save**.

## Edit Store

Edit a store to update or correct any details.

1. In CMS, go to **Store Management \\> Stores**.
2. To edit an existing store, select the pencil icon to the right of the specified store.
3. Edit your changes.
4. Select **Update**.

## Close Store

You can manually close a store on the POS app if needed. This may be due to different time zones used when creating tills. Refer to error "Store XXX was not opened on XXX" in [Till Management](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_till_mgmt.htm&release=264.0.0&type=5 "Use the Point of Sale (POS) app to manage tills in-store and reconcile all tills at the same time."). Closing a store in CMS will only close the latest store. This action won't create a Bank Deposit record or a Store Close record in the Electronic Journal.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note This feature is only available in Staging.

1. In CMS, go to **Store Management \\> Stores**.
2. Edit an existing store.
3. Select **Close Store** on the bottom right.

## Reopen Store

Reopen an accidentally closed store.

1. In CMS, go to **Store Management \\> Stores**.
2. Edit an existing store.
3. Select **Open Store** on the bottom right.

## Delete Store

Delete a store if it was mistakenly created or is no longer in use.

1. In CMS, go to **Store Management \\> Stores**.
2. Select the pencil icon to the right of the specified store.
3. Select **Delete** in the upper right.
4. Type DELETE to confirm.