---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3862544de8d06d3c32b53e696de9bae235b3c066c72c53d5b9067d9db112027
title: Application Lifecycle Management with DevOps Testing and DevOps Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_application_lifecycle_management_with_devops_testing_and_devops_center.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_application_lifecycle_management_with_devops_testing_and_devops_center.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f445efd3bb937cecda1c1cc6de084d5a4c433dd6b9c10c727e1b042253f6b507
description: DevOps Testing works alongside DevOps Center, streamlining release management and ensuring error-free deployments.
products:
  - Salesforce Platform
release: "264"
---
# Application Lifecycle Management with DevOps Testing and DevOps Center

DevOps Testing works alongside DevOps Center, streamlining release management and ensuring error-free deployments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9138e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9138e77 ">To manage application lifecycle management with DevOps Testing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9138e77 ">DevOps Testing Manager OR DevOps Testing User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9138e77 ">To manage application lifecycle management with DevOps Center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9138e77 ">DevOps Center OR DevOps Center Manager OR DevOps Center Release Manager </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note User permissions required for each step can vary.

Before you start, make sure that you completed these steps.

- [Install and configure DevOps Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup.htm&type=5&language=en_US)
    - Set up DevOps Center for GitHub.
    - Create a GitHub project.
    - Build and activate your pipeline.

- [Install DevOps Testing](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup.htm&type=5&language=en_US)

Let’s consider a scenario where you’ve been using Salesforce DevOps Center for application lifecycle management. You’ve experienced the challenges of updating code changes to production and the occasional last-minute fixes due to unexpected bugs. Now, you’re introduced to Salesforce DevOps Testing, a testing platform designed specifically for DevOps Center.

For example, you have a critical code update ready in your development environment. This update must be thoroughly tested and deployed to production. Here’s how you can use DevOps Testing and DevOps Center together to manage your application lifecycle management process.

Let’s begin your application lifecycle management journey.

1. Add Salesforce Code Analyzer v5 as a test provider in DevOps Testing. See [Configure Test Providers for Active DevOps Center Projects](https://help.salesforce.com/s/articleView?id=platform.devops_testing_configure_test_providers_for_active_devops_center_projects.htm&release=264.0.0&type=5 "Install and set up a test provider for your DevOps Center project.").
    1. Sync tests and test suites from Salesforce Code Analyzer v5. Verify sync completion in DevOps Testing. See [Tests and Test Suites](https://help.salesforce.com/s/articleView?id=platform.devops_testing_tests_and_test_suites.htm&release=264.0.0&type=5 "Tests and test suites are the building blocks of your software testing lifecycle. They ensure quality and reliability of your work items. With DevOps Testing, you can easily view and manage your tests and test suites across multiple test providers.").
    2. Go to the Test Suites and Tests tabs, and make sure that all tests and test suites from Code Analyzer v5 are visible.
2. Create quality gate rules in DevOps Testing to define the pass and fail criteria. See [Create a Quality Gate Rule](https://help.salesforce.com/s/articleView?id=platform.devops_testing_create_quality_gate_rules.htm&release=264.0.0&type=5 "Create a quality gate rule based on your testing goals. We recommend establishing criteria that are realistic yet strict enough to maintain quality.").
3. Assign Salesforce Code Analyzer v5 to the Work Item: Review stage of your DevOps Center pipeline. See [DevOps Pipeline Stage Assignments](https://help.salesforce.com/s/articleView?id=platform.devops_testing_pipeline_stage_assignments.htm&release=264.0.0&type=5 "Assign test suites and quality gate rules to your In Progress work items and pipeline stages on the Stage Assignments tab.").
4. Create a work item and commit your changes in DevOps Center. See [Commit Changes to the Source Control Repository](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_commit_changes.htm&release=264.0.0&type=5 "After you decide which changes to include for the work item, commit the changes to the project’s source control repository. When you commit changes, they’re stored in the repository branch that was created when the work item moved to the In Progress stage.")
5. Create a review for the work item in DevOps Center. This action starts the automatic run of the assigned test suites and quality gate rules. See [Run Test Suites Triggered by DevOps Center Events](https://help.salesforce.com/s/articleView?id=platform.devops_testing_run_test_suites_triggered_by_devops_center_events.htm&release=264.0.0&type=5 "Automatic test suite runs streamline the continuous delivery process by minimizing manual intervention. Test suites and quality gate rules assigned to a pipeline stage are automatically run when a create review or promote event occurs in that stage.").
6. Verify your test results.
    1. If all quality gate rules pass, the work item is promoted to the next stage in the pipeline.
    2. If any quality gate rules fail, go to DevOps Testing to identify the root cause of the failure. See [Analyze Test Reports to Identify Failures](https://help.salesforce.com/s/articleView?id=platform.devops_testing_analyze_test_reports_to_identify_failures.htm&release=264.0.0&type=5 "Test reports show you which test suites passed and, more importantly, which ones failed. Use the insights from these reports to proactively address and fix root causes, and improve the quality of your work items.").

#### See Also

- [_Install and Configure DevOps Center_: Assign the DevOps Center Permission Sets](https://help.salesforce.com/s/articleView?id=platform.devops_center_assign_permsets.htm&language=en_US)
- [_Salesforce Code Analyzer Guide_: Salesforce Code Analyzer v5 (Beta)](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/code-analyzer.html)