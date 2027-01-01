---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12d03113980b893b6d85dd96235231fcc29e7ccce69f69d7196b87cd78f1065c
title: Add a Designation to a Gift Commitment in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_manage_gift_default_designations_gift_commitment.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_manage_gift_default_designations_gift_commitment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04b6a87c9c80a6149ef763ce09910b95b386f7912d0bcc152a91915f83451c5b
description: Allocate or reallocate gift amounts associated with a gift commitment to gift designations of the donor's choice.
products:
  - Education Cloud
release: "264"
---
# Add a Designation to a Gift Commitment in Education

Allocate or reallocate gift amounts associated with a gift commitment to gift designations of the donor's choice.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71801e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d71801e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d71801e36 ">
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71801e85">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71801e88">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71801e85 ">To edit gift commitments:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d71801e88 ">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission
                set</a></p>
          </td>

        </tr>
      </tbody>
    </table>

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/fundraising/icon_applauncher.png)), find and select **Gift Commitments**.
2. Open a gift commitment.
3. Click **Manage Gift Default Designations**.
    
    The Gift Default Designations section lists the gift default designations from the associated opportunity or campaign. If there are no gift default designations, then the org-wide default designation is listed with 100% allocation.
4. To add designations, click **Add Row**. Or modify an existing entry, such as change its allocation ratio. The sum of percentage values for all gift default designations must be equal to or less than 100.
5. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note To allocate or modify gift default designations for campaigns and opportunities, add the Gift Default Designations related list to the Campaign and Opportunity objects.