---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 329cf9231f26333b05c0d07898f4d86d0da5663014e19d67bbde00cbd808b262
title: View the Usage of Survey Responses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_view_survey_responses_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_view_survey_responses_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca958c99e5e7773899d4c587e9fe2236587b6238fa4ba1817442bd6724c09eee
description: See your survey response usage in the Usage-based Entitlements list.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# View the Usage of Survey Responses

See your survey response usage in the Usage-based Entitlements list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24409e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24409e73 ">To view survey response usage:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24409e73 "> System Administrator profile</td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Company Information, and then select **Company Information**.
2. In the Usage-based Entitlements related list, in the Resource column, look for Maximum survey responses allowed for an org.
    
    The Allowance column shows the total number of survey responses that are allowed for all contracts up to the current date, including 300 free survey responses for each contract. The Allowance value isn’t reset when a contract is renewed.
    
    The Amount Used column shows the number of completed survey responses that have been used by your org up to the current date. The Amount Used value isn’t reset when a contract is renewed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note Unused survey response entitlement isn't carried over when a contract is renewed.