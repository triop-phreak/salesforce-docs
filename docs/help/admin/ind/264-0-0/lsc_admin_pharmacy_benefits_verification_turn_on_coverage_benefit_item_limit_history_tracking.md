---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6f7142d055b476b6ff11721ae250512aa22eff4caeb9d1fff157721dc558a11
title: Enable History Tracking for Coverage Benefit Line Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_turn_on_coverage_benefit_item_limit_history_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_turn_on_coverage_benefit_item_limit_history_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1fcf6630d58ffe3ed8efe074e5db62e528d962272feb2337a15eef74fb6244b
description: To track the historical changes in pharmacy benefit item limits, enable history tracking for the Applied Limit field in the Coverage Benefit Line Item object.
products:
  - Life Sciences
release: "264"
---
# Enable History Tracking for Coverage Benefit Line Item

To track the historical changes in pharmacy benefit item limits, enable history tracking for the Applied Limit field in the Coverage Benefit Line Item object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d156656e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156656e66 ">To enable history tracking:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156656e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Object Manager, enter Coverage Benefit Item Limit, and select it.
2. On the Fields and Relationships tab, select **Set History Tracking**.
3. Select **Applied Limit**, and save your changes.

#### See Also

- [Field History Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_field_history_tracking.htm&type=5&language=en_US)