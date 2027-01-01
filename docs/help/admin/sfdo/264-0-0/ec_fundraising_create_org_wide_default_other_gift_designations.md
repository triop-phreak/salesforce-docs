---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5c920b1dd718b0e3e1f330c945866eb59b612782b57a6d40b5d25c86b9d9049
title: Create Gift Designations in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_create_org_wide_default_other_gift_designations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_create_org_wide_default_other_gift_designations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed13b6af34e6a509c8a39f344b5f1f55aea0ef22d5ac74a884262d8b1bdce8ad
description: Specify how donors want their donation to be spent. You can identify a gift designation that's used for all unrestricted gifts and set it as the org-wide default before you begin entering gifts in Fundraising.
products:
  - Education Cloud
release: "264"
---
# Create Gift Designations in Education

Specify how donors want their donation to be spent. You can identify a gift designation that's used for all unrestricted gifts and set it as the org-wide default before you begin entering gifts in Fundraising.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82189e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d82189e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d82189e36 ">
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82189e85">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82189e88">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82189e85 ">To create gift designations:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d82189e88 ">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
          </td>

        </tr>
      </tbody>
    </table>

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/fundraising/icon_applauncher.png)), find and select **Gift Designations**.
2. Click **New**.
3. For Name, enter a name for the designation. For example, enter Earthquake Relief Fund.
4. To allocate the gift designation when a gift entry is processed, select **Active**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note New gift designations are saved as active, even if you don't select **Active**.
5. To use the designation for all unrestricted gifts, select **Default**.
    
    Keep in mind that processing a high number of records on a designation can cause data skew. To avoid data skew, review the parent-child data skew to determine how often to use a new default designation based on the volume of records you process on the designation.
6. Save your changes, and create other gift designations as needed.

SEE ALSO

[Parent-Child Data Skew](https://developer.salesforce.com/docs/atlas.en-us.draes.meta/draes/draes_object_relationships_parent_child_data_skew.htm)