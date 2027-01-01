---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cbd140da97636988da32334f42df9c3abe50073b967e1002df30de85e469589
title: Track Outreach Trends With Rollups in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_track_outreach_trends_with_rollups.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_track_outreach_trends_with_rollups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73c2bd45487eac3e0513a8a144a6100ad2417d2ba363485ab269264bbbe82f5d
description: Get data on individual campaigns in Fundraising.
products:
  - Education Cloud
release: "264"
---
# Track Outreach Trends With Rollups in Education

Get data on individual campaigns in Fundraising.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110250e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d110250e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d110250e36 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions with Education Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Use the Fundraising campaign and outreach source code to see metrics related to campaigns at a glance.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note If you don't see the Outreach Summary on your Campaign and Outreach Source Code pages in the Fundraising apps, see [Set Up and Configure Fundraising](https://help.salesforce.com/s/articleView?id=sfdo.npc_fr_set_up_configure_fundraising.htm&language=en_US). Learn more about the Data Processing Engine calculations in the developer documentation for [OutreachSummary](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_fundraising_api_objects_outreachsummary.htm).

Outreach Summary data rollups are available on the Campaign and Outreach Source Code objects.

The Campaign Summary can be found on the Campaign page in any of the four Fundraising apps. The Outreach Source Code Summary can be found on the Outreach Source Code page in any of the four Fundraising apps. The Campaign and Outreach Source Code summaries update automatically when the components receive data from their related objects. You can change the data shown in the Outreach Summary by editing it in the Lightning App Builder. These summaries include rollups of the following campaign data.

Campaign Summary or Outreach Source Code Summary

Rolls up data from Gift Count, Response Rate, and Total Gift Transaction Amount from the Campaign object.

Donor Counts

Rolls up data from Donor Count, Onetime Donor Count, and Recurring Donor Count from the Campaign object.

Gift Averages

Rolls up data from Average Gift Amount, Average Onetime Gift Amount, and Average Recurring Gift Amount from the Campaign object.

SEE ALSO:

- [Configure Fundraising Rollup and Summary Calculations](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_configure_fundraising_rollup_and_summary_calculations.htm&release=264.0.0&type=5 "Set up Fundraising with Data Processing Engine to calculate Recency, Frequency, Monetary Value (RFM) scores.")