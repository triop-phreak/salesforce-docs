---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc3522c53ff4c964fa1fec7ceb32d074d19a7be3008b187f96f3131e834fd40c
title: Integrate Test Providers for Unified Testing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_integrate_test_providers_for_unified_testing.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_integrate_test_providers_for_unified_testing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a76872ab207f421635b7a6d00bc2c41f0d54d7e28e0736e982ce8321356ce39
description: Centralize your test management, even when your test assets are in other testing tools and platforms. On the Test Providers tab, you can integrate both Salesforce testing tools and partner test providers. After you configure the test providers, manage and run test suites directly from DevOps Testing.
products:
  - Salesforce Platform
release: "264"
---
# Integrate Test Providers for Unified Testing

Centralize your test management, even when your test assets are in other testing tools and platforms. On the Test Providers tab, you can integrate both Salesforce testing tools and partner test providers. After you configure the test providers, manage and run test suites directly from DevOps Testing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Summary of DevOps Testing test providers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/devops_testing_test_providers.png)

If you use multiple test providers and tools as part of your testing strategy, you can consolidate and run them automatically with DevOps Testing. In addition to Salesforce testing tools, you can find partner test providers on AppExchange. AppExchange makes it easy to discover new test providers within the Salesforce ecosystem that fit your testing needs.

DevOps Testing integrates with multiple Salesforce and partner test providers. After installing the DevOps Testing package, you can install the partner test provider package in your Salesforce org.

DevOps Testing integrates with these partner test providers and tools:

- Copado Robotic Testing
- Provar Automation
- QualityClouds

DevOps Testing also supports test providers from Salesforce, such as Agentforce Testing Center, Apex Unit Testing, Code Analyzer v5, Flow Testing, and Scale Test.

You can check the availability of test providers as you add them. Their status indicates whether they are available, unavailable, already installed, or if a license is required.

The requirements for the Salesforce testing tools are listed in the table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d4914e105">Test Provider</th>
        <th class="slds-cell-wrap" scope="col" id="d4914e108">Testing Type</th>
        <th class="slds-cell-wrap" scope="col" id="d4914e111">Notes</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Test Provider" headers="d4914e105">Agentforce Testing Center</td>
        <td class="slds-cell-wrap" data-label="Testing Type" headers="d4914e108">Agent testing</td>
        <td class="slds-cell-wrap" data-label="Notes" headers="d4914e111">
          <ul>
            <li>See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_testing_center.htm&amp;language=en_US" target="_blank">Agentforce Testing Center</a>. </li>

            <li>Review Testing API considerations before using Agentforce Testing Center. See <a href="https://developer.salesforce.com/docs/einstein/genai/guide/testing-api-considerations.html" target="_blank">Considerations for the Testing API</a>.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Test Provider" headers="d4914e105">Apex Unit Testing</td>
        <td class="slds-cell-wrap" data-label="Testing Type" headers="d4914e108">Unit testing for Apex classes and triggers</td>
        <td class="slds-cell-wrap" data-label="Notes" headers="d4914e111">See <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing.htm" target="_blank">Testing Apex</a>.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Test Provider" headers="d4914e105">Flow Testing</td>
        <td class="slds-cell-wrap" data-label="Testing Type" headers="d4914e108">Flow tests</td>
        <td class="slds-cell-wrap" data-label="Notes" headers="d4914e111">See <a href="https://help.salesforce.com/s/articleView?id=platform.flow_concepts_testing.htm&amp;language=en_US" target="_blank">Testing Your Flow Before Activation</a>.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Test Provider" headers="d4914e105">Salesforce Code Analyzer v5</td>
        <td class="slds-cell-wrap" data-label="Testing Type" headers="d4914e108">Code analysis</td>
        <td class="slds-cell-wrap" data-label="Notes" headers="d4914e111">
          <a name="devops_testing_integrate_test_providers_for_unified_testing__ul_usj_shs_52c"><!-- --></a>
          <ul id="devops_testing_integrate_test_providers_for_unified_testing__ul_usj_shs_52c">
            <li>Free</li>

            <li>Requires additional configuration. See <a href="https://help.salesforce.com/s/articleView?id=platform.devops_testing_optional_setup_tasks_to_integrate_code_analyzer_v5_as_test_provider.htm&amp;release=264.0.0&amp;type=5" title="Make sure that your code adheres to best practices, and identify issues early in the development process with Salesforce Code Analyzer v5. To add Code Analyzer v5 as a test provider, follow these steps.">Optional Setup Tasks to Integrate Code Analyzer v5 as Test Provider</a>. </li>

            <li>When you sync or run Code Analyzer v5 test suites manually without authenticating
              your source repository with DevOps Center, the test suite run or sync fails. We
              recommend that you connect your GitHub account through DevOps Center before syncing or
              running test suites.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Test Provider" headers="d4914e105">Scale Test</td>
        <td class="slds-cell-wrap" data-label="Testing Type" headers="d4914e108">Performance testing</td>
        <td class="slds-cell-wrap" data-label="Notes" headers="d4914e111"><a name="devops_testing_integrate_test_providers_for_unified_testing__ul_dgj_whs_52c"><!-- --></a>
          <ul id="devops_testing_integrate_test_providers_for_unified_testing__ul_dgj_whs_52c">
            <li>We currently support only lightweight Scale Test integration. With this integration,
              you can access Scale Test directly from DevOps Center. To get access, contact your
              customer success representative or account executive. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.scale_test_overview.htm&amp;&amp;language=en_US" target="_blank">Scale Test</a>. </li>

            <li>Add Scale Test as a test provider in DevOps Testing. </li>

            <li>After configuration, the Scale Test <span style="vertical-align:text-bottom;display:inline-block;"><img style="height:20px;width:20px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/devops_scale_test_icon.png" alt="Scale Test"></span> icon appears in the DevOps Center pipeline stages for environments with a
              Scale Test license. This icon provides direct access to the Scale Test setup for each
              environment. </li>

            <li>Select <strong class="uicontrol">Manage Scale Tests</strong> from the dropdown to go to the Test
              Scheduler page in Setup.</li>

            <li>Select <strong class="uicontrol">View Scale Test Runs</strong> from the dropdown to go to the
              Test Execution page in Setup.</li>

          </ul>
          Facing issues? See <a href="https://help.salesforce.com/s/articleView?id=platform.troubleshoot_devops_testing_issues.htm&amp;release=264.0.0&amp;type=5" title="Here are some tips on troubleshooting common issues encountered while using DevOps Testing. If needed, get help from your test manager or Salesforce system administrator to resolve these issues.">Troubleshoot DevOps Testing Issues</a>.
        </td>
      </tr>
    </tbody></table>

- **[Test Provider Limitations](https://help.salesforce.com/s/articleView?id=platform.devops_testing_provider_limitations.htm&release=264.0.0&type=5)**  
    Before you integrate test providers with DevOps Testing, review these limitations and behaviors.
- **[Configure Test Providers for Active DevOps Center Projects](https://help.salesforce.com/s/articleView?id=platform.devops_testing_configure_test_providers_for_active_devops_center_projects.htm&release=264.0.0&type=5)**  
    Install and set up a test provider for your DevOps Center project.