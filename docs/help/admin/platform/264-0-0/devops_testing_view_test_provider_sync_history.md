---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f47b17969a2fdeb53e05e3555e84f6d073561ddcaab52f4e69b8659cf6c4e9f
title: Test Provider Sync History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_view_test_provider_sync_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_view_test_provider_sync_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab75a8ec2cf0cb632d5c663f5918c86afe8ec42d37bd977a8a7856fd2073f5dc
description: See the outcome and details of your test provider sync process in a single, unified summary. It provides the sync status, timestamps, and reasons for any sync failures. Use this information for auditing and troubleshooting issues.
products:
  - Salesforce Platform
release: "264"
---
# Test Provider Sync History

See the outcome and details of your test provider sync process in a single, unified summary. It provides the sync status, timestamps, and reasons for any sync failures. Use this information for auditing and troubleshooting issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Summary of test provider sync history](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/devops_testing_sync_history.png)

Each time the test providers are synced, the details are tracked and logged in the Test Provider Sync Histories tab. If the sync fails, the tab provides a short summary of the cause. You can analyze the error details to quickly identify and address any issues, and then attempt to resync.