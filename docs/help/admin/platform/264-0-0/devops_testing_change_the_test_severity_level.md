---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 026d2b5719dd700c26c8d28b130dab360c44cff23f0d11b6235ec2c7f6eac4d0
title: Change the Test Severity Level
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_change_the_test_severity_level.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_change_the_test_severity_level.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 305c09f5593781b0081380bebe97ed542ece1ca6dc96e7e7a1b35fe8a19febad
description: From the Tests tab, you can change the severity level of tests. Severity levels prioritize failing tests based on their potential impact. DevOps Testing evaluates the quality gate rules according to these severity levels. When creating a quality gate rule, you can set severity-level threshold criteria. If a test with a severity equal to or higher than the threshold fails, the quality gate rule also fails.
products:
  - Salesforce Platform
release: "264"
---
# Change the Test Severity Level

From the Tests tab, you can change the severity level of tests. Severity levels prioritize failing tests based on their potential impact. DevOps Testing evaluates the quality gate rules according to these severity levels. When creating a quality gate rule, you can set severity-level threshold criteria. If a test with a severity equal to or higher than the threshold fails, the quality gate rule also fails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36523e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36523e77 ">To update test severity:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36523e77 ">DevOps Testing Manager</td>

          </tr>
        </tbody>
      </table>

These are the severity levels defined in DevOps Testing.

- 1 - Critical
- 2 - High
- 3 - Medium
- 4 - Low
- 5 - Info

1. Go to the Tests tab and select the test for which you want to change the severity level.
2. In the Severity column, click ![Edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/DevOps_Testing_Edit_Icon.png).
3. Change the severity level to meet your needs.