---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e83ae22c4fb920b9d514e5e3cead41b03271fd3d227f8885402b1b356fcf61e9
title: "Picklist Bucketing Example: Industry Types"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_bucketing_picklist_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_bucketing_picklist_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8eeefe9e13e871dc0ad3925d18311f56bcdffc8facf18cd3ff4ee30f97c4035
description: Use a picklist bucket field to sort your accounts by their industry.
products:
  - Cross Cloud
release: "264"
---
# Picklist Bucketing Example: Industry Types

Use a picklist bucket field to sort your accounts by their industry.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing and Legacy Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d39757e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39757e78 ">To create, edit, and delete reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39757e78 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Legacy Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports <p>AND</p>
                  <p style="margin-bottom:0;">Report Builder</p>
                </dd>


                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports <p>AND</p>
                  <p style="margin-bottom:0;">Report Builder</p>
                </dd>

              </dl>
            </td>

          </tr>
        </tbody>
      </table>

1. Create or edit a standard accounts report, making sure at least a few records appear in the report.
2. In the Fields pane of the report builder, double-click **Add Bucket Field** or drag it into the report.
3. For Source Column, select Industry.
4. For Bucket Field Name, enter Industry Types.
5. Click **New Bucket** and name the bucket IT.
6. Click **New Bucket** and name the bucket Bio Tech.
7. Click **New Bucket** and name the bucket Telecom.
8. Select values and drag them into the appropriate buckets.
9. Enable Show unbucketed values as “Other”.
10. Click **OK**.

![Edit Bucket Field dialog with the three buckets configured](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/reports_buckets_picklist_example.png)

#### See Also

- [Edit a Picklist Bucket Field](https://help.salesforce.com/s/articleView?id=analytics.reports_bucketing_picklist.htm&release=264.0.0&type=5 "A picklist bucket field contains items that can be selected from a list.")