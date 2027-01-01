---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07056e9a1d545c1d235a014b1bee6c01b004ad9de9cb71c9973d676df14a871f
title: Manage Sets of Apex Test Classes with Test Suites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/code_dev_console_test_suites_creating.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.code_dev_console_test_suites_creating.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c66a962b78e07ff1e7ce8d6f70632ea50e0f5bffcab8d252882206f83649088
description: A test suite is a collection of Apex test classes that you run together. For example, create a suite of tests that you run every time you prepare for a deployment or Salesforce releases a new version. Set up a test suite in the Developer Console to define a set of test classes that you execute together regularly.
products:
  - Salesforce Platform
release: "264"
---
# Manage Sets of Apex Test Classes with Test Suites

A test suite is a collection of Apex test classes that you run together. For example, create a suite of tests that you run every time you prepare for a deployment or Salesforce releases a new version. Set up a test suite in the Developer Console to define a set of test classes that you execute together regularly.

1. In the Developer Console, select **Test** | **New Suite**.
2. Enter a name for your test suite, and then click **OK**.
3. Use the arrows to move classes between the Available Test Classes column and the Selected Test Classes column, and then click **Save**.

To change which classes are in a test suite, select **Test** | **Suite Manager** | **Your Test Suite** | **Edit Suite**. (You can also double-click a test suite’s name to edit the suite.) Use the arrows to move classes between the Available Test Classes column and the Selected Test Classes column, and then click **Save**.

To run suites of test classes, select **Test** | **New Suite Run**.