---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87f6927316a78117244502c5fde2e9e0cc2567fe155dbebecc2ef729057d4fb7
title: Unrelated Measurements in Data Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_anlyz_reports_data_unrelated.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_anlyz_reports_data_unrelated.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9db726da34e79bc2a18af4c5f19f84e86f24e4d80aa89409c89dc32d63d5505
description: When you query entities from different data types with different measurements that are unlinked in the platform, unrelated measurements appear in your report. For example, a report pulling Ads data— Impressions and a measurement that isn’t in the Ads data type—visits, results in unrelated measurements in your report.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Unrelated Measurements in Data Reports

When you query entities from different data types with different measurements that are unlinked in the platform, unrelated measurements appear in your report. For example, a report pulling Ads data— Impressions and a measurement that isn’t in the Ads data type—visits, results in unrelated measurements in your report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56918e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56918e38 ">To create and manage data reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56918e38 ">Admin or Power User</td>

          </tr>
        </tbody>
      </table>

There are two ways to show unrelated measurement data in your report:

- Show unrelated measurements on default entity—shows the unrelated measurements’ total values in a default entity of the dimension.
    
    ![unrelated measurements on default entity](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/analyze/anlyz_unrelated_1.png)
- Duplicate unrelated measurements across rows—shows the unrelated measurements’ total values in each row of the report.
    
    ![duplicate unrelated measurements across rows](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/analyze/anlyz_unrelated_2.png)

1. On the **Analyze & Act** tab, in the left menu, select **Reports**.
2. Select the report, and click edit.
3. Scroll down, and expand **Advanced Sheet "Sheet 1" Settings**.
4. Select the display methods from the **Unrelated Measurement** dropdown.
5. Save your report.