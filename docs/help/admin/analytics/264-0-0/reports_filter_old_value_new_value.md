---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2292d3b8009a65f2ae559f3cab21073cbb1987750b9f56b25e9432d2e38a5ef4
title: Filter Field History Reports by Old and New Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_filter_old_value_new_value.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_filter_old_value_new_value.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4aafb827398942b56e074469cd8d3db6cef18da5eeb71d352308548512167ff6
description: Field history reports let you track changes in fields by adding an “Old Value” and a “New Value” column. With a field history report, each report row represents a change to a record. By filtering a field history report, you can answer questions like “Which opportunities have we closed so far this financial quarter?”
products:
  - Cross Cloud
release: "264"
---
# Filter Field History Reports by Old and New Values

Field history reports let you track changes in fields by adding an “Old Value” and a “New Value” column. With a field history report, each report row represents a change to a record. By filtering a field history report, you can answer questions like “Which opportunities have we closed so far this financial quarter?”

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d35616e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e59 ">To add or edit a filter:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e59 ">
              <dl>
                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>
                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports <p>AND</p>
                  <p style="margin-bottom:0;">Report Builder</p>
                </dd>
              </dl>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e59 ">To lock or unlock filters so that users can’t edit them while viewing a report in
              Lightning Experience:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e59 ">
              <dl>
                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>
                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports <p>AND</p>
                  <p style="margin-bottom:0;">Report Builder</p>
                </dd>
              </dl>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e59 ">To edit a filter while viewing a report in Lightning Experience:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e59 ">Run Reports</td>
          </tr>
        </tbody>
      </table>

Before filtering on Old Value and New Value, ensure that field tracking is turned on for your Salesforce org. If you don’t see any field history report types (such as Opportunity Field History), or if your field history report isn’t returning any records even though you know that records have changed, then ask your admin to turn on field history tracking. For information about field tracking, including how to set it up, see [Field History Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_field_history_tracking.htm&type=5&language=en_US) in Salesforce help.

All filters on the Old Value and New Value fields are text filters, which sometimes means that special consideration is needed. Even if New Value captures a change to, say, a numeric field - like Amount - it captures the number as text. That means that filter operators like “greater than” and “less than” won’t work like you’d expect. If a field is represents a currency - like USD 1,000.50 - and you filter the report to show `New Value equals USD 1,000.50`, then the filter may not return any records for a colleague who works in a different locale. For example, for your colleague in Paris to get the same report results, the filter would probably need to read `New Value equals USD 1 000,50` because numer formats vary widely by locale.

To see which opportunities closed this financial quarter, create an report based on the report type Opportunity Field History, then add these filters:

- Ensure that the Edit Date standard filter is set to `Current FQ`.
- `New Value contains Closed`
- `Old Value does not contain Closed`