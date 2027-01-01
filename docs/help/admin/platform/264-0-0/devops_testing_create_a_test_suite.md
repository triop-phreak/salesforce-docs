---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b43964a7d1e0d9b1c7bf18f3bf46fc6a44b88aa3f07b1b6a51e88bff7c41a80b
title: Create a Test Suite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_create_a_test_suite.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_create_a_test_suite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a181082f21407d58cbee12fa091e78818a29d9730957700efaa0f8881acc84ca
description: You can create new test suites directly from within DevOps Testing if your test provider supports it. After creating a new test suite, you can start a manual sync to make sure it's synced with your test provider.
products:
  - Salesforce Platform
release: "264"
---
# Create a Test Suite

You can create new test suites directly from within DevOps Testing if your test provider supports it. After creating a new test suite, you can start a manual sync to make sure it's synced with your test provider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20787e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20787e78 ">To create test suites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20787e78 ">DevOps Testing Manager</td>

          </tr>
        </tbody>
      </table>

Before you start, configure your test provider. See [Configure Test Providers for Active DevOps Center Projects](https://help.salesforce.com/s/articleView?id=platform.devops_testing_configure_test_providers_for_active_devops_center_projects.htm&release=264.0.0&type=5 "Install and set up a test provider for your DevOps Center project.").

1. Go to the Test Suites tab, and then click **New**.
2. Select a test provider.
    
    DevOps Testing displays only test providers that support creating test suites from DevOps Testing.
3. Click **Next**.
4. Select the project for which you want to create a test suite.
    
    DevOps Testing displays only projects that use the selected test provider.
5. Click **Next**.
    
    You’re redirected to the test provider.
6. Enter the test suite details and finish creating it in the test provider.
7. Open DevOps Testing and go to the Test Providers tab.
8. Go to the test provider record page, and then click **Sync**.
    
    DevOps Testing lists the DevOps Center projects that are available for sync.
9. Select the projects, and then click **Sync**.