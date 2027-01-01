---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2aa782b6e90afc98073733b0fd6c916b6c99c572e57e16514e76a862a96d660c
title: Enable Push Attributes in Batch Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_enable_push_attribute_in_batch_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_enable_push_attribute_in_batch_mode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8abc96a84114683a2a704f74c94efce6317789c26052daa2f2d5b518d920f8a1
description: If your product spec is referenced by a large number of products and you're hitting Salesforce limits in push attribute, you can enable push attributes in batch mode.
products:
  - Insurance
release: "264"
---
# Enable Push Attributes in Batch Mode

If your product spec is referenced by a large number of products and you're hitting Salesforce limits in push attribute, you can enable push attributes in batch mode.

1. From **Setup**, in the **Quick Find** box, enter Custom Settings, and then select **Custom Settings**.
2. Click **Manage** next to **Insurance Configuration Setup**, and then click **New**.
3. For **Name**, enter PushAttributeInBatchMode.
4. For **Setup Value**, enter true.
5. Save the custom setting.

Head back to the manual post-upgrade steps and complete the next task in the list.