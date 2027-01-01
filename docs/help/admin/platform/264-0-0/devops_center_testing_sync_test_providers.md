---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bd1277084f89b81acd912ef80b6dbe07cdb1fda228e2dbfa1b39b7a3fbd71da
title: Sync Test Providers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_testing_sync_test_providers.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_sync_test_providers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9844ef37faf1aa5187e61e976c070a90aebaad1e9f461e85ba71b5a962ce37bd
description: Syncing ensures your pipeline has the latest test data and configurations from your connected test providers. Run a sync whenever test suites are added, removed, or updated in your provider tool.
products:
  - Salesforce Platform
release: "264"
---
# Sync Test Providers

Syncing ensures your pipeline has the latest test data and configurations from your connected test providers. Run a sync whenever test suites are added, removed, or updated in your provider tool.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren't part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8098e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8098e92 ">To sync test providers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8098e92 ">Lifecycle Center Testing Manager</td>

          </tr>
        </tbody>
      </table>

Before syncing, make sure these requirements are met:

- To sync **Salesforce Code Analyzer**: You must be connected to GitHub and have access to the pipeline repository.
- To sync **Apex** or **Flow** test providers: You must be authenticated to all environments in the pipeline.

If these requirements aren't met, errors appear during sync. The error message indicates which connection or authentication is missing.

![Sync Test Provider window showing test providers with test suite counts and last sync details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/devops_center_testing_sync_test_providers.png)

1. From the pipeline view, select the **Tests** tab.
2. Click **Sync Test Provider**.
3. In the Sync Test Provider window, select the test provider you want to sync.
4. Review the **Test Suites** count and **Last Sync Details** to confirm you're syncing the correct provider.
5. Click **Sync**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note It is recommended to schedule regular syncs after your team adds or updates test suites in your provider tool to keep your pipeline assignments accurate.

#### See Also

- [Configure a Test Provider](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_configure_test_provider.htm&release=264.0.0&type=5 "When you configure a test provider, Lifecycle Center Testing automatically syncs your tests and test suites into the Lifecycle Center pipeline stages.")
- [View Logs for Synced Test Providers](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_view_test_provider_sync_logs.htm&release=264.0.0&type=5 "Sync logs give you a record of past sync activity for each test provider, including the number of test suites synced, sync timestamps, and any errors encountered during the process.")