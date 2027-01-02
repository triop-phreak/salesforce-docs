---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01c028a8000e1fe6bd6a1c4d879e25bf78a4d213b279169c0f22abccdba15643
title: Delete an On-Demand Sandbox
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/control_center/b2c_cc_delete_ods_instance.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c_cc_delete_ods_instance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98caac25893bb9bf1266340b61c2e6c22ba0cd972800cf128e70fefafdcc33f7
products:
  - B2C Commerce
---
# Delete an On-Demand Sandbox

In Control Center, delete an on-demand sandbox (ODS) instance.

**note:** To delete an On-Demand sandbox, you must have the `Sandbox_API_User` role with a tenant filter in the format `<realm-id>\_sbx` in Account Manager. For example, to delete an ODS instance in the realm "abcd", you must have the `Sandbox_API_User` role with tenant filter "abcd_sbx" in Account Manager.

1. Log into Control Center.
2. Select the realm where you want to delete the ODS instance.
3. Locate the ODS instance you want to delete.
4. Click the **Delete icon** (trashcan). If you don't have sufficient permissions, the icon isn't active.
   **note:** When you delete an ODS instance, all instance data is deleted. This action can't be undone.
5. In the confirmation window, click **Yes, Delete**.
