---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d998b092c2698c249350d5ef4c6b2c85f8db87d9f958e01889d98fb0626fd401
title: Create Account Account Relationships for Rebate Program Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_accountaccountrelationship.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_accountaccountrelationship.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c91b77dec49b33be758eb5906dfb60deb0447ebaf1a3599fd290bf0a486ef4b
description: Define a relationship between two business accounts by creating Account Account Relationship records. You can relate parent and child accounts or peer accounts. For example, a distributor and its regional subsidiary can be related with each other in a parent-child relationship. Create account account relationships between a distributor or a ship-to partner and their child accounts to validate the ship and debit claims submitted by a child account.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create Account Account Relationships for Rebate Program Members

Define a relationship between two business accounts by creating Account Account Relationship records. You can relate parent and child accounts or peer accounts. For example, a distributor and its regional subsidiary can be related with each other in a parent-child relationship. Create account account relationships between a distributor or a ship-to partner and their child accounts to validate the ship and debit claims submitted by a child account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Ship and Debit Process Management enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29061e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29061e66 ">Create account account relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29061e66 ">Ship and Debit Process Management Admin permission set </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Account Account Relationships**.
2. Click **New**.
3. Select the account and the related account.
4. For Party Role Relationship, select a record that defines the relationship between the two accounts.
    
    Select a record that has the relationship object name as Account Account Relationship.
5. For Related Inverse Record, select the account record that has a reciprocal relationship with the account.
6. Select Parent, Child, or Peer as the hierarchy type.
7. Select the start and end dates of the relationship.
8. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example

Winvidia Distributors has two regional subsidiaries: Winvidia Tanzania and Winvidia Cuba.

Here are the key details of the records for the relationship between Winvidia Distributors and Winvidia Tanzania.

- Record 1
    - Account: Winvidia Distributors
    - Related Account: Winvidia Tanzania
    - Party Role Relationship: Distributor-Regional Subsidiary-AAR
    - Hierarchy Type: Parent
- Record 2
    - Account: Winvidia Tanzania
    - Related Account: Winvidia Distributors
    - Party Role Relationship: Regional Subsidiary-Distributor-AAR
    - Hierarchy Type: Child

Here are the key details of the records for the relationship between Winvidia Distributors and Winvidia Cuba.

- Record 3
    - Account: Winvidia Distributors
    - Related Account: Winvidia Cuba
    - Party Role Relationship: Distributor-Regional Subsidiary-AAR
    - Hierarchy Type: Parent
- Record 4
    - Account: Winvidia Cuba
    - Related Account: Winvidia Distributors
    - Party Role Relationship: Regional Subsidiary-Distributor-AAR
    - Hierarchy Type: Child

Here are the key details of the records for the relationship between Winvidia Tanzania and Winvidia Cuba.

- Record 5
    - Account: Winvidia Tanzania
    - Related Account: Winvidia Cuba
    - Party Role Relationship: Regional Subsidiary-Regional Subsidiary-AAR
    - Hierarchy Type: Peer
- Record 6
    - Account: Winvidia Cuba
    - Related Account: Winvidia Tanzania
    - Party Role Relationship: Regional Subsidiary-Regional Subsidiary-AAR
    - Hierarchy Type: Peer