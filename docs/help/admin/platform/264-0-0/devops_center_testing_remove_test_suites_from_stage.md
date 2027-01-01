---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95fd0ddf395cd16e8a04c7c2c126aa4c2a1c8a8958d56c7a03f13be712a13706
title: Unassign Test Suites from a Stage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_testing_remove_test_suites_from_stage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_remove_test_suites_from_stage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39fff4a2626c8fbb0d4bd202979efc665571fb676bedbe5963f7bc3d6d38ff5a
description: Unassign a test suite from a stage when it's no longer relevant or when you need to streamline testing for a faster deployment. Removing an assignment does not delete the test suite — it remains available to reassign at any time.
products:
  - Salesforce Platform
release: "264"
---
# Unassign Test Suites from a Stage

Unassign a test suite from a stage when it's no longer relevant or when you need to streamline testing for a faster deployment. Removing an assignment does not delete the test suite — it remains available to reassign at any time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren't part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23935e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23935e92 ">To unassign test suites from a stage:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23935e92 ">Lifecycle Center Testing Manager</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note Remove suite assignments with caution. Removing a suite that enforces a quality gate can reduce your pipeline's quality coverage and may allow substandard changes to advance through the stage.

1. From the pipeline view, select the **Tests** tab.
2. On the stage card, locate the test suite you want to remove.
3. From the dropdown next to the test suite, click **Unassign**.

The test suite is removed from the stage and will no longer run during that stage's events.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note After removing test suites in your test provider tool, click **Sync Test Providers** to ensure your pipeline assignments stay accurate and up to date.

#### See Also

- [Add Test Suites to a Stage](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_add_test_suites_to_stage.htm&release=264.0.0&type=5 "Assign test suites to a pipeline stage to automate quality checks when a Review Event or Pre-Promotion Event is triggered for that stage.")
- [View Test Suite Group Execution](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_view_test_suite_group_execution.htm&release=264.0.0&type=5 "Monitor the live status and results of all test suites running as a group during a review or promotion event.")