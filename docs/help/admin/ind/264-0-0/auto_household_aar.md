---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae3b2ae1bfe290b7164c7a695c882aa73d3135550a246ca846e19b18b663a826
title: Create Account Account Relationships in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_household_aar.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_household_aar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab67d8f71eb863235336463c32a0a17a6948e868f51a171a91488cf9579031bd
description: Define a relationship between two business accounts by using Account Account Relationship records. An automotive manufacturer or dealer must track the relationship between different types of accounts. For example, two households can be related if members of these households are in a marital relationship. Or, a bank can be related to a customer because the customer has taken a car loan from that bank. A service dealer account can be related to a housing community account, which in turn has multiple individual household accounts. Create account account relationships to relate parent and child accounts or peer accounts.
products:
  - Automotive
release: "264"
---
# Create Account Account Relationships in Automotive Cloud

Define a relationship between two business accounts by using Account Account Relationship records. An automotive manufacturer or dealer must track the relationship between different types of accounts. For example, two households can be related if members of these households are in a marital relationship. Or, a bank can be related to a customer because the customer has taken a car loan from that bank. A service dealer account can be related to a housing community account, which in turn has multiple individual household accounts. Create account account relationships to relate parent and child accounts or peer accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75245e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75245e63 ">To create account account relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75245e63 ">Automotive Foundation permission set AND Group Membership permission
              set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Account Account Relationships**.
2. Click **New**.
3. Select the account and the related account.
4. For Party Role Relationship, select a record that defines the relationship between the two accounts.
    
    Select a record that has the relationship object name as Account Account Relationship.
5. For Related Inverse Record, select the account record that has a reciprocal relationship with the account.
6. Select the hierarchy type as Parent, Child, or Peer.
7. Select the start and end dates for the relationship.
8. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example

Scenario: Two business accounts are related in a parent-child hierarchy. Here are the key details.

- Record 1
    - Account: Lakeside Housing Community
    - Related Account: Leah Mason’s Household
    - Hierarchy Type: Parent
- Record 2
    - Account: Leah Mason’s Household
    - Related Account: Lakeside Housing Community
    - Hierarchy Type: Child

Scenario: Two business accounts have a peer-to-peer relationship between them.

- Record 1
    - Account: James North Household
    - Related Account: BlackRobe Legal Representatives
    - Hierarchy Type: Peer
- Record 2
    - Account: BlackRobe Legal Representatives
    - Related Account: James North Household
    - Hierarchy Type: Peer

Scenario: Multiple business accounts have a hierarchical parent-child relationship. The Rose Household within the Lakeside Housing Community has rented one of their homes to the Fairview Household.

- Record 1
    - Account: Rose Household
    - Related Account: Lakeside Housing Community
    - Hierarchy Type: Child
- Record 2
    - Account: Lakeside Housing Community
    - Related Account: Rose Household
    - Hierarchy Type: Parent
- Record 3
    - Account: Rose Household
    - Related Account: Fairview Household
    - Hierarchy Type: Parent
- Record 4
    - Account: Fairview Household
    - Related Account: Rose Household
    - Hierarchy Type: Child

#### See Also

- [_Salesforce Help_: How Groups and Households Are Modeled in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_household_group_data_model.htm&release=264.0.0&type=5 "To show how different relationship groups are represented in Automotive Cloud, we’ll use the example of Neo Motors, an automotive original equipment manufacturer (OEM).")