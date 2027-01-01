---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a21d454c0064f10c0b2d1b98f2b5744a3327a258afc226b7c578581d052fbfb
title: Test Providers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_testing_test_providers.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_test_providers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c53b2abe2da93283a73566989450de4c41957321ffa93b6e45400d12f5c3601f
description: Selecting the right test provider depends on your testing needs, the maturity of your Salesforce org, and the types of changes moving through your pipeline. You can configure multiple providers and assign different test suites to different pipeline stages — so the right tests run at the right time.
products:
  - Salesforce Platform
release: "264"
---
# Test Providers

Selecting the right test provider depends on your testing needs, the maturity of your Salesforce org, and the types of changes moving through your pipeline. You can configure multiple providers and assign different test suites to different pipeline stages — so the right tests run at the right time.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:18.181818181818183%">
        <col style="width:27.27272727272727%">
        <col style="width:54.54545454545454%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18429e38">Provider Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18429e41">Examples</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18429e44">Best For</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Provider Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d18429e38 ">Native Salesforce</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e41 ">Apex Unit Testing</td>

          <td data-label="Best For" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e44 ">Validating Apex classes, triggers, and automation logic with unit tests. Best
            for orgs that already write Apex tests as part of their development standards and
            want to enforce code coverage requirements automatically at every pipeline
            stage.</td>

        </tr>
        <tr class="">
          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e41 ">Flow Tests</td>

          <td data-label="Best For" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e44 ">Testing declarative automation built with Flows, ensuring business logic
            behaves as expected before changes are promoted. Best for orgs with complex
            Flow-based processes where regressions can directly impact end-user
            workflows.</td>

        </tr>
        <tr class="">
          <td data-label="Provider Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e38 ">Security and Quality</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e41 ">Salesforce Code Analyzer v5.0</td>

          <td data-label="Best For" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e44 ">Identifying security vulnerabilities and code quality violations early — before
            they reach Integration or Staging. Enforces coding standards across your team
            automatically. See <a href="https://help.salesforce.com/s/articleView?id=platform.devops_testing_optional_setup_tasks_to_integrate_code_analyzer_v5_as_test_provider.htm&amp;release=264.0.0&amp;type=5" title="Make sure that your code adheres to best practices, and identify issues early in the development process with Salesforce Code Analyzer v5. To add Code Analyzer v5 as a test provider, follow these steps.">Setup Tasks to Integrate Code Analyzer v5 as Test
              Provider</a>.</td>

        </tr>

      </tbody>
    </table>

Considerations for choosing a Test Provider:

- Start with what you have. If your org already has Apex test classes, Apex Unit Testing is the fastest provider to configure and delivers immediate value.
- Layer in security scanning early. Code Analyzer v5.0 works best when assigned to the Development stage — catching issues at the review stage costs far less than catching them at Staging or Production.
- Combine multiple providers. Assign different providers to different stages — for example, Apex Unit Testing at Development and Code Analyzer at Integration — to build layered quality enforcement across your pipeline.

1. **[Configure a Test Provider](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_configure_test_provider.htm&release=264.0.0&type=5)**  
    When you configure a test provider, Lifecycle Center Testing automatically syncs your tests and test suites into the Lifecycle Center pipeline stages.
2. **[Sync Test Providers](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_sync_test_providers.htm&release=264.0.0&type=5)**  
    Syncing ensures your pipeline has the latest test data and configurations from your connected test providers. Run a sync whenever test suites are added, removed, or updated in your provider tool.
3. **[View Logs for Synced Test Providers](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_view_test_provider_sync_logs.htm&release=264.0.0&type=5)**  
    Sync logs give you a record of past sync activity for each test provider, including the number of test suites synced, sync timestamps, and any errors encountered during the process.

#### See Also

- [Configure a Test Provider](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_configure_test_provider.htm&release=264.0.0&type=5 "When you configure a test provider, Lifecycle Center Testing automatically syncs your tests and test suites into the Lifecycle Center pipeline stages.")
- [Sync Test Providers](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_sync_test_providers.htm&release=264.0.0&type=5 "Syncing ensures your pipeline has the latest test data and configurations from your connected test providers. Run a sync whenever test suites are added, removed, or updated in your provider tool.")
- [View Logs for Synced Test Providers](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_view_test_provider_sync_logs.htm&release=264.0.0&type=5 "Sync logs give you a record of past sync activity for each test provider, including the number of test suites synced, sync timestamps, and any errors encountered during the process.")