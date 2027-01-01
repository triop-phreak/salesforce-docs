---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 951773bfc06eeaf5bd06dbf00175ead17409ade72c1362e28f30e493da1fa277
title: Review Data Health and Fix Violations in Data Guardian (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_data_guardian_fix_violations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_data_guardian_fix_violations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63964c9431923d48e3014b745a5d99d16011afa392a7d3c09657a1da7083ef5c
description: Review naming violations in the Data Health tab after your rulesets run. Select the issues that you want Agentforce to fix, and then confirm the corrections.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Review Data Health and Fix Violations in Data Guardian (Beta)

Review naming violations in the Data Health tab after your rulesets run. Select the issues that you want Agentforce to fix, and then confirm the corrections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13954e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13954e66 ">To review data health and fix violations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13954e66 ">Marketing Intelligence Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_note.png)

Note Data Guardian Agent is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

1. In **Data Guardian**, select the **Data Health** tab.
2. Review the data health score and the **Violations** table.
    
    Each row shows the issue, the rule it violated, the suggested fix, and a confidence score from 0 to 100 for AI-generated fixes.
3. (Optional) Filter the violations.
    
    1. **Source Dimension**: Show only violations for a specific field, such as Campaign Name.
    2. **Confidence**: Enter a numeric value from 0 to 100 to filter violations by confidence score. For example, filter for scores greater than 80 to focus on higher-confidence fixes.
4. Select the violations that you want to fix, and then click **Fix with Agentforce**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_note.png)
    
    Note **Fix with Agentforce** can update Google Ads and Meta Ads Campaign Name values. For other sources or dimensions, apply the suggested fixes in the source platform.
5. Review the proposed corrections.
    
    Data Guardian groups changes by platform and shows the current value and the expected value. You can edit a value before you confirm.
6. For Google Ads and Meta Ads campaign names, deselect corrections you don't want to apply, and then click **Confirm**. For other sources, apply the suggested fixes in that platform.
    
    Confirmed corrections are sent to Google Ads and Meta Ads. They appear in Marketing Intelligence after Google Ads and Meta Ads update, and the data pipeline refreshes. To see the update sooner, reprocess the pipeline after the change is available on the ad platform.
    
    The violation stays in the table until both of these steps are complete:
    
    - New data that includes the corrected value is retrieved from the provider.
    - Data Guardian runs again and validates the updated data.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_important.png)
    
    Important
    
    If a campaign doesn't send new metric data, such as impressions or clicks, Marketing Intelligence doesn't receive the updated campaign name. The violation can stay in the table even though the name was corrected at the source. To bring in the updated name, reprocess the pipeline for a date range when that campaign had activity.
7. To track the fix, select the **Activity Log** tab.
    
    Review the fixes that were applied, their statuses, and the marketing sources they affected.