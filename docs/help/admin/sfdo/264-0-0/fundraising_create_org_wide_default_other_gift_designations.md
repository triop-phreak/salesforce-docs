---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cf71bccfd73bd0f97f269edca3ae2d976f7a3555a807f3305a340529c60c641
title: Create Gift Designations in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_create_org_wide_default_other_gift_designations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_create_org_wide_default_other_gift_designations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8b7a6b7d502b8f89ec5d6d91137e069a7db59c22e2d508771aeadf3c1497bba
description: Specify how donors want their donation to be spent. You can identify a gift designation that's used for all unrestricted gifts and set it as the org-wide default before you begin entering gifts in Fundraising.
products:
  - Nonprofit
release: "264"
---
# Create Gift Designations in Nonprofit

Specify how donors want their donation to be spent. You can identify a gift designation that's used for all unrestricted gifts and set it as the org-wide default before you begin entering gifts in Fundraising.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9475e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9475e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9475e36 ">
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9475e82">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9475e85">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9475e82 ">To create gift designations:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d9475e85 ">
            <p style="margin-bottom:0;" dir="ltr">FundraisingAccess permission set</p>
          </td>

        </tr>
      </tbody>
    </table>

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/resources-product/images/fundraising/icon_applauncher.png)), find and select **Gift Designations**.
2. Click **New**.
3. For Name, enter a name for the designation. For example, enter Earthquake Relief Fund.
4. To allocate the gift designation when a gift entry is processed, select **Active**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)
    
    Note New gift designations are saved as active, even if you don't select **Active**.
5. To use the designation for all unrestricted gifts, select **Default**.
    
    Keep in mind that processing a high number of records on a designation can cause data skew. To avoid data skew, review the parent-child data skew to determine how often to use a new default designation based on the volume of records you process on the designation.
6. Save your changes, and create other gift designations as needed.

SEE ALSO

[Parent-Child Data Skew](https://developer.salesforce.com/docs/atlas.en-us.draes.meta/draes/draes_object_relationships_parent_child_data_skew.htm)