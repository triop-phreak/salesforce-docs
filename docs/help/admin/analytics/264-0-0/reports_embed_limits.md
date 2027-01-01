---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 606fc2afb826874054994cfe1e2816ce81b094fed0e47c0a907f52d5e20813d7
title: Limits on Report Charts in Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_embed_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_embed_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0aa3e5aacc6a75cc9da957f0e01092615a4cccc80c38400909b9620ecc2d2283
description: Consider these limits when embedding charts in detail pages.
products:
  - Cross Cloud
release: "264"
---
# Limits on Report Charts in Pages

Consider these limits when embedding charts in detail pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d33139e86">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33139e86 ">To create, edit, and delete reports:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33139e86 ">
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

- An embedded report chart is a visual representation of the report table and can be different from the chart that’s added in the report builder.
- You can have two report charts per page.
- You can only add report charts from the enhanced page layout editor. The mini console and the original page layout editor aren’t supported.
- For historical trend reports in Lightning Experience, you must set snapshot date as the primary row grouping.
- In Lightning Experience, embedded report charts display the source report table’s groupings, not the report chart’s. In Salesforce Classic, embedded report charts display the source report chart's grouping, not the report table's groupings.
- On detail pages, users can refresh up to 100 report charts every 60 minutes.
- Your org can refresh up to 3,000 report charts every 60 minutes.
- Your org can refresh up to 2,000 report charts every 60 minutes in Visualforce pages that use the `analytics:reportChart` component. This limit is separate from the 3,000 overall org limit.

#### See Also

- [Add a Report Chart to a Page Layout](https://help.salesforce.com/s/articleView?id=analytics.reports_embed_pagelayout.htm&release=264.0.0&type=5 "To embed a report chart on object pages, edit the object’s page layout with the enhanced page layout editor, then add the chart.")
- [Example of Report Charts on an Account Page](https://help.salesforce.com/s/articleView?id=analytics.reports_embed_example.htm&release=264.0.0&type=5 "In this example, we've embedded two report charts on an important account page that show deals in the pipeline and open support cases for the account. From looking at the charts, the account executive can quickly gauge the account’s activity and health.")