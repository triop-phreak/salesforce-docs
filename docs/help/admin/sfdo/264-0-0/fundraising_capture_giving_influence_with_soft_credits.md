---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ac7dc14e7ba8b94bb5a0dcd32a7a3eb3f152307c4253285a99a03ba6a09edf6
title: Capture Giving Influence with Soft Credits in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_capture_giving_influence_with_soft_credits.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_capture_giving_influence_with_soft_credits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ebbea2b488e6b580df4789b4d3474861b22bdcec125bf7d03aff6eba459e25f
description: Streamline your fundraising efforts by tracking soft credits on Gift Commitments. Gift Entry Officers and Fund Managers can capture and manage the influence of third parties on donations effectively, making sure that every contribution is recognized and attributed accurately. This functionality not only simplifies the recording process but also aids in strategic donor engagement and segmentation.
products:
  - Nonprofit
release: "264"
---
# Capture Giving Influence with Soft Credits in Nonprofit

Streamline your fundraising efforts by tracking soft credits on Gift Commitments. Gift Entry Officers and Fund Managers can capture and manage the influence of third parties on donations effectively, making sure that every contribution is recognized and attributed accurately. This functionality not only simplifies the recording process but also aids in strategic donor engagement and segmentation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35475e37">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e37 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e37 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with Nonprofit Cloud
              </p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35475e82">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35475e85">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e82 ">To create soft credits:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e85 ">
              <p style="margin-bottom:0;" dir="ltr">FundraisingAccess permission set</p>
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

- [Track Gift and Donor Trends with Rollups](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_track_gift_donor_trends_rollups.htm&release=264.0.0&type=5 "Metrics related to donor giving and gift designations are available at a glance in the Fundraising Philanthropy and Partnerships app.")
- [Create Soft Credits for Household Members Automatically](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_auto_create_household_soft_credits.htm&release=264.0.0&type=5 "Give every eligible household member credit when a household donor gives by automatically creating gift soft credits.")