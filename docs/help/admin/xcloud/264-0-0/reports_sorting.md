---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcaae3adce0f3c061017db823a1998db521094e4fbd239cdd3107b77312fba61
title: Sort Report Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/reports_sorting.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.reports_sorting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a4f3b3d1c4cdedf5ec9e63fb6d39e59dd1a8f9a7d24f6e99299c03694d9d8cf
description: "Sort a report by the data in a particular column by clicking that column’s heading. Clicking a column header sorts data according to that column’s ascending order: text is sorted from A to Z, numerical data is sorted from lowest to highest, and time/date data is sorted from earliest to latest."
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Sort Report Results

Sort a report by the data in a particular column by clicking that column’s heading. Clicking a column header sorts data according to that column’s ascending order: text is sorted from A to Z, numerical data is sorted from lowest to highest, and time/date data is sorted from earliest to latest.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing and Legacy Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d19991e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19991e86 ">To sort report results:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19991e86 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Legacy Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Run Reports </dd>


                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Run Reports </dd>

              </dl>
            </td>

          </tr>
        </tbody>
      </table>

- To reverse the sort order, click the column heading a second time.
- If the floating report header is enabled for your organization, sort behavior is slightly different.
    
    When users sort data by clicking a floating report heading, the report refreshes and redirects users to the beginning of report results.
- In a report with multiple grouping levels, you can sort by the summary value that defines each grouping.
    
    For example, take an Opportunities report that’s grouped by type of business. Each Type grouping is in turn grouped by Stage, and each Stage grouping is grouped by Lead Source. Now you can sort the Type groupings by amount, the Stage grouping by stage, and the Lead Source grouping by record count.
    
    ![Sorting a report by grouping](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/analytics_sorting.png)