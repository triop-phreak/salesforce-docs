---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c3f3daf680e56730e5715f61d92a632da43cee7cf4193c2ec0a553eb4fe5d23
title: Delete a Cross Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_cross_filters_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d632aeb6c03c3b93fdef03cfb996badbf11a6657e8e5d84e41fa9fdd37892713
description: When you no longer need a cross filter, or a subfilter in a cross filter, delete it.
products:
  - Cross Cloud
release: "264"
---
# Delete a Cross Filter

When you no longer need a cross filter, or a subfilter in a cross filter, delete it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d71233e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71233e81 ">To add edit, or delete a cross filter in private reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71233e81 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports </dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71233e81 ">To add edit, or delete a cross filter in private and public reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71233e81 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                  <p style="margin-bottom:0;">Report Builder OR Report Builder (Lightning Experience)</p>
                </dd>

              </dl>
            </td>

          </tr>
        </tbody>
      </table>

Cross filters are available in both Lightning Experience and Salesforce Classic. Cross filters that you delete in Lightning Experience are also deleted in Salesforce Classic, and vice versa.

The steps for deleting a cross filter are a little different depending on whether you’re using Lightning Experience or Salesforce Classic. Follow the instructions based on whether you’re using the Lightning Experience or the Salesforce Classic report builder.

Delete a Cross Filter in the Lightning Experience Report Builder

1. Edit a report.
2. From the FILTERS tab, under Cross Filters, find the cross filter you want to delete. To delete the cross filter, and all its subfilters, click **X**.
3. To delete a subfilter on the cross filter, but not the cross filter, find the subfilter you want to delete. From the subfilter, click **X**.
4. To save the report, click **Save**.

Delete a Cross Filter in the Salesforce Classic Report Builder

1. Edit a report.
2. From the Filters pane, find the cross filter you want to delete. To delete the cross filter, and all its subfilters, click **Remove**.
3. To delete a subfilter on the cross filter, but not the cross filter, click **Edit**.
    1. Find the subfilter you want to delete, and click **Remove**.
    2. Click **OK**.
4. To save the report, click **Save**.

The report filters based on the primary-secondary object relationship and any additional filters on the secondary object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note In Lightning Experience, although cross filters still filter the report, they do not appear in the Filters panel on the report run page. If you have permission to edit a report, you can view cross filters in the report builder.