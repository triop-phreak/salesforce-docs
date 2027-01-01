---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b72fc01c6ea49e3eda1c2222b260d461164710607e793bd31cae4ab18d36b13
title: Monitor Marketing Cloud Intelligence Database Row Usage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_manage_monitor_rows.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_manage_monitor_rows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc4c22b300273dc0044d849875d1830e3af4a6d4239cf6ce3d14a0b63fcbd638
description: You can view your overall and current row usage at the account and workspace levels. Row usage is refreshed every hour.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Monitor Marketing Cloud Intelligence Database Row Usage

You can view your overall and current row usage at the account and workspace levels. Row usage is refreshed every hour.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d14625e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d14625e38 ">To monitor row usage</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14625e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. To the right of the navigation bar, click the dropdown arrow, and click the **Account Settings** gear icon.
2. In the account menu, select **Data Rows Usage**.
3. View live row usage, and a breakdown of workspaces by row usage.

These system measurements reflect the total row count of a data stream in a workspace:

- Data Stream Job Source Rows—Represents the number of rows in the original files. This number is close to the true number when there’s no Media Transparency Center or data load rules in the workspace.
- Data Stream Job Added Rows—The number of added rows for each job the data executed.
- Data Stream Effective Total Rows— This measurement reflects the actual number of rows the data stream holds for the specified date range. Row count is broken down by Data Date with Media Transparency and factors included.
- Data Stream Total Rows — Row count is broken down by Data Date without any factors.

You can query these metrics in pivot tables and page widgets.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note It’s recommended to use the Data Stream Effective Total Rows measurement because it accounts for special cases like Media Transparency Center’s row factoring.