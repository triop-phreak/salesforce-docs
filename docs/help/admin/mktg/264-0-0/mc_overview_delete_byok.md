---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76e6f50f7051a7fe03943ba2cd9fc0bb70f6f1ebf1774e1aeecdeba98c01050f
title: Delete an Encryption Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_delete_byok.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_delete_byok.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e162081a3368e0aa9f326e349abba45646fe7e897597a4dce5a668a09c2eeb96
description: After you deactivate a key and delete it, Marketing Cloud Engagement removes the key from service immediately. The standard data retention protocol retains the deleted key value for up to 90 days.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Delete an Encryption Key

After you deactivate a key and delete it, Marketing Cloud Engagement removes the key from service immediately. The standard data retention protocol retains the deleted key value for up to 90 days.

If the key is rotated or restored, wait 90 days to delete it.

1. In the app switcher, click **Platform**.
2. Select **Bring Your Own Key**.
3. Click the key to delete.
4. Click **Delete**.
5. Click **Delete** again.

The deleted key value changes to Destroyed.