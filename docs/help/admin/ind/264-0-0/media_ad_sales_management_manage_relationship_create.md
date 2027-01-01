---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8da3c669a2ff0dd97b0fe8ea8dbd442535fe194b7c335965757e21cf5d3134fd
title: Add Advertisers and Agencies in Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_manage_relationship_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_relationship_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d98b0f68a395c21da8d8eeb335ed8022494aaee20808c70e6dc11214e6d1b6f
description: Members of the sales team can add information about the advertisers and the agencies that the publisher services and relate agencies to the advertisers that they work on behalf of.
products:
  - Media
release: "264"
---
# Add Advertisers and Agencies in Advertising Sales Management

Members of the sales team can add information about the advertisers and the agencies that the publisher services and relate agencies to the advertisers that they work on behalf of.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44626e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44626e65 ">To add and relate accounts for advertisers and agencies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44626e65 ">
              <p>Create on Accounts</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Media Cloud Designer permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

## Create Accounts for Advertisers and Agencies

1. From the App Launcher, find and select **Accounts**.
2. Click **New** and complete these key aspects of the advertiser or agency:
    
    - Name: Enter the name that uniquely represents the advertiser or agency.
    - Type: Select whether the account is for an advertiser or agency.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)
    
    Tip If you can't find Advertiser or Agency as picklist values for the Type field, ask your Salesforce admin to add the picklist values in the Type field in the Account object.
3. If you're creating an account for a brand of an advertiser, select the advertiser's account as the parent account.
4. Save your changes.

## Create a Party Role Relationship to Represent Advertiser and Agency Relation

1. From the App Launcher, find and select **Party Role Relationships**.
2. Click **New** and complete these key aspects of the relationship:
    - Name and related role name: Enter the name of the relationship as Advertiser-Agency Relation.
    - Relationship Object Name: Select **Account Account Relationship**.
3. Save your changes.

## Relate Agencies with the Advertisers They Work For

1. From the App Launcher, find and select **Account Account Relationships**.
2. Click **New** and complete these key aspects of the advertiser and agency relationship:
    - Account: Select the account of the advertiser.
    - Related Account: Select the account of the agency.
    - Party Role Relationship: Select **Advertiser-Agency Relation**.
    - Start and end dates: Select the dates between which the agency is contracted to work on behalf of the advertiser.
    - Active: Select the checkbox if the selected agency is currently working on behalf of the advertiser.
    - Hierarchy Type: Select **Peer**.
3. Save your changes.