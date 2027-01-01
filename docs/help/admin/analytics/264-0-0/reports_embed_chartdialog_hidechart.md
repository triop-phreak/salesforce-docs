---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7cfcf8d33ea529150279ef7169cf0fcc8128f5f36248a1ce09d72001842c08f
title: Hiding a Report Chart That Shows an Error
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_embed_chartdialog_hidechart.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_embed_chartdialog_hidechart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79a2c65dcfa954f520bffcf8c5bcd82c1fa932a09686e058eff9e24090a6559a
description: A chart can sometimes, for whatever reason, show an error on the detail page instead of data. Since a chart with an error isn’t that useful, you have the option to hide it from viewers.
products:
  - Cross Cloud
release: "264"
---
# Hiding a Report Chart That Shows an Error

A chart can sometimes, for whatever reason, show an error on the detail page instead of data. Since a chart with an error isn’t that useful, you have the option to hide it from viewers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d76649e86">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76649e86 ">To create, edit, and delete reports:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76649e86 ">
            <dl>

              <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

              <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports <p>AND</p>
                <p style="margin-bottom:0;">Report Builder</p>
              </dd>

            </dl>
          </td>

        </tr>
      </tbody>
    </table>

To hide such a chart, select **Hide chart with error** from the Chart Properties dialog box in the page layout editor.

![Hiding a chart with an error](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/report_chartembed_hideonerror.png)

A chart can show an error on a page for one or more of these reasons.

- The viewer doesn’t have access to the field that’s used for filtering.
- The viewer doesn’t have access to the report folder.
- The report chart has been deleted from the report.
- The report definition has changed.
- The report itself is no longer available.