---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6054cc72927887d2e181d9c470bc0822cdc4ee22d710ace63c14fa8cb790d8a0
title: Set Up Brand Center in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_brand_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_brand_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a9d3284eee98c4f14d37359ac981b3c9ff9ff045866e7491b5138d220a5887d
description: Turn on Brand Center for a data space and assign permissions so that your team can build and use brand kits.
products:
  - Marketing
release: "264"
---
# Set Up Brand Center in Marketing Cloud Next

Turn on Brand Center for a data space and assign permissions so that your team can build and use brand kits.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31642e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31642e52 ">To create or edit content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31642e52 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">any CMS workspace contributor
                role</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31642e52 ">To publish or unpublish content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31642e52 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">a CMS workspace contributor role
                of content admin or content manager</p>
            </td>

          </tr>
        </tbody>
      </table>

A Salesforce admin selects a data space and assigns users the correct permissions.

1. Before you begin, turn on Data 360 with the latest version, and deploy foundational data to the Data 360 data space that you want to use.
2. From Setup, in the Quick Find box, enter Brand Center, and under Einstein, select **Brand Center**.
3. Under Enable Brand Kits in Data Spaces, click **Manage Data Space**.
4. In the Select a Data Space window, find the data space that you want, and then toggle its status to **Enabled**.
    
    If the setup fails, confirm that your org has the latest version of Data 360 enabled.
5. Under Manage User Permissions, click **Go to User Management**.
6. Assign the `BrandCenterAdmin` permission set to users who view, create, and edit brand kits. Assign the `BrandCenterUser` permission set to users who need view-only access.
7. Assign the Prompt Template User permission set to users who generate and view previews within a brand kit.

When enablement finishes, the data space status shows as enabled and users with the right permissions can open Brand Center.