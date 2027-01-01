---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5da260107d8659448427dfa309da73c8f12fd75deba621addb096ea1bf738b5
title: Credit Influence as Gift Soft Credit on a Gift Transaction in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_add_soft_credit_to_gift_transaction.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_add_soft_credit_to_gift_transaction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 769cf83030d2fccb35c01ca8216b2b86077b7231aeff706c92a824549b9bf9c6
description: Recognize constituents other than the donors for their help in bringing in the donors' gifts with gift soft credit. For example, track an influencer of the donation by adding this soft credit to the donor's gift transaction. You can also recognize tribute honorees as soft credit recipients.
products:
  - Nonprofit
release: "264"
---
# Credit Influence as Gift Soft Credit on a Gift Transaction in Nonprofit

Recognize constituents other than the donors for their help in bringing in the donors' gifts with gift soft credit. For example, track an influencer of the donation by adding this soft credit to the donor's gift transaction. You can also recognize tribute honorees as soft credit recipients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30675e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d30675e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d30675e36 ">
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30675e82">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30675e85">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30675e82 ">To create soft credits:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d30675e85 ">
            <p style="margin-bottom:0;" dir="ltr">FundraisingAccess permission set</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)

Note Salesforce can create gift soft credits for household members automatically when you create a gift transaction through Gift Entry, gift commitment processing, or the Business Process API. See [Considerations for Automatic Household Soft Credits](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_auto_create_household_soft_credits.htm&release=264.0.0&type=5 "Give every eligible household member credit when a household donor gives by automatically creating gift soft credits.").

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/resources-product/images/fundraising/icon_applauncher.png)), find and select **Gift Transactions**.
2. Open the gift transaction to which you want to associate a soft credit.
3. Select the **Related** tab.
4. Next to Gift Soft Credit, click **New**.
5. Select a recipient.
6. Define a partial percentage or partial amount of the gift transaction for which the soft credit is being recorded.
    
    The soft credit can be up to 100 percent of the gift.
7. Select a role of the soft credit recipient. For example, select **Matched Donor**.
8. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)

Note You can also add gift soft credits to gifts during gift commitment entry.