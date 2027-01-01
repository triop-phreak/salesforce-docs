---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8474398800cf5868063b897454241da907a3eaa6836faf9b94b1154cf091cd48
title: Merge Duplicate Accounts in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/account_merge_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.account_merge_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d20b3e32541eec0b99fc2bee09512ca0aa6e6482acab96a291b6d3731525475
description: Merge duplicate accounts in Lightning Experience.
products:
  - Sales Cloud
release: "264"
---
# Merge Duplicate Accounts in Lightning Experience

Merge duplicate accounts in Lightning Experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52764e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52764e79 ">To view business or person accounts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52764e79 ">Read on business or person accounts</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52764e79 ">To merge business or person accounts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52764e79 ">
              <p>Delete on business or person accounts</p>
              <p>AND</p>
              <p style="margin-bottom:0;">You must be a Salesforce
                admin, the account owner, or a user above the account owner in the role
                hierarchy</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note  If duplicate accounts aren’t getting flagged, see [Standard Account Matching Rule](https://help.salesforce.com/s/articleView?id=sales.matching_rules_standard_account_rule.htm&language=en_US) in Salesforce Help to learn how Salesforce identifies duplicate records. Work with your Salesforce admin to fine-tune your matching rules if necessary. 

1. Open an account record. If duplicates exist for that record, you see a message. To see the duplicate records, click **View Duplicates**.
    
    ![An account record, with a button to view potential duplicates](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/merge_accounts_step_0_2023.png)
    
    You can merge business accounts or person accounts. You can’t merge business and person accounts with each other.
2. Select up to three account records to merge. Click **Next**.
    
    ![Two duplicate account records](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/merge_accounts_step_1_2023.png)
3. Select one account record as the principal record. Salesforce retains any data in hidden or read-only fields, such as sharing settings, from the primary record. Then, select any other field values that you want to keep and click **Next**.
    
    ![Two potential duplicate account records, with options to select field values from each](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/merge_accounts_step_2_2023.png)
4. Confirm your choices and merge.
    
    ![Merge confirmation for person accounts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/merge_accounts_step_3_2023.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note To merge accounts that are not detected by duplicate rules, use the merge tool in Salesforce Classic. See [Merge Duplicate Accounts in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.account_merge_classic.htm&language=en_US) in Salesforce Help.

#### See Also

- [Manage Duplicate Records](https://help.salesforce.com/s/articleView?id=sales.managing_duplicates_overview.htm&type=5&language=en_US)
- [Standard Account Matching Rule](https://help.salesforce.com/s/articleView?id=sales.matching_rules_standard_account_rule.htm&type=5&language=en_US)
- [Things to Know About Matching Rules](https://help.salesforce.com/s/articleView?id=sales.matching_rules_overview.htm&type=5&language=en_US)
- [Considerations for Merging Duplicate Accounts](https://help.salesforce.com/s/articleView?id=sales.account_merge_considerations.htm&release=264.0.0&type=5 "Review these considerations before merging duplicate account records.")
- [Merge Duplicate Accounts in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.account_merge_classic.htm&release=264.0.0&type=5 "Merge duplicate accounts in Salesforce Classic.")