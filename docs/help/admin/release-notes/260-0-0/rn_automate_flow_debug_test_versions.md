---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c9ca738510b06df549773fd8355ded93f4d7f95527d4b31621b60ed7d6c2f4b
title: Assign Flow Tests to Specific Flow Versions for More Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_debug_test_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_debug_test_versions.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ed8d73af2b9c3fe1bf5d6fa2642be8340819e996cb5da29dacc0b2bd6fbb66a
description: Reuse tests from previous flow versions if the scenario still applies to a new version. Align flow tests precisely with each flow version so updates don’t cause incorrect results from other flow versions.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Assign Flow Tests to Specific Flow Versions for More Control

Reuse tests from previous flow versions if the scenario still applies to a new version. Align flow tests precisely with each flow version so updates don’t cause incorrect results from other flow versions.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Performance, Unlimited, and Developer editions.

**Why:** Previously, a flow test applied only to the latest flow version. You deleted previous tests that didn’t apply to the new flow version. For example, you deleted the flow test for flow version 1 after creating the flow test for flow version 2. Starting in Spring ’26, you associate the same test with multiple flow versions. Decide which test scenario is for which flow version. When you save a new flow version, the system automatically includes tests from the source flow version.

**How:** From Flow Builder, open a record-triggered flow and create a flow test. Complete the test details. Then select the flow versions that you want to associate with the test.

The flow test runs for the selected flow versions.

![The New Test window that shows the Select Flow Versions section in Flow Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/automate/260_rn_automate_flow_debug_test_versions_1.png)

#### See Also

- [_Salesforce Help_: Automatically Test Record-Triggered and Data Cloud-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_record_data_cloud_triggered.htm&language=en_US)