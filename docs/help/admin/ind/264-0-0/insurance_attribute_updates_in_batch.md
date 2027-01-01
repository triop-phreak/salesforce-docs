---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f097622a0f28d2acfcf456edf8cd8b6949b321e2413046bf4c4bcdaa230e6b3
title: Attribute Updates in Batch Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_attribute_updates_in_batch.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_attribute_updates_in_batch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4315e74e4c0dbe0873cf80fbfeaf6932ba2c70361eba264f130c02cd15d4663
description: Prevent APEX CPU timeout errors from occurring when you update or delete attributes on a coverage spec that's shared across several products. Add PushAttributeInBatchMode to the Insurance Configuration Setup custom setting and define it as true.
products:
  - Insurance
release: "264"
---
# Attribute Updates in Batch Mode

Prevent APEX CPU timeout errors from occurring when you update or delete attributes on a coverage spec that's shared across several products. Add PushAttributeInBatchMode to the **Insurance Configuration Setup** custom setting and define it as true.

This setting is available in Spring '23 and later.

1. From Setup, enter Custom Settings in the Quick Find box, then select **Custom Settings**.
2. Next to **Insurance Configuration Setup**, click **Manage**.
3. Click **New**.
4. For **Name**, enter PushAttributeInBatchMode. For **Setup Value**, enter true.
5. Click **Save**.