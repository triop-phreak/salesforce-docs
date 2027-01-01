---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdee8c652289b93ab4da54efaf87ccf18f281d995b47d4c2224decb11ec61013
title: Considerations for Merging Duplicate Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/account_merge_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.account_merge_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd59ddb1c04d16ee390c63c722d8e843c64e11ab764da98eb0ff0fb9b06edd0b
description: Review these considerations before merging duplicate account records.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Merging Duplicate Accounts

Review these considerations before merging duplicate account records.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Business accounts available in: <strong>All</strong> Editions except
              <strong>Database.com</strong>
            </p>
            <p style="margin-bottom:0;">Person accounts available in: <strong>Professional</strong>,
              <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

[![Watch Video Demo](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/resources-global/_corporate/images/play_btn.png)Merging Duplicate Accounts: Tips and Gotchas (Salesforce Classic)](https://salesforce.vidyard.com/watch/QcK0SLnypaQZFEGn9wePnA)

## General

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25%"> <col style="width:75%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Account Hierarchy</td><td class="slds-cell-wrap" style="vertical-align:top;">In Lightning Experience, you can select which account to retain as the principal record. In Salesforce Classic, the merged account retains the account hierarchy from the principal record.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Brands</td><td class="slds-cell-wrap" style="vertical-align:top;">When accounts containing brands are merged, the brand associated with the principal account is retained. Brands associated with non-principal accounts are moved to the Recycle Bin, even if there’s no brand associated with the remaining principal account.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Divisions</td><td class="slds-cell-wrap" style="vertical-align:top;">If divisions are enabled, the merged account is assigned to the division from the principal record unless you select otherwise.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Hidden and Read-Only Fields</td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce retains any data in hidden or read-only fields, such as sharing settings, from the principal record. Hidden fields aren't shown while you merge. A merged record retains the Created By user and Created Date from the oldest record merged, regardless of which record is the principal. The record shows the merge date as the Last Modified By date.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Mobile Device Support</td><td class="slds-cell-wrap" style="vertical-align:top;"><span id="account_merge_considerations__merging_accounts_mobile_gaps"><a name="account_merge_considerations__merging_accounts_mobile_gaps"></a>You can't use the Salesforce mobile app to merge duplicate accounts.</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Non-Principal Accounts</td><td class="slds-cell-wrap" style="vertical-align:top;">The non-principal accounts are moved to the Recycle Bin.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Redundant Relationships</td><td class="slds-cell-wrap" style="vertical-align:top;">If you try to merge accounts that are indirectly related to the same contact, Salesforce displays a message suggesting that you remove the redundant relationships. On account records, indirect relationships are managed from the Related Contacts related list.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Related Items, Chatter Feeds, and Attachments</td><td class="slds-cell-wrap" style="vertical-align:top;">When duplicate records are related to items such as campaigns or activities, Salesforce relates the items to the merged record, with some exceptions. Chatter feeds are retained from the principal record only. Salesforce Files attached in the Chatter feed or in the Files related list are retained in the merged record.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Relationship Groups</td><td class="slds-cell-wrap" style="vertical-align:top;">Lightning Experience doesn't support merging of accounts associated with relationship groups.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Sharing Rules</td><td class="slds-cell-wrap" style="vertical-align:top;">In Professional, Enterprise, Unlimited, Performance, or Developer Edition orgs, sharing rules are applied to the merged account. Also, manual sharing from the principal record is applied to the merged account.</td></tr></tbody></table>

## Team Members

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Permission to Merge on Teams</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">To merge accounts to which a team member has greater record level access, you
              must have the Modify All Data permission on accounts. For example, suppose that
              you're the account owner but an account team member has more access on one or more
              child account records. To merge those accounts, you need the Modify All Data
              permission.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Team Members from Non-Principal Accounts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>The merged account retains all the team members from non-principal accounts, even if
                the members are from different teams.</p>
              <p style="margin-bottom:0;">You can only merge accounts when team members from non-principal accounts have no
                values in unique custom fields. Before merging, either remove the unique flag from
                any custom fields, or clear any values from unique custom fields on the team
                member accounts.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Person Accounts

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25%"> <col style="width:75%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Contact Point Objects</td><td class="slds-cell-wrap" style="vertical-align:top;">Contact point objects don't support merging. Relationships between contact point objects and person accounts are lost after a merge.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Customer-Enabled Person Accounts</td><td class="slds-cell-wrap" style="vertical-align:top;">When merging a customer-enabled person account with a person account that isn't customer-enabled, the customer-enabled account must be the principal record.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Person Accounts and Business Accounts in Salesforce Classic</td><td class="slds-cell-wrap" style="vertical-align:top;">In Salesforce Classic, if person accounts are enabled in your org, both business accounts and person accounts are returned when you search for duplicates. However, you can't merge a person account with a business account or the opposite. Person accounts show the person account icon (<span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/perAccounts16.png" alt="Person Account"></span>).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Portal Support</td><td class="slds-cell-wrap" style="vertical-align:top;"><span id="account_merge_considerations__PersonNoMerge"><a name="account_merge_considerations__PersonNoMerge"></a>You can't merge person accounts that are enabled to use portal or Experience Cloud site users.</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Redundant Relationships</td><td class="slds-cell-wrap" style="vertical-align:top;">In Salesforce Classic, if you try to merge person accounts that are indirectly related to the same contact or account, Salesforce displays a message suggesting you remove the redundant relationships. Indirect relationships with accounts and indirect relationships with contacts are evaluated separately. If you have conflicts with both, you must resolve them separately.</td></tr></tbody></table>

## Experience Cloud Sites

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Contacts Associated with Multiple Experience Cloud Sites</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>When you merge accounts that have contacts associated with multiple sites of the
                same type, a contact's access to a specific site doesn't change. A site user's
                profile determines the site that they can access.</p>
              <p style="margin-bottom:0;">If two person accounts are merged and the profile for each account grants access
                to different sites, the resulting account can only access the principal account's
                site.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Experience Cloud Site Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span id="account_merge_considerations__MergePortalAccounts"><a name="account_merge_considerations__MergePortalAccounts"><!-- --></a>When you merge accounts that have contacts associated
                with a site, the contacts must belong to the same type of site.</span>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Including Site-Associated Contacts in Merged Record</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span id="account_merge_considerations__EnsurePortalAccountMerge"><a name="account_merge_considerations__EnsurePortalAccountMerge"><!-- --></a>To ensure that the merged account includes
                contacts associated with a site, select the account with site users as the
                principal record.</span>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Partner Accounts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>When you merge a non-partner account with a partner account, the partner account
                must be selected as the principal record.</p>
              <p style="margin-bottom:0;">When you merge a partner account with a non-partner account, the owner can't be
                changed.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Permission</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span id="account_merge_considerations__MergePortalsPerm"><a name="account_merge_considerations__MergePortalsPerm"><!-- --></a>To merge accounts associated with sites, you must have the
                Manage External Users permission. You also need permissions to delete accounts and
                edit related records such as opportunities and contacts.</span>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Partner Accounts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>When you merge a non-partner account with a partner account, the partner account must
                be selected as the principal record.</p>
              <p style="margin-bottom:0;">When you merge a partner account with a non-partner account, the owner can't be
                changed.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Enterprise Territory Management

- If a territory was manually assigned to one of the merged accounts (for models in all states), the territory is manually added to the merged account.
- Account assignment rules run on the merged account for the active territory model only if you select Default for the Evaluate this account against territory rules on save checkbox on the applicable account page layout's layout properties.
- If the merged value of Exclude from territory assignment rules = true, then:
    - Territory assignment rules aren't evaluated even if the Default checkbox for the Evaluate this account against territory rules on save checkbox is selected on the applicable account page layout's layout properties.
    - Existing rule-based territory associations in the active model are removed from the merged account.
- For territory models in non-active states (Planning or Archived), rule-based associated territories don't change on the merged account. This is true even if the merged account field values don't match the rules.

#### See Also

- [Merge Duplicate Accounts in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.account_merge_lex.htm&release=264.0.0&type=5 "Merge duplicate accounts in Lightning Experience.")
- [Merge Duplicate Accounts in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.account_merge_classic.htm&release=264.0.0&type=5 "Merge duplicate accounts in Salesforce Classic.")