---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f5e623b7a9221608203913820f5e1b15489d4bbfbd8e5131598a43a22f7f15c
title: Add a Designation to a Gift Transaction in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_add_designation_to_gift_transaction.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_add_designation_to_gift_transaction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29a95de8aac0532bd56527b2368af2373a1aaa2a6d5b15b3a1b1fdecfae29552
description: Allocate or reallocate gift amounts associated with a gift transaction to gift designations of the donor's choice.
products:
  - Nonprofit
release: "264"
---
# Add a Designation to a Gift Transaction in Nonprofit

Allocate or reallocate gift amounts associated with a gift transaction to gift designations of the donor's choice.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38052e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d38052e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d38052e36 ">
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38052e82">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38052e85">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38052e82 ">To add a designation to a gift transaction:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d38052e85 ">
            <p style="margin-bottom:0;" dir="ltr">FundraisingAccess permission set</p>
          </td>

        </tr>
      </tbody>
    </table>

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/resources-product/images/fundraising/icon_applauncher.png)), find and select **Gift Transactions**.
2. Open a gift transaction.
3. Click **Manage Gift Transaction Designations**.
4. To add designations, click **Add Row**. Or modify an existing entry, such as change its allocation ratio. Enter either a percentage or an amount for each designation. When you enter a value in one field, the other field calculates automatically. The sum of percentage values for all designations must be equal to or less than 100. You can add up to 50 designations to each gift transaction.
5. Save your changes.

View the gift transaction designations in the list. If the allocations total less than 100%, the remaining gift amount is automatically allocated to the org-wide default designation. A message appears to confirm this default allocation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)

Note To ensure accurate record rollups, don't update the currency of a gift transaction after you associate it with a gift transaction designation.