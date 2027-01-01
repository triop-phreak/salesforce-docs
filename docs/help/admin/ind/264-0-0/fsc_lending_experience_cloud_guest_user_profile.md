---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9fc7eb25f3091fc6bcf9f693b4685f93255deba0cf49e33df4edba57e24b923
title: Grant Digital Origination for Lending Experience Cloud Access to Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_experience_cloud_guest_user_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_experience_cloud_guest_user_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcdd65e91e99e6fe932753d8b4c0f4e31cb8a78b23c20957b91384b608b18506
description: Configure the Experience Cloud site and the permission set to grant guest users access to Digital Lending Experience Cloud.
products:
  - Financial Services
release: "264"
---
# Grant Digital Origination for Lending Experience Cloud Access to Guest Users

Configure the Experience Cloud site and the permission set to grant guest users access to Digital Lending Experience Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d303762e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d303762e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d303762e69 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d303762e69 ">To configure Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d303762e69 ">
              <p>Rule Engine Designer</p>
              <p>AND</p>
              <p>Omnistudio Admin</p>
              <p>AND </p>
              <p>Compliant Data Sharing Manager</p>
              <p>AND</p>
              <p>Document Checklist</p>
              <p>AND</p>
              <p>Product Catalog Management Designer</p>
              <p>AND</p>
              <p>Salesforce Pricing Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Design Time User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d303762e69 ">To use Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d303762e69 ">
              <p>Omnistudio User</p>
              <p>AND </p>
              <p>Rule Engine Runtime</p>
              <p>AND</p>
              <p>Product Catalog Management Viewer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Runtime User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Click **Builder** for the site that you created.
3. Configure product catalog guest user access.
    1. Click **Home**.
    2. Click **Edit Default Navigation**.
    3. Select **Product Catalog**.
    4. Select **Publicly Available**.
    5. Save your changes.
4. Configure the page settings.
    1. Click the Page Properties gear icon.
    2. Click the Page Actions icon, and then select **Page Settings**.
    3. Select **Public**.
5. Give guest users access to the site’s IP.
    1. Click the Settings gear icon.
    2. Select **General**.
    3. Select **Guest users can see and interact with the site without logging in**.
6. Configure access for the guest.
    1. In the General Guest User Profile section, click the link to the guest user profile.
    2. Click **Edit**.
    3. In the Administrative Permissions section, select **Digital Lending User** and **Context Service Run Time User**.
    4. In the General User Permissions section, select **Allow access to Product Discovery**, **Run Decision Matrices**, **Run Expression Sets**, **View Product Catalog for Customer Community User**, and **View Product Catalog via API for Customer Community User**.
    5. Save your changes.
7. In Standard Object Permissions, update the object permissions and save your changes.
    
     
    | Object Label | Permission |
    | --- | --- |
    | Attribute Categories | Read |
    | Attribute Category Attributes | Read |
    | Attribute Definitions | Read |
    | Attribute Picklist | Read |
    | Attribute Picklist Excluded Values | Read |
    | Attribute Picklist Values | Read |
    | Catalogs | Read |
    | Categories | Read |
    | Products | Read |
    | Product Attribute Definitions | Read |
    | Product Category Product | Read |
    | Product Classification | Read |
    | Product Classification Attribute | Read |
    | Product Component Group | Read |
    | Product Component Group Override | Read |
    | Product Fees | Read |
    | Product List Rates | Read |
    | Product Relationship Types | Read |
    | Product Selling Model | Read |
    | Product Specification Record Type | Read |
    | Product Relationship Types | Read |