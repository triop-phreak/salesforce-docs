---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba4199776dd0f4732062f6c02f738cfd203e8e533afeea4097fb063ac8f6b358
title: Reset a SIG or ODS Instance in Control Center
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/control_center/b2c_cc_initialize_an_instance.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c_cc_initialize_an_instance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b87bce60a21a6f2b6f242e9846049ef40c01c42f697e2a5039d3e43c79b1067
products:
  - B2C Commerce
---
# Reset a SIG or ODS Instance in Control Center

Reset an instance to initialize it to a clean state. Resetting deletes all data from the database, so reset SIG sandbox and ODS instances, but you can't reset PIG instances. This limitation prevents the accidental deletion of mission-critical data.

To reset a SIG sandbox or ODS instance, you need sufficient permissions.

1. Log into Control Center.
2. Click **Instances**.
3. Search for and select the sandbox instance you want to initialize.
4. Click **Reset**. A confirmation message appears asking if you want to continue.
5. Click **Yes**. Control Center initializes the instance and sends an email with the new temporary password to the email address of the Control Center account.
6. Start the instance, log in with the temporary password, and when prompted, change the password.
