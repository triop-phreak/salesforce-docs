---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd209537d51ab956b320ec7da38f43b05db1ba36b74ce14100d4445718458bf4
title: Test Flows with Specific Records by Entering a Record ID
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_builder_test_with_static_ids_264.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_test_with_static_ids_264.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0f392fcec4389babd5dd53a6852f8a69bef60679ec42d80adb975d5ee56befd
description: Enter a static 15-character or 18-character record ID directly in the Flow Builder debugger to debug flows with specific records. This option helps test flows that use objects with limited searchability, such as Cases or Campaign Members, without digging through lookup results.
products:
  - Cross Cloud
release: "264"
---
# Test Flows with Specific Records by Entering a Record ID

Enter a static 15-character or 18-character record ID directly in the Flow Builder debugger to debug flows with specific records. This option helps test flows that use objects with limited searchability, such as Cases or Campaign Members, without digging through lookup results.

**Where:** This change applies to Lightning Experience in Starter Suite, Pro Suite, Enterprise, Performance, Unlimited, and Developer editions.

**How:** From Setup, in Quick Find, enter Process, and then select **Process Automation Settings**. Then, select **Flow Test Mode**.

In Flow Builder, open a flow to debug. Use the debug panel to enter a static record ID manually in the input variable. Flow Builder fetches the record details automatically during the test run.