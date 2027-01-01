---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e369d746c20d66e2bbef91c3b9bb23bd8f472850a7cd8525e0c1865947267f0f
title: Add a Gift Commitment in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_create_gift_commitment.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_create_gift_commitment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d255030965e9e64b4b168856457700355df7446b2b9d3fd28870394dd8b3f76
description: Create a record for a one-time pledge, a multipayment gift, or an open-ended recurring gift, including the schedule, amount, and gift designations of the donor’s choice. If someone influenced the donor to give, you can log gift soft credits directly on the commitment page. You can connect the gift to a campaign or opportunity and allocate the gift for a particular designation.
products:
  - Nonprofit
release: "264"
---
# Add a Gift Commitment in Nonprofit

Create a record for a one-time pledge, a multipayment gift, or an open-ended recurring gift, including the schedule, amount, and gift designations of the donor’s choice. If someone influenced the donor to give, you can log gift soft credits directly on the commitment page. You can connect the gift to a campaign or opportunity and allocate the gift for a particular designation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29374e40">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d29374e40 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d29374e40 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29374e85">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29374e88">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29374e85 ">To create a gift commitment:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d29374e88 ">
              <p style="margin-bottom:0;" dir="ltr">FundraisingAccess permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you create, update, or delete gift commitments, make sure that you have Create access to the Contact Profile object. You need this access because when you add or modify a recurring gift, Fundraising updates the RecurringDonorType on the donor's Contact Profile. If there isn't a Contact Profile for the donor, Fundraising creates one. You can also add recurring gift commitments in Gift Entry.

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/resources-product/images/fundraising/icon_applauncher.png)), find and select **Gift Commitments**.
2. Click **New**.
3. Enter the donor details and a name for the commitment.
4. Select a schedule type.
    - If this is a recurring gift commitment in which the donor pays a set amount on a schedule, select **Recurring**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)
        
        Note You can also create recurring commitment schedules from the Gift Entry Grid.
    - If this is a nonrecurring gift commitment that the donor pays in one or more installments, select **Custom**.
5. If necessary, enter the campaign and fulfillment details.
6. Save your changes.

SEE ALSO

- [Create a Gift Entry](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_create_a_gift_entry_parent.htm&release=264.0.0&type=5 "There are two methods of performing gift entry. The method that comes built in Fundraising is the Gift Entry window. In this window, you can quickly and easily create a gift with a gift transaction or a gift commitment. The gift can also include soft credits or multiple designations. The second method is to use the Gift Entry Grid. This method enables the lightning-fast entry of gifts in a table by keying across the cells to enter the gift information. You can enter all aspects of the gift in the grid, including the recurring gift commitment, outreach source code, campaign, designations, and soft credits.")
- [Track Gift and Donor Trends](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_track_gift_donor_trends_rollups.htm&release=264.0.0&type=5 "Metrics related to donor giving and gift designations are available at a glance in the Fundraising Philanthropy and Partnerships app.")
- [Gift Commitment Object Reference](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_fundraising_api_objects_giftcommitment.htm)