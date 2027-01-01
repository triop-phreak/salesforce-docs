---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4af532a7206e4357bc906432ab57d6be53991074da3ffc6f2959536116121682
title: Capture Giving Influence with Soft Credits in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_capture_giving_influence_with_soft_credits.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_capture_giving_influence_with_soft_credits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c1b7cc32883d9c844923349cbbd6b4730e370c39a431f9e7bf1aee0effb7ae4
description: Streamline your fundraising efforts by tracking soft credits on Gift Commitments. Gift Entry Officers and Fund Managers can capture and manage the influence of third parties on donations effectively, making sure that every contribution is recognized and attributed accurately. This functionality not only simplifies the recording process but also aids in strategic donor engagement and segmentation.
products:
  - Education Cloud
release: "264"
---
# Capture Giving Influence with Soft Credits in Education

Streamline your fundraising efforts by tracking soft credits on Gift Commitments. Gift Entry Officers and Fund Managers can capture and manage the influence of third parties on donations effectively, making sure that every contribution is recognized and attributed accurately. This functionality not only simplifies the recording process but also aids in strategic donor engagement and segmentation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117694e37">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d117694e37 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d117694e37 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                and <strong>Developer</strong> Editions with Education Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117694e85">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117694e88">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117694e85 ">To create soft credits:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d117694e88 ">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission
                  set</a></p>
            </td>

          </tr>
        </tbody>
      </table>

If you don't see the Gift Default Soft Credit related list on the commitment page, add it to the Related tab.

1. From the commitment page, open the Related tab.
2. Next to Gift Default Soft Credits, click **New**.
3. Select the recipient of the gift soft credit.
4. Enter either the amount or percent of the gift soft credit.
    
    The soft credit can be greater than 100 percent of the gift.
5. Select the role of the soft credit recipient. For example, select Matched Donor.
6. Save your work.
    
    This gift default soft credit applies to all gifts that are a part of the selected gift commitment. If Automatic Household Soft Credits is on, Salesforce also creates soft credits for eligible household members when it processes gifts for the commitment.

SEE ALSO:

- [Track Gift and Donor Trends with Rollups](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_track_gift_donor_trends_rollups.htm&release=264.0.0&type=5 "Metrics related to donor giving and gift designations are available at a glance in the Fundraising Philanthropy and Partnerships app.")
- Create Soft Credits for Household Members Automatically