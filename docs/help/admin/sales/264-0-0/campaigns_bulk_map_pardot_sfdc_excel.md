---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fcff08917e4f0b59cf453f7235a010700758849a516804b6c7c942fbdd51618f
title: Connect Multiple Campaigns at Once
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_bulk_map_pardot_sfdc_excel.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_bulk_map_pardot_sfdc_excel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51cba9a02ccb14fe0ce70825672e0e728a80b4598adfaf747922fe9db8238ed2
description: The easiest way to audit and organize your campaigns in bulk is to download our mapping workbook. It contains your campaign names and IDs in three worksheets. Copy and paste values from the workbook tabs to align the campaigns in the Connect tab. Then, upload the completed file.
products:
  - Sales Cloud
release: "264"
---
# Connect Multiple Campaigns at Once

The easiest way to audit and organize your campaigns in bulk is to download our mapping workbook. It contains your campaign names and IDs in three worksheets. Copy and paste values from the workbook tabs to align the campaigns in the Connect tab. Then, upload the completed file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Account Engagement Editions with Salesforce <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49355e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49355e79 ">To bulk connect campaigns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49355e79 ">Account Engagement Administrator role</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

If you have more than 500 campaigns, it can take some time to download the workbook. We send an email to notify you when the file is available.

Here are a few tools the workbook offers to help you avoid data-entry errors.

- When a campaign has the same name in both apps and you add it to the Connect tab, the worksheet auto-fills the matching campaign.
- When a row is complete, it turns green.
- When a campaign is added to the Connect tab, its corresponding row is highlighted in its original tab, to indicate it's already been mapped.
- The Salesforce record type isn’t required to map campaigns, but it’s provided for your reference.
- Sometimes, associated campaigns are aligned automatically, so you can skip over them.
- You can upload only 3,000 rows on the Connect tab at one time. Split your import into multiple batches, if needed.

1. Open the Account Engagement Campaigns page.
    - In Account Engagement, select **Marketing** and then **Campaigns**.
    - In the Lightning app, select **Account Engagement Campaigns**. This tab isn’t visible by default—an admin must add it.
2. Click **Connect Campaigns with Excel** and download the workbook.
3. In the Pardot tab of the workbook, copy a value from the Name column. Then, paste it into the Pardot Name column of the Connect tab.
4. In the Salesforce tab, copy the associated Salesforce campaign name. Back in the Connect tab, paste the name into the corresponding Salesforce Name field.
5. Delete unused rows from the worksheet.
6. When you’re finished aligning all the campaigns you want, upload the file.

#### See Also

- [Connect Account Engagement and Salesforce Campaigns](https://help.salesforce.com/s/articleView?id=sales.campaigns_pardot_alignment_parent.htm&release=264.0.0&type=5 "If you’re new to Salesforce and Account Engagement, the Connected Campaigns feature is already partially enabled. Connect campaigns to save time, reduce clutter, and access valuable cross-product features. For example, work with Campaign Influence attribution models, Engagement History, and Einstein Campaign Insights for a complete view of your business. Plus, you can work with prospects and engagement data without leaving Salesforce.")