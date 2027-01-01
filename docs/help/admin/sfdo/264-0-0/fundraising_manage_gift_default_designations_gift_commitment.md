---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94d7edacc3ef45c99d76b2e6852df77a90e3331adafae4f3761ae4d29d71e99c
title: Add a Designation to a Gift Commitment in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_manage_gift_default_designations_gift_commitment.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_manage_gift_default_designations_gift_commitment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de86d065ae4c377289403070b1ba3700a41793916a08ba6ce4fabea18253ecee
description: Allocate or reallocate gift amounts associated with a gift commitment to gift designations of the donor's choice.
products:
  - Nonprofit
release: "264"
---
# Add a Designation to a Gift Commitment in Nonprofit

Allocate or reallocate gift amounts associated with a gift commitment to gift designations of the donor's choice.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30900e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d30900e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d30900e36 ">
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30900e82">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30900e85">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30900e82 ">To edit gift commitments:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d30900e85 ">
            <p style="margin-bottom:0;" dir="ltr">FundraisingAccess permission set</p>
          </td>

        </tr>
      </tbody>
    </table>

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/resources-product/images/fundraising/icon_applauncher.png)), find and select **Gift Commitments**.
2. Open a gift commitment.
3. Click **Manage Gift Default Designations**.
    
    The Gift Default Designations section lists the gift default designations from the associated opportunity or campaign. If there are no gift default designations, then the org-wide default designation is listed with 100% allocation.
4. To add designations, click **Add Row**. Or modify an existing entry, such as change its allocation ratio. The sum of percentage values for all gift default designations must be equal to or less than 100.
5. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)

Note To allocate or modify gift default designations for campaigns and opportunities, add the Gift Default Designations related list to the Campaign and Opportunity objects.