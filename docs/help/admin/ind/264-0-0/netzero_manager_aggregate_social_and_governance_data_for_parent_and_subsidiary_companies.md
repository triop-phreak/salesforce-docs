---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf74a0fde8fa17940adecbdf8b002dec2a8c424d8c15ac9bca93f7c4c5c8a056
title: "Example: Manage Social and Governance Data for Parent and Subsidiary Companies"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_aggregate_social_and_governance_data_for_parent_and_subsidiary_companies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_aggregate_social_and_governance_data_for_parent_and_subsidiary_companies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e0dc0338905d9cc05e43895293fb3d19b2ca985e4095de60e78144afb624212
description: This example walks you through how to set up accounts for a parent company and its subsidiaries to generate social and governance data reports. The parent and subsidiary data isn’t aggregated.
products:
  - Net Zero
release: "264"
---
# Example: Manage Social and Governance Data for Parent and Subsidiary Companies

This example walks you through how to set up accounts for a parent company and its subsidiaries to generate social and governance data reports. The parent and subsidiary data isn’t aggregated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11580e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11580e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11580e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

For example, parent company X has full ownership and financial control of companies A and B.

![Relationship between parent account and subsidiaries](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_expansion_account_hierarchy.png)

1. Create accounts for the parent company and the subsidiaries.
2. Create an internal organizational unit record for the parent company.
3. Define the party-role relationships.
    
      
    | Record | Role | Related Role |
    | --- | --- | --- |
    | 1 | Parent | Subsidiary |
    | 2 | Franchisor | Franchisee |
4. Define the account-account relationship for the hierarchy and relationships between the company and its subsidiaries.
    
       
    | Account | Related Account | Party Relationship Type | Is Active |
    | --- | --- | --- | --- |
    | X | A | 1 | Y |
    | X | B | 1 | Y |
5. For parent account X:
    1. Create a disclosure reporting period.
    2. Create social and governance data records and associate them with the disclosure reporting period.
        
        Don’t associate the disclosure reporting period or the data records with an account.
6. For each subsidiary account:
    1. Create a disclosure reporting period and don’t select an affiliate account.
    2. Create social and governance data records, associate them with the disclosure reporting period, and select a subsidiary account.
7. Generate a social and governance report associated with the selected parent or child account.