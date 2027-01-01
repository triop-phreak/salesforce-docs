---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6d105704c74175f01e385c14f696ad28a72698786ab4a7dce377b727d195565
title: Add Test Suites to a Stage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_testing_add_test_suites_to_stage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_add_test_suites_to_stage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31c3f716fbcf06b75be2c9a406f8a696eedf0e509cae2bbd2527c91bac89c11a
description: Assign test suites to a pipeline stage to automate quality checks when a Review Event or Pre-Promotion Event is triggered for that stage.
products:
  - Salesforce Platform
release: "264"
---
# Add Test Suites to a Stage

Assign test suites to a pipeline stage to automate quality checks when a Review Event or Pre-Promotion Event is triggered for that stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren't part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25603e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25603e92 ">To add test suites to a stage:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25603e92 ">Lifecycle Center Testing Manager</td>

          </tr>
        </tbody>
      </table>

Test providers must be configured and synced. See [Configure a Test Provider](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_configure_test_provider.htm&release=264.0.0&type=5 "When you configure a test provider, Lifecycle Center Testing automatically syncs your tests and test suites into the Lifecycle Center pipeline stages.") and [Sync Test Providers](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_sync_test_providers.htm&release=264.0.0&type=5 "Syncing ensures your pipeline has the latest test data and configurations from your connected test providers. Run a sync whenever test suites are added, removed, or updated in your provider tool.").

![Add Test Suites window showing test suites with test provider and environment columns, with a test suite selected for assignment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/devops_center_testing_add_test_suites_to_stage.png)

1. From the pipeline view, select the **Tests** tab.
2. On the stage card where you want to add test suites, click **Add**.
3. In the Add Test Suites window, select the checkbox for each test suite you want to assign.
4. Click **Add**.

The selected test suites now appear on the stage card and will run automatically when the stage's Review Event or Pre-Promotion Event is triggered.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note Assign test suites from multiple providers to the same stage to build layered coverage — for example, Apex Unit Testing for code logic and Code Analyzer v5 for security scanning.

#### See Also

- [Unassign Test Suites from a Stage](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_remove_test_suites_from_stage.htm&release=264.0.0&type=5 "Unassign a test suite from a stage when it's no longer relevant or when you need to streamline testing for a faster deployment. Removing an assignment does not delete the test suite — it remains available to reassign at any time.")
- [View Test Suite Group Execution](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_view_test_suite_group_execution.htm&release=264.0.0&type=5 "Monitor the live status and results of all test suites running as a group during a review or promotion event.")