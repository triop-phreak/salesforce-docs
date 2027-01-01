---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac9167bb2e25c77ab10ff3a88be876b604429002a8f44a5eaff3031bec49c697
title: "Example: Manage Social and Governance Data for Affiliate Companies"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_aggregate_social_and_governance_data_for_affiliate_companies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_aggregate_social_and_governance_data_for_affiliate_companies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8501c7ae6982507af12fb97b63caf2ed70f26df7f1adb0c49a40525a70f4131
description: This example walks you through how to set up accounts for an affiliate company to manage the social and governance data .
products:
  - Net Zero
release: "264"
---
# Example: Manage Social and Governance Data for Affiliate Companies

This example walks you through how to set up accounts for an affiliate company to manage the social and governance data .

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5367e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5367e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5367e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

For example, parent company X has an affiliate relationship with companies A and B.

![Relationship between parent account and affiliates](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_expansion_account_hierarchy_affliate.png)

1. Create accounts for the parent company and the affiliates.
2. Create Experience Cloud sites for the affiliate companies.
3. Create an internal organizational unit record for the parent company.
4. Define the party-role relationships.
    
      
    | Record | Role | Related Role |
    | --- | --- | --- |
    | 1 | Parent | Affiliate |
    | 2 | Investor | Investee |
5. Define the account-account relationships between the company and the affiliates.
    
       
    | Account | Related Account | Party Relationship Type | Is Active |
    | --- | --- | --- | --- |
    | X | A | 1 | Y |
    | X | B | 1 | Y |
6. For the parent account:
    1. Create a disclosure reporting period.
    2. Create social and governance data records and associate them with the disclosure reporting period.
        
        Don’t associate the disclosure reporting period or the data records with an account.
7. For each affiliate account, use the Experience Cloud site to:
    1. Create a disclosure reporting period and select an affiliate account.
    2. Create social and governance data records and associate them with the disclosure reporting period.
        
        Don’t associate the data records with an account.
8. The parent company can generate a social and governance report, which doesn’t include the affiliates’ social and governance data.
9. Each affiliate company can generate a social and governance report that includes only the affiliate’s data.