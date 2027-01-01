---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e97fd95b6111f14ed7eeeb98851944692d7bd768f8b26485c95e23c73eebfc9
title: Set Up Guest User Product Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_experience_cloud_guest_user_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_experience_cloud_guest_user_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3cafe77c00858822724660782644b3014ac2a24161aa71789773e894e7d1731b
description: Set up sharing settings for product information. Create sharing rules that grant access to guest users who don’t have login credentials.
products:
  - Financial Services
release: "264"
---
# Set Up Guest User Product Information

Set up sharing settings for product information. Create sharing rules that grant access to guest users who don’t have login credentials.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d362380e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d362380e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d362380e69 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d362380e69 ">To configure Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d362380e69 ">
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d362380e69 ">To use Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d362380e69 ">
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

1. In Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. In the Attribute Category Sharing Rules section, click **New**.
3. Enter a label and name for the rule.
4. Select the **Guest user access, based on criteria** rule type.
5. In Select which records to be shared, configure the sharing rule with a Field, Operator, and Value.
6. In Select the users to share with, select the site that you created.
7. Select the **Read Only** access for the users.
8. Similarly, create sharing rules for these: Attribute Definition, Attribute Picklist, Catalog, Product, Product Attribute Definition, Product Category Disqualification, Product Category Qualification, Product Classification, Product Classification Attribute, Product Component Group, Product Component Group Override, Product Disqualification, Product Fee, Product List Rate, Product Qualification, and Product Related Component Override.