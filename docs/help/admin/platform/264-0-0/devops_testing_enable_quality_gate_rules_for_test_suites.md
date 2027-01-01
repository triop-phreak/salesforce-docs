---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d439e8851b93b5692e2878124b948608600c21e115a925affc87bbcfa5546164
title: Enable or Disable Quality Gate Rules for Test Suites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_enable_quality_gate_rules_for_test_suites.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_enable_quality_gate_rules_for_test_suites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 539788b15ad1f2540b27bb061f7c21442997470b07bbb46c70396330e32adcb1
description: Enable or disable quality gate rules after they’re assigned to test suites. While we recommend that you do not disable your quality gate rules, you can temporarily disable them if tests are inconsistent or to speed up deployment. After disabling, reevaluate quality gate rules to promote the changes.
products:
  - Salesforce Platform
release: "264"
---
# Enable or Disable Quality Gate Rules for Test Suites

Enable or disable quality gate rules after they’re assigned to test suites. While we recommend that you do not disable your quality gate rules, you can temporarily disable them if tests are inconsistent or to speed up deployment. After disabling, reevaluate quality gate rules to promote the changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29985e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29985e77 ">To enable or disable quality gate rules for test suites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29985e77 ">DevOps Testing Manager</td>

          </tr>
        </tbody>
      </table>

1. Go to the Stage Assignments tab.
2. For the pipeline stage record, click **View**.
3. Click **Assign Quality Gate Rules**.
4. To enable or disable a quality gate rule for specific test suites:
    1. In the Enable Quality Gate Rule column, click ![Edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/DevOps_Testing_Edit_Icon.png).
    2. To enable a quality gate rule, select the **Enable Quality Gate Rule** checkbox.
    3. To disable a quality gate rule, deselect the **Enable Quality Gate Rule** checkbox.
    4. Click **Apply**.
    5. Save your work.
5. To enable or disable a quality gate rule for all test suites:
    1. Go to the quality gate rules record page.
    2. Click the dropdown arrow next to the **Edit** button.
    3. To enable a quality gate rule for all test suites, select **Activate All Assignments**.
    4. To disable a quality gate rule for all test suites, select **Deactivate All Assignments**.
    5. Click **Confirm**.