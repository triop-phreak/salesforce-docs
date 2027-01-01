---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8a82a58f3c5f0ebc50046640e5d45bba387920d89711695d209b1ae554a1f26
title: Scoring Frameworks Help Increase Fundraising Success in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_scoring_frameworks_help_increase_fundraising_success.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_scoring_frameworks_help_increase_fundraising_success.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4af8439d60a6884bb0e8c2c1e388435292b93b67e9e56aa941f67a009c27ea40
description: Scoring frameworks, like the Recency, Frequency, and Monetary value (RFM) score, help to identify the donors who are the best fit for each of your campaigns or outreach programs. Matching your donors to specific outreach endeavors improves your fundraising success and your relationships with your constituents.
products:
  - Education Cloud
release: "264"
---
# Scoring Frameworks Help Increase Fundraising Success in Education

Scoring frameworks, like the Recency, Frequency, and Monetary value (RFM) score, help to identify the donors who are the best fit for each of your campaigns or outreach programs. Matching your donors to specific outreach endeavors improves your fundraising success and your relationships with your constituents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147340e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d147340e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d147340e36 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions with Education Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

## About RFM Scores

Determine who is a good candidate for a campaign by determining donors' RFM scores.

Work smarter, not harder!

Knowing your constituents and understanding their alignment to your campaigns is vital to successful and efficient engagement. The RFM score helps you identify the right prospects for a campaign or gift proposal. It can also help you determine the touchpoints that yield the best engagement, so that you can allocate resources more effectively in future campaigns.

**What Are RFM Scores?**

Recency, Frequency, and Monetary Value (RFM) score analysis is a tool you can use to identify your best donors based on their giving habits.

The recency score represents the last time that the constituents donated. The frequency score represents how often constituents donate. And the Monetary Value score represents the amount that the constituents donated. The fields and objects that these scores are based on are defined during setup. The weight of each of these attributes is also determined during setup. These three individual scores are then aggregated into one combined RFM score.

RFM scores are used for reporting, segmentation, and list building of donors. Specifically, RFM score analysis helps you:

- Determine how many donations come from first-time as opposed to repeat donors.
- Predict the constituents who are likely to donate again.
- Predict the right amount to request in a gift solicitation.
- Understand how best to turn occasional donors into regularly committed donors.
- Identify the donors who haven’t donated in a while so that you can engage them and strengthen their relationship with you.

**How Is the RFM Score Determined?**

You can customize the way an RFM score is built. The individual components of the score can be pulled from the fields on the DonorGiftSummary object, or another object that's selected during RFM score configuration. Your Salesforce admin sets the source and destination objects and fields, and the ranges for each component of the score. The ranges are used to calculate the scores. Each donor to your organization receives an RFM score that represents the composite score of the recency, frequency, and monetary value of their gifts. You can also include the individual scores for recency, frequency, and monetary value on the Donor Gift Summary page or another page where your Salesforce admin places the scores.

Marketers and fundraisers can pull reports or create lists or segments of constituents based on their RFM scores to craft campaigns and proposals specific to their giving habits. RFM scores help fundraisers predict the donors who are a good fit for campaigns and identify the donors who can become more committed constituents.

## Where is the Donor's RFM Score?

Your Salesforce admin adds the RFM score to the Donor Profile page in the Philanthropy and Partnerships app or to another object page they've selected. The score is placed on the page with the Related Records Detail Display, usually near the donor's giving data rollups.

## How a Donor's RFM Score is Updated

A donor's score is updated by running the Data Processing Engine job.

If your Salesforce admin sets up a schedule for running the RFM Score Calculation data processing engine definition, the Donors' RFM scores get updated after the DPE job is completed. The scores get updated after every run of the scheduled job.

If your admin doesn't set up a schedule for running the RFM Score Calculation DPE definition, the admin can run the job manually as needed.

SEE ALSO:

- [Configure RFM Scoring](https://help.salesforce.com/s/articleView?id=sfdo.npc_fr_set_up_rfm_scoring.htm&language=en_US)
- [Create a Schedule-Triggered Flow to Run the Data Processing Engine Jobs](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_create_schedule_triggered_flow_to_run_dpe_jobs.htm&language=en_US)
- [Check the RFM Score Calculation Process](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_check_the_rfm_score_calculation_process.htm&language=en_US)
- [Create and Activate Segments](https://help.salesforce.com/s/articleView?id=c360_a_segments.htm&language=en_US)
- [Build a Report in Lightning Experience](https://help.salesforce.com/s/articleview?id=analytics.reports_build_lex.htm&type=5)