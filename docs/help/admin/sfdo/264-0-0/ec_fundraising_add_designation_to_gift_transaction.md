---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 372b535ee889ededdeae7ce47c2876bc0060568db85d99caacb66147d6b92bbb
title: Add a Designation to a Gift Transaction in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_add_designation_to_gift_transaction.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_add_designation_to_gift_transaction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01f1681312a0f1e1dc03a1255c23766506cefbef8b9d8cd4980fb794152e5d25
description: Allocate or reallocate gift amounts associated with a gift transaction to gift designations of the donor's choice.
products:
  - Education Cloud
release: "264"
---
# Add a Designation to a Gift Transaction in Education

Allocate or reallocate gift amounts associated with a gift transaction to gift designations of the donor's choice.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101474e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d101474e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d101474e36 ">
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101474e85">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101474e88">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101474e85 ">To add a designation to a gift transaction:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d101474e88 ">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
          </td>

        </tr>
      </tbody>
    </table>

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/fundraising/icon_applauncher.png)), find and select **Gift Transactions**.
2. Open a gift transaction.
3. Click **Manage Gift Transaction Designations**.
4. To add designations, click **Add Row**. Or modify an existing entry, such as change its allocation ratio. Enter either a percentage or an amount for each designation. When you enter a value in one field, the other field calculates automatically. The sum of percentage values for all designations must be equal to or less than 100. You can add up to 50 designations to each gift transaction.
5. Save your changes.

View the gift transaction designations in the list. If the allocations total less than 100%, the remaining gift amount is automatically allocated to the org-wide default designation. A message appears to confirm this default allocation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note To ensure accurate record rollups, don't update the currency of a gift transaction after you associate it with a gift transaction designation.