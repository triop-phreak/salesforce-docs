---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bfcd87191fb3d690ba5a365eea2f55e19cc7c88fa8b00af4b2d05143da7f8c5
title: View Logs for Synced Test Providers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_testing_view_test_provider_sync_logs.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_view_test_provider_sync_logs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 303eff32f0af0c4b88fb59cff964e91d0b443ca64e4d303d831ce010c56a71de
description: Sync logs give you a record of past sync activity for each test provider, including the number of test suites synced, sync timestamps, and any errors encountered during the process.
products:
  - Salesforce Platform
release: "264"
---
# View Logs for Synced Test Providers

Sync logs give you a record of past sync activity for each test provider, including the number of test suites synced, sync timestamps, and any errors encountered during the process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren't part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12981e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12981e92 ">To view logs for synced test providers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12981e92 ">Lifecycle Center Testing Manager OR Lifecycle Center User OR Lifecycle Center Deployment
              Manager</td>

          </tr>
        </tbody>
      </table>

![Last Synced On view showing test providers with last sync timestamps and a View link for sync logs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/devops_center_testing_view_test_provider_sync_logs.png)

1. From the pipeline view, select the **Tests** tab.
2. Click **View Logs** under **Last Sync**.
3. In the **Last Synced On** window, click **View** for the test provider whose logs you want to review.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note If a sync fails, verify that the test provider is still connected and that no changes to the provider's managed package or credentials have occurred since the last successful sync.

#### See Also

- [Configure a Test Provider](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_configure_test_provider.htm&release=264.0.0&type=5 "When you configure a test provider, Lifecycle Center Testing automatically syncs your tests and test suites into the Lifecycle Center pipeline stages.")
- [Sync Test Providers](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_sync_test_providers.htm&release=264.0.0&type=5 "Syncing ensures your pipeline has the latest test data and configurations from your connected test providers. Run a sync whenever test suites are added, removed, or updated in your provider tool.")