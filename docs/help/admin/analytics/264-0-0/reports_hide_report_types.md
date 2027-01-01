---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c9f4b7f8a990d76f1ed77c9ab6a28865ad5b7d3041f27183bf6110b1f06e88e
title: Hide Unused Report Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_hide_report_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_hide_report_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4196e0be2c0dbf435060b7291f60ce1ade911f6bc9da69741b5c67b6975a47b
description: If your users use only a subset of the available standard report types, you can hide the ones they don’t need.
products:
  - Cross Cloud
release: "264"
---
# Hide Unused Report Types

If your users use only a subset of the available standard report types, you can hide the ones they don’t need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d11914e88">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11914e88 ">To hide unused reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11914e88 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Manage Custom Report Types</dd>

              </dl>
            </td>

          </tr>
        </tbody>
      </table>

1. On the Reports tab, click **New Report**.
2. Select **Select Report Types to Hide**.
    
    The green check mark next to a report means it’s visible to everyone.
3. To hide the report type, click the check mark to change it to an X.

![Create Report dialog showing how to hide report types](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/analytics_hide_report_types.png)

Hidden report types don’t show up when you use the search box on the Create New Report page.

If you hide all the report types in a folder, the folder is also hidden. However, if you later unhide the report type in the “Select Report Types to Hide” dialog box, users can see the folder.