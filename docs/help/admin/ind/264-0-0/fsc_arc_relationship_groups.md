---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ca8748e716589c367e66664947d2a8f6497c9dac6176833b1c959953a820ebc
title: Explore Relationship Groups with ARC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_arc_relationship_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_arc_relationship_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1369187ebfc3b581bb43fad4bad40ff2f065fb24b48a0c0979c780d7d0ca9369
description: Actionable Relationship Center (ARC) displays different kinds of account and contact relationships in one convenient interface.
products:
  - Financial Services
release: "264"
---
# Explore Relationship Groups with ARC

Actionable Relationship Center (ARC) displays different kinds of account and contact relationships in one convenient interface.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

To view the Financial Services Cloud relationship cards on an ARC graph, you must install the Financial Services Cloud Managed Package.

Relationships can be complicated. ARC helps users understand relationships among people and businesses by presenting them in a convenient and interactive display component. ARC displays the following types of account relationships and other related records:

1. Account-account relationships. Relationships between accounts are categorized by the predefined Association Types:
    - Group: indicates that a first Account is a group that contains other accounts. For example, a parent company account can have a Group relationship with one or more subsidiary accounts.
    - Member: Indicates that the first account belongs to the second account in some way. For example, a person account can have a Member relationship to a household account.
    - Peer: Indicates that the first and second accounts are related, but don’t contain or control each other. For example, a business account can have a Peer relationship to another business that is an important supplier.
2. Account-contact relationships. For example, a business can have an account-contact relationship with a person account that is its employee. ARC shows account-contact relationships that relate to person account record types, but not to individual record types.
3. Related lists of other records. The lists that are shown differ based on the type of record that is selected in the ARC interface.

The following tables describe the relationship cards displayed in ARC for each type of selected record.

Relationship Cards for Households   
| Card | Relationship (Association Type) | Description |
| --- | --- | --- |
| **Group Relationships** | Account-account relationship (Group) | Lists accounts that are contained within a parent account, such as subsidiaries controlled by a parent company. |
| **Related Accounts** | Account-account relationship (Peer) | Lists accounts that have non-hierarchical associations to the selected account, such as a supplier companies. |
| **Member Relationships** | Account-contact relationship (Member) | Lists accounts that are currently tied to a parent account, such as a trust that holds assets for the household. |
| **Members** | Account-contact relationship, where the contact is a Person Account record | Lists person accounts that fulfill a specified role for the selected account. |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Relationship Cards for Business Accounts">
        <caption>Relationship Cards for Business Accounts</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d352112e202">Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d352112e205">Relationship (Association Type)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d352112e208">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d352112e202 ">
              <strong>Group Relationships</strong>
            </td>

            <td data-label="Relationship (Association Type)" class="slds-cell-wrap" style="vertical-align:top;" headers="d352112e205 ">Account-account relationship (Group)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d352112e208 ">Lists accounts that are contained within a parent account, such as subsidiaries
              controlled by a parent company.</td>

          </tr>
          <tr class="">
            <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d352112e202 ">
              <strong>Related Contacts </strong>
            </td>

            <td data-label="Relationship (Association Type)" class="slds-cell-wrap" style="vertical-align:top;" headers="d352112e205 ">Account-contact relationship, where the contact is a Person Account
              record</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d352112e208 ">
              <p>Lists person accounts that fulfill a specified role for the selected
                account.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This card doesn’t display standard contacts that look up to
                    accounts. To view contacts that look up to accounts in ARC, add the Contacts
                    related list to the page layout that you use to display Account (Business)
                    objects.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d352112e202 ">
              <strong>Related Accounts</strong>
            </td>

            <td data-label="Relationship (Association Type)" class="slds-cell-wrap" style="vertical-align:top;" headers="d352112e205 ">Account-account relationship (Peer)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d352112e208 ">Lists accounts that have non-hierarchical associations to the selected account,
              such as supplier companies.</td>

          </tr>
          <tr class="">
            <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d352112e202 ">
              <strong>Member Relationships</strong>
            </td>

            <td data-label="Relationship (Association Type)" class="slds-cell-wrap" style="vertical-align:top;" headers="d352112e205 ">Account-account relationship (Member)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d352112e208 ">Lists accounts that are currently tied to a parent account.</td>

          </tr>
        </tbody>
      </table>

Relationship Cards for Person Accounts   
| Card | Relationship (Association Type) | Description |
| --- | --- | --- |
| **Households** | Account-contact relationship (Group) | Lists household accounts that are related to the selected person account, such as households that the person belongs to. |
| **(Other Group-Enabled Record Types)** | Account-contact relationship (Group) | Displays an extra card for each group-enabled account record type (in addition to Household) that the person belongs to. |
| **Related Contacts** | Contact-contact relationship | Lists other contacts that fulfill a specified role for the selected person account. |
| **Related Accounts** | Account-contact relationship (Member) | Lists other accounts associated with the person account, such as a business account that is the person’s employer. |

#### See Also

- [_Salesforce Help_ : What Is a Group?](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_group.htm&type=5&language=en_US)
- [_Salesforce Help_ : What is a Relationship?](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_relationship.htm&type=5&language=en_US)
- [_Salesforce Help_ : Set Up Association Types](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_association_types.htm&type=5&language=en_US)
- [_Salesforce Help_ : View and Manage Related Lists with ARC](https://help.salesforce.com/s/articleView?id=ind.fsc_arc_related_lists.htm&type=5&language=en_US)