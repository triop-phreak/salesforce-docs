---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68b47a2d23b4dc199e56bb3121b821c5855dfdb9cd8bfa57a0728290f779817d
title: Help Users Find Dashboards Quickly
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/enable_dashboard_finder.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.enable_dashboard_finder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04bd6c1c8f854fd3588ca9b557dce4f06ac3b69d116cb5da7ca525f77f1ffbbc
description: Dashboard finder uses auto-complete to help users quickly find dashboards in the Dashboards tab, just by entering the first few letters of its name in the search filter.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Help Users Find Dashboards Quickly

Dashboard finder uses auto-complete to help users quickly find dashboards in the Dashboards tab, just by entering the first few letters of its name in the search filter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong> (View only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d188153e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d188153e82 ">To modify report and dashboard settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d188153e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

All dashboards matching that text are dynamically displayed in the drop-down list. The list first shows dashboards the user viewed recently, and then other dashboards appear in alphabetical order by folder. The first 1000 results are shown in a single list; above 1000, results are shown 500 per page. Users only see dashboards in folders they can access. Disable this option to use the static drop-down list instead.

This option is enabled by default.

1. From Setup, enter Reports in the Quick Find box, then select **Reports and Dashboards Settings**.
2. Select or deselect **Enable Dashboard Finder**.
3. Click **Save**.