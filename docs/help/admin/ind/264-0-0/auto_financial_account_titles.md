---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec50db7ecd695deb26c39228f49fe5719567b881f0c7f530d2add601ade40aa1
title: Manage Vehicle Titles and Related Participants in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_financial_account_titles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_financial_account_titles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 330d205ee855fbd23738e4d2dffabb48e69973ad2ce9101d54f3ff7a89677e23
description: Create titles to establish the legal ownership of vehicles and other assets such as electric vehicle charging stations or shipping containers. A title is unique to a single vehicle record but can be related to multiple accounts, contacts, or users based on the role of the participant. For example, an account can be the owner while another account can be the lienholder for a vehicle title. Multiple vehicles and their related titles can be related to a financial account, such as a loan or a lease.
products:
  - Automotive
release: "264"
---
# Manage Vehicle Titles and Related Participants in Automotive Cloud

Create titles to establish the legal ownership of vehicles and other assets such as electric vehicle charging stations or shipping containers. A title is unique to a single vehicle record but can be related to multiple accounts, contacts, or users based on the role of the participant. For example, an account can be the owner while another account can be the lienholder for a vehicle title. Multiple vehicles and their related titles can be related to a financial account, such as a loan or a lease.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d129523e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129523e63 ">To create asset titles and asset title parties:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129523e63 ">Use Vehicle and Asset Finance</td>

          </tr>
        </tbody>
      </table>

Create asset and vehicle records and make sure the asset serial number matches the vehicle identification number.

1. To create a vehicle title:
    1. From the App Launcher, find and select **Asset Titles**.
    2. Click **New**.
    3. For Party, search for and select an Account, a User, or a Contact record.
    4. Enter a title number.
    5. For Effective Start Date, select the date when the title was issued.
    6. For Effective End Date, select the date till when the title is valid.
    7. For Lien Status, specify whether the lien for the vehicle loan or lease is active, released, or requested for release.
    8. For Type, specify the condition of the vehicle or asset, such as clean, clear, salvaged, or rebuilt.
    9. Search for and select a financial account.
        
        The financial account must be of type Automotive Loan or Automotive Lease.
    10. To view the record on a Financial Account record page, select **Active**.
    11. For Issue Place, search for and select a Geo State code.
        
        The admin can set up Geo State codes. For example, TX is the Geo State code for Texas.
    12. For Issue Format, select **Paper** or **Electronic**.
    13. Click **Save**.
        
        The Name field is autopopulated.
2. To associate participants to a vehicle title:
    1. On the Asset Title record, go to the **Related** tab.
    2. Click **New** on the Asset Title Parties related list.
    3. For Effective Start Date, select the date from when the association is valid.
    4. For Effective End Date, select the date till when the association is valid.
    5. For Party, search for and select an Account, Contact, or a User record.
    6. For Party Role, specify how the party is associated with the title, such as a lienholder or a co-owner.
    7. To view the record on a Financial Account record page, select **Active**.
    8. For Party Address, search for and select a location.
    9. Click **Save**.

In the Finance Console for Automotive app, you can view the vehicles and titles related to a loan or lease on the Vehicles and Assets tab of a Financial Account record.