---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84339155079c866f2f45c52feaefec058154c677b318e2aa3a066cd4cba08cf1
title: Get to Know the DevOps Testing UI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_get_to_know_devops_testing_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_get_to_know_devops_testing_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43d96d7095384a101e4c270cf68b70522e6e0478d062ccc7b5915708e846f35a
description: If you’re new to DevOps Testing, here’s a quick overview of the UI and what you can achieve on each tab.
products:
  - Salesforce Platform
release: "264"
---
# Get to Know the DevOps Testing UI

If you’re new to DevOps Testing, here’s a quick overview of the UI and what you can achieve on each tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Overview of the DevOps Center UI tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/devops_testing_intro_to_ui.png)

- Test Providers (1): View and manage your test providers. We recommend starting here and adding an available test provider.
- Test Suites (2): View and manage your test suites. Here, you can easily create and run test suites.
- Tests (3): View all your tests on a single page. Modify test severity, and mark them as essential for test suite runs.
- Stage Assignment (4): Assign test suites and quality gate rules to your DevOps Center pipeline stages.
- Test Execution Groups (5): View the outcomes of your test suite runs. If your quality gate rules fail, reevaluate them.
- Test Suite Executions (6): View the outcomes of your individual test suite runs.
- Test Executions (7): View detailed analysis of your test runs. See which tests passed and which ones failed.
- Quality Gate Rules (8): Create quality gate rules to prevent low-quality work items from moving through your pipeline stages.
- Test Provider Sync Histories (9): View the details of how your test provider sync performed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note If you're using a localized version of DevOps Testing and notice a small amount of user interface text in English, we're actively working to improve your experience and plan to address it in a future release.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_important.png)

Important We recommend that you don’t edit any fields on any tabs, even if they are editable. Changing field values causes unexpected product outcomes. Users with the DevOps Testing Manager permission set can only edit the **Severity** and **Essential** fields in the Tests tab.