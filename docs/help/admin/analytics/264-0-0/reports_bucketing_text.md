---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c529bba0b06a6bfc0a7d297b8d70321a2a2f7f010a019350379de8ea482c4458
title: Edit a Text Bucket Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_bucketing_text.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_bucketing_text.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de7eb92073127df3d205431d6afe12b30e5e09c6344bb3f7d586fc624434ddb2
description: A text bucket helps you sort out values that consist of words or phrases.
products:
  - Cross Cloud
release: "264"
---
# Edit a Text Bucket Field

A text bucket helps you sort out values that consist of words or phrases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing and Legacy Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d36170e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36170e78 ">To create, edit, and delete reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36170e78 ">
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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note The following text types can’t be bucketed.

- Text area
- Text area—long
- Text area—rich
- Text area—encrypted
- URL
- Date
- Date/Time

In the Edit Bucket Field overlay for a text field:

1. For Source Column, select the field you want to bucket.
2. Enter a bucket field name. This appears as the column name in the report.
    
    Since a bucket field is intended to have multiple buckets within it, a good name for a bucket field describes the scope of the buckets. For example, a bucket field named “Region” could have “East,” “West,” and “Central” buckets.
3. To create a bucket, click **New Bucket** and enter a bucket name. Create multiple buckets to group your report records.
4. To find a particular value in the list of values, type all or part of its name in the **Search for values...** box and click **Search**, or leave the box empty and click **Search**.
    
    The search returns up to 200 values.
5. Select values and drag them into a bucket. Alternatively, select values, click **Move To**, and select a bucket or enter a new bucket name.
    
    While you’re bucketing values, use these functions as needed:
    
    - Use Enter Values to enter the exact name of a value you want to bucket, or to bucket values that may appear in your report later.
    - To show the values for a particular bucket, click the bucket name.
    - To remove values from a bucket, select the values, select **Move To**, and select a bucket or enter a new bucket name.
6. To move all unbucketed values into a bucket named “Other,” enable Show unbucketed values as “Other”. If this is disabled, unbucketed values appear in the bucket column with the value name.
7. Click **OK**.

In a report, text bucket columns are sorted in alphanumeric order.

#### See Also

- [Enter Values for Text Buckets](https://help.salesforce.com/s/articleView?id=analytics.reports_bucketing_enter_values.htm&release=264.0.0&type=5 "A text bucket field needs a descriptive name and two or more buckets containing text strings.")
- [Text Bucketing Example: Strategic Accounts](https://help.salesforce.com/s/articleView?id=analytics.reports_bucketing_text_example.htm&release=264.0.0&type=5 "Use a text bucket to sort accounts into general categories that you can act on.")