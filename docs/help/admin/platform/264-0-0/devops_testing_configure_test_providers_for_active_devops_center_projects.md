---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0c530abb1f6157e9d2a878aa4ff6bde8a3de7b3b377c9209c8fc6ae26d4e37e
title: Configure Test Providers for Active DevOps Center Projects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_configure_test_providers_for_active_devops_center_projects.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_configure_test_providers_for_active_devops_center_projects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47129f43521a74bb2a27320e187c2435bff48d1cd0dca3ab1fdffbb5368b4a8d
description: Install and set up a test provider for your DevOps Center project.
products:
  - Salesforce Platform
release: "264"
---
# Configure Test Providers for Active DevOps Center Projects

Install and set up a test provider for your DevOps Center project.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20104e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20104e77 ">To configure test providers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20104e77 ">DevOps Testing Manager</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note DevOps Testing syncs up to 10 projects at a time.

1. If you’re using a partner test provider, install the managed package from AppExchange.
2. Go to DevOps Testing and select the **Test Providers** tab.
3. Click **New** and select the project that you want to add the test provider to.
4. Click **Next** and select an available test provider.
5. Continue the configuration process. Click **Next** or **Save** based on your test provider.
    
    If the test provider requires additional details, you’re redirected to their setup page. Provide the required information and complete the setup.

After the setup process completes, your tests and test suites are synced automatically. You can view the records on the Tests and Test Suites tabs. If a sync is in progress, wait for it to finish before starting another sync process.