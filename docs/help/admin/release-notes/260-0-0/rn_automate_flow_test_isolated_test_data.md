---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2a6fbc319761b1eb93616fc6c31982a3dd9f9deb68bfeef7f2e7c972834ca8b
title: Test Record-Triggered and Autolaunched Flows with Isolated Test Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_test_isolated_test_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_test_isolated_test_data.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe74dbf3855bcbb35733538f061696c3d32c1209f35391a7f6c65437e4912cbc
description: Run flow tests without affecting your org’s data. Use isolated test data with Apex Test Setup in record-triggered and autolaunched flows, and Set Test Input Values for autolaunched flow variables. Flow tests require predictable data. When you use org data for testing, anyone can change that data and your tests can start to fail. Record IDs differ between sandbox and production, so tests that pass in one environment can fail when you deploy to another. We added a way to create isolated test data when the test runs, just like Apex Test Setup creates data at run time. Your flow test data stays consistent so you can deploy it across environments. Isolated test data is available only for record-triggered and autolaunched flows.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Test Record-Triggered and Autolaunched Flows with Isolated Test Data

Run flow tests without affecting your org’s data. Use isolated test data with Apex Test Setup in record-triggered and autolaunched flows, and Set Test Input Values for autolaunched flow variables. Flow tests require predictable data. When you use org data for testing, anyone can change that data and your tests can start to fail. Record IDs differ between sandbox and production, so tests that pass in one environment can fail when you deploy to another. We added a way to create isolated test data when the test runs, just like Apex Test Setup creates data at run time. Your flow test data stays consistent so you can deploy it across environments. Isolated test data is available only for record-triggered and autolaunched flows.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting in April 2026.

**Why:** Add isolated test data so that tests use dedicated, reusable data. Tests stay reliable because the system matches records using the field values you choose (for example, email or phone), not internal IDs that change between runs. You select which fields uniquely identify each record, so tests run consistently and are easier to maintain. Flow tests use test data that you define in Apex. The test run rolls back, so your org’s live data isn’t changed.

Run flow tests for autolaunched flows in addition to record-triggered flows.

**How:** In Flow Builder, click **View Tests**, then click **Create**.

To use isolated test data, click **Test Setup**. For Apex Test Setup, select an existing Apex class. Then select key fields to identify unique records in the isolated test data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Before you create the flow test, use an Apex test class that has a test setup method.

![Test Setup and Apex Test Setup option when creating a flow test](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/automate/260_rn_automate_flow_test_isolated_test_data_01.png)

To create a flow test for an autolaunched flow, click **Set Test Input Values**.

#### See Also

- [_Salesforce Help_: Automatically Test Record-Triggered, Autolaunched, and Data Cloud-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_record_data_cloud_triggered.htm&language=en_US)
- [_Apex Developer Guide_: Using Test Setup Methods](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_testsetup_using.htm)