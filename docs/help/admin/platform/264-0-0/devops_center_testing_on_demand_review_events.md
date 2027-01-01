---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0d36e96b6997cdccea5e31625d70df3f980f8b156b15420091d5613bf6a7f73
title: On-Demand Testing for Review Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_testing_on_demand_review_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_on_demand_review_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47808c37778d2ab37bbe30d45f83bf53c67c3b6ccdfe90aa7a57ebc8258c31e3
description: Manually trigger a test run for a review event when automated testing has failed or when you need to verify test results before attempting a promotion.
products:
  - Salesforce Platform
release: "264"
---
# On-Demand Testing for Review Events

Manually trigger a test run for a review event when automated testing has failed or when you need to verify test results before attempting a promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren't part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37381e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37381e92 ">To run on-demand testing for review events:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37381e92 ">Lifecycle Center Testing Manager OR Lifecycle Center User OR Lifecycle Center Deployment
              Manager</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that:

- The work item is in **In Review** status.
- Test suites are assigned to the Development stage. See [Add Test Suites to a Stage](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_add_test_suites_to_stage.htm&release=264.0.0&type=5 "Assign test suites to a pipeline stage to automate quality checks when a Review Event or Pre-Promotion Event is triggered for that stage.").

If automated testing doesn't start or fails during a Review Event, you can run tests manually to validate your work item before the promotion process begins. Manual test execution gives developers a way to meet quality gate requirements and unblock a work item without waiting for the next automated trigger.

Run tests manually for a Review Event in these situations:

- Automated testing didn't start due to a system or configuration error.
- The test run completed but failed, and you've resolved the underlying issue and want to rerun without committing new code.
- You need to validate a work item that is currently in **In Review** status before it can move forward.

![Work Item view showing the Run Tests button in the top-right corner, with the work item currently In Review status and all assigned tests complete](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/devops_center_testing_on_demand_review_events.png)

1. From the Lifecycle Center navigation menu, select the **Work Items** tab.
2. Click the work item that is currently in **In Review** status.
3. In the work item view, click **Run Tests** to execute the assigned test suites.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note Manual test execution runs the same test suites assigned to the Development stage as the automated Review Event. Resolving quality gate failures before promotion keeps your pipeline moving without compromising your release standards.

#### See Also

- [View Test Details for Review Events](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_view_test_details_review_events.htm&release=264.0.0&type=5 "Review the test results generated by a shift-left test run to identify failures and assess the quality of changes before promotion.")