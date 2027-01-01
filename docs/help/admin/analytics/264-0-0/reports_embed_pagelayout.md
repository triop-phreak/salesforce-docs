---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3a0c7b13a1c984aadd2c604e45ae0bd32f1d20d66152f5fac641162a908cfe1
title: Add a Report Chart to a Page Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_embed_pagelayout.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_embed_pagelayout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0b667cda792625272e3d0a36b00d7605a8332ef8d02c44d549533723e4e002d
description: To embed a report chart on object pages, edit the object’s page layout with the enhanced page layout editor, then add the chart.
products:
  - Cross Cloud
release: "264"
---
# Add a Report Chart to a Page Layout

To embed a report chart on object pages, edit the object’s page layout with the enhanced page layout editor, then add the chart.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d29681e88">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29681e88 ">To create, edit, and delete reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29681e88 ">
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

Before you add a chart, check that:

- Its source report is in a folder that’s shared with users who need access. Reports in personal report folders are unavailable to add to a page.
- The source report format is summary or matrix.
- The source report has a chart.

1. Go to the page layout editor for the object that you’re adding a chart to.
2. Click **Edit** next to the page layout.
3. Click **Report Charts**.
    
    ![Adding a report chart using the page layout editor](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/report_chart_add_pagelayouteditor.png)
4. In the Quick Find box, type the name of the report and click ![the quick find icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/report_chartsembed_quickfind_PLE.png) to find and select the report chart.
    
    You can browse up to 200 recently viewed reports by chart type in the Report Charts palette.
5. Drag the chart to a new or existing section of the layout.
6. To customize a chart, click the wrench icon on the chart.
7. Click **Save**.
    
    The **Preview As** option is unavailable for report charts.

#### See Also

- [Customizing a Report Chart in a Page Layout](https://help.salesforce.com/s/articleView?id=analytics.reports_embed_chartdialogmap.htm&release=264.0.0&type=5 "After you add a report chart to a page, you can customize it in the Chart Properties dialog box on the page layout editor.")
- [Example of Report Charts on an Account Page](https://help.salesforce.com/s/articleView?id=analytics.reports_embed_example.htm&release=264.0.0&type=5 "In this example, we've embedded two report charts on an important account page that show deals in the pipeline and open support cases for the account. From looking at the charts, the account executive can quickly gauge the account’s activity and health.")
- [Limits on Report Charts in Pages](https://help.salesforce.com/s/articleView?id=analytics.reports_embed_limits.htm&release=264.0.0&type=5 "Consider these limits when embedding charts in detail pages.")
- [Find Object Management Settings](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&type=5&language=en_US)
- [Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&type=5&language=en_US)