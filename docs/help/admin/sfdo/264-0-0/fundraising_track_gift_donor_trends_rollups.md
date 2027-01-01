---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d738096a3177d834aed3498bf0eb73bd00a21ed10fbf4292474058e41591502
title: Track Gift and Donor Trends with Rollups in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_track_gift_donor_trends_rollups.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_track_gift_donor_trends_rollups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd2bf4c1fd5dad98ad2c0f02bab6255975b5df0fa4fe38718da619bfcf84f357
description: Metrics related to donor giving and gift designations are available at a glance in the Fundraising Philanthropy and Partnerships app.
products:
  - Nonprofit
release: "264"
---
# Track Gift and Donor Trends with Rollups in Nonprofit

Metrics related to donor giving and gift designations are available at a glance in the Fundraising Philanthropy and Partnerships app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21678e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d21678e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d21678e36 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions with Nonprofit Cloud
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)

Note To use this feature, the person account page must be set as an org-wide default.

Person accounts were not built to work with Nonprofit Success Pack and therefore, are not supported for use with NPSP. If Person Accounts are not already enabled in your org, don't enable them. Once you turn on Person Accounts in your organization, you can't turn the feature off. See NPSP and Person Accounts in [NPSP FAQ](https://help.salesforce.com/s/articleView?id=sfdo.npsp_faq.htm&language=en_US).

In the Philanthropy and Partnerships app, two sections show donor and gift-related metrics: The Donor Giving Summary is on the Overview tab of the donor's business account page. The Gift Designation Summary is on the Gift Designation Page.

If you don't see the Donor Giving Summary or the Gift Designation Summary in the Philanthropy and Partnerships app, it probably hasn't been set up yet. To find information on how to set up these rollups, see the articles linked at the end of this page. Learn more about the Data Processing Engine calculations in the developer documentation for [DonorGiftSummary](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_fundraising_api_objects_donorgiftsummary.htm) and [GiftDesignation](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_fundraising_api_objects_giftdesignation.htm).

## Donor Giving Summary Rollups

The Donor Giving Summary is on the donor's account page in the Philanthropy and Partnerships app. You can change which data is shown in the summary by editing it in the Lightning App Builder.

The Donor Giving Summary is automatically updated after it receives data from the related objects.

Recurring Gift Summary

Rolls up this data from the Donor Gift Summary object: Total Paid Recurring Installments, Total Paid Recurring Installments Amount, First Recurring Gift Start Date, Current Recurring Gift Start Date, and Last Recurring Gift Payment Date.

Soft Credit Summary

Rolls up this data from the Donor Gift Summary object: Soft Credit Count, Last Soft Credit Amount, Last Soft Credit Date, First Soft Credit Date, First Soft Credit Amount Highest Soft Credit Date, Highest Soft Credit Amount, Total Hard and Soft Credits, Total Hard and Soft Credit Amount.

Notable Gift Metrics

Rolls up this data from the Donor Gift Summary object: Best Gift Year, Gift Count, First Gift Amount, First Gift Campaign, Highest Gift Amount, Highest Gift Year Amount, and Average Gift Amount.

Gift History

Rolls up this data from the Donor Gift Summary object: First Gift Date, Second Gift Date, Last Two Years Gift Count, Gifts Two Years Ago Amount, Last Year Gift Count, Gifts Last Year Amount, Lowest Gift Amount, and Total Gifts Amount.

Gift Year Summary

Rolls up this data from the Donor Gift Summary object: Gifts This Year Amount, Current Year Gift Count, Days Since Last Gift, Last Gift Amount, and Last Gift Date.

Pledged Revenue

Rolls up this data from the Donor Gift Summary object: Booked Pledges and Total Bookable Revenue. This rollup shows the total value of formally committed (written) pledges and the total value of all transactions and booked pledges minus any transactions associated with booked pledges from the donor. For example: Pledged revenue = \[(Total formally committed pledges) + (Total transactions and booked pledges)\] - (Transactions associated with booked pledges from the donor).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)

Note If you don't see pledged revenue data in the rollups, add Booked Pledges and Total Bookable Revenue to the Donor Gift Summary and then run the DonorGiftSummary DPE job.

## Gift Designation Rollups

The Gift Designation page in the Philanthropy and Partnerships app updates the gift data as you record designations. You can change which data is shown in the summary by editing it in the Lightning App Builder.

Overall Statistics

Lists the following metrics from the Gift Designation object: the First Paid Transaction Date, Last Paid Transaction Date, Total Transaction Count, Total Transaction Amount, Lowest Transaction Amount, Highest Transaction Amount, and Average Transaction Amount.

Statistics by Year

Lists the following metrics from the Gift Designation object: the Current Year Transaction Count, Current Year Transaction Amount, Last Year Transaction Count, Last Year Transaction Amount, Last Two Year Transaction Count, and Last Two Year Transaction Amount.

SEE ALSO

[Clone Templates for Fundraising Data Rollups and Lists](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_start_configure_new_data_processing_engine.htm&release=264.0.0&type=5 "Create Actionable Lists and Fundraising rollups and summaries with Data Pipelines and Data Processing Engine.")

[Set Up Automatic Updates For Fundraising Rollups](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_set_up_automatic_updates_for_fundraising_rollups.htm&release=264.0.0&type=5 "Use a schedule-triggered flow to automatically receive updates to your fundraising rollup calculations.")