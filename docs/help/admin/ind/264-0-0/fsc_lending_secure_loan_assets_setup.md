---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0544d1b72705c0b018e5ba3e5c2ff40ba3abe5d8ebeb3ceb8bf059875825d9ee
title: Customize Digital Origination for Lending Objects for Secure Loans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_secure_loan_assets_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_secure_loan_assets_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b87eec4829403062b0b2ba81d020194f967d0df66cd34a1a92ae3d9c4e0b821f
description: Update the Type field on the Application Form Seller Item and Party Financial Asset objects for secured loans.
products:
  - Financial Services
release: "264"
---
# Customize Digital Origination for Lending Objects for Secure Loans

Update the Type field on the Application Form Seller Item and Party Financial Asset objects for secured loans.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121327e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121327e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121327e69 ">Digital Lending permission set</td>

          </tr>
        </tbody>
      </table>

1. Update the Type field on the Application Form Seller Item object.
    1. In Setup, click **Object Manager**, and then select **Application Form Seller Item**.
    2. Select **Fields & Relationships**, and then select **Type**.
    3. In the Type Picklist Values section, click **New**.
    4. Enter a list of the items that represent the type of products that the applicant can select, and then save your changes.
        
        The applicant sees these values in the Additional Product Details and Assets pages.
2. Similarly, update the Type field on the Party Financial Asset object by selecting **Party Financial Asset** in Object Manager.
    
    Enter a list of the items that represent the type of assets that the applicant can select.