---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b740c3efbc3ba4ae9cb5942e1ac83079bd62f664311b861c410ac8486a5f34b
title: Configure a Test Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_testing_configure_test_provider.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_configure_test_provider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94b17e8d14827cf5c60685a9f87af3014585a904c0118ea2f40c77a59cb60925
description: When you configure a test provider, Lifecycle Center Testing automatically syncs your tests and test suites into the Lifecycle Center pipeline stages.
products:
  - Salesforce Platform
release: "264"
---
# Configure a Test Provider

When you configure a test provider, Lifecycle Center Testing automatically syncs your tests and test suites into the Lifecycle Center pipeline stages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren't part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11369e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11369e92 ">To configure a test provider:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11369e92 ">Lifecycle Center Testing Manager</td>

          </tr>
        </tbody>
      </table>

If your team already uses a third-party testing solution, you can bring it directly into Lifecycle Center Testing. Reach out to your test provider to enroll their solution with Salesforce Lifecycle Center Testing and make it available as a configurable test provider in your pipeline. To use a third-party test provider, make sure that the solution package is available in your org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note Before syncing, make sure these requirements are met:

- To sync **Salesforce Code Analyzer v5.0**: You must be connected to GitHub and have access to the pipeline repository.
- To sync **Apex** or **Flow** test providers: You must be authenticated to all environments in the pipeline.

If these requirements aren't met, errors appear during sync. The error message indicates which connection or authentication is missing.

![Configure Test Provider window showing available test providers including Code Analyzer, Flow Tests, and Apex Unit Tests](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/devops_center_testing_configure_test_provider.png)

1. From the **Pipelines** tab, click **Tests**.
2. Click **Configure Test Provider**.
3. In the Configure Test Provider window, select the test provider for your org.
4. On the provider's card, click **Configure**.
5. Follow the on-screen prompts to complete the provider configuration.
6. To update the pipeline after adding more test suites to your provider, click **Sync Test Provider**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note After configuration, test suites from the provider are automatically synced and available for assignment to pipeline stages. If new test suites are added later in the provider tool, use **Sync Test Providers** to pull in the latest updates.

#### See Also

- [Sync Test Providers](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_sync_test_providers.htm&release=264.0.0&type=5 "Syncing ensures your pipeline has the latest test data and configurations from your connected test providers. Run a sync whenever test suites are added, removed, or updated in your provider tool.")
- [View Logs for Synced Test Providers](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_view_test_provider_sync_logs.htm&release=264.0.0&type=5 "Sync logs give you a record of past sync activity for each test provider, including the number of test suites synced, sync timestamps, and any errors encountered during the process.")