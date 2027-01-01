---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c1b7f95b4107d2a285bcc645afcae297a5a88301008d46089015b58393a3aa7
title: Create Account Contact Relationships in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_household_acr.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_household_acr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b60f605a8d0d00b37e837e951346e2b54bb9dd161a22d9c13923b6aceef67e48
description: Define relationships of people with multiple households or groups by using Account Contact Relationship records. An automotive manufacturer or dealer must track how the contact is related to each account. For example, a person belongs to two separate household business accounts because their parents are separated. Or, a financial consultant is a primary contact at a captive finance account where he’s an employee, and also a related contact for a household account who uses the services of the consultant. Create account contact relationships to relate a contact with multiple accounts.
products:
  - Automotive
release: "264"
---
# Create Account Contact Relationships in Automotive Cloud

Define relationships of people with multiple households or groups by using Account Contact Relationship records. An automotive manufacturer or dealer must track how the contact is related to each account. For example, a person belongs to two separate household business accounts because their parents are separated. Or, a financial consultant is a primary contact at a captive finance account where he’s an employee, and also a related contact for a household account who uses the services of the consultant. Create account contact relationships to relate a contact with multiple accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83816e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83816e63 ">To create account contact relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83816e63 ">Automotive Foundation permission set AND Group Membership permission set.</td>

          </tr>
        </tbody>
      </table>

Make sure that your admin has enabled **Allow users to relate a contact to multiple accounts** in Account Settings and added the Related Contacts related list to the Account page layout. For details, see [Set Up Contacts to Multiple Accounts](https://help.salesforce.com/s/articleView?id=sales.shared_contacts_set_up.htm&type=5&language=en_US).

1. From the App Launcher, find and select **Accounts**.
2. Select an Account record and go to the Related tab.
    
    You can create an account contact relationship for both business and person accounts.
3. On the Related Contacts related list, click **Add Relationship**.
4. For Contact, select the person that’s related to the account.
5. To indicate whether the contact is actively involved with the selected account, select **Active**.
6. For Role, move the relevant roles to the Chosen list.
    
    Your admin can update the picklist values for Role.
7. Select the start and end dates for the relationship.
8. Save your changes.
    
    The Direct read-only checkbox indicates whether the account is the contact’s primary account, based on the Account Name field on the contact record.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example

John Smith is the primary contact record related to the Smith Household account record. He’s also a banker who works at Acme Financials. Neo Motors wants to associate John Smith with both the Smith Household account and the Acme Financials account because both accounts have purchased vehicles from Neo Motors, and John is a key member in both. Here are the two Account Contact Relationship records.

- Record 1
    - Account: Smith Household
    - Contact: John Smith
    - Direct: Yes
    - Role: Decision Maker
- Record 2
    - Account: Acme Financials
    - Contact: John Smith
    - Direct: No
    - Role: Employee

#### See Also

- [_Salesforce Help_: How Groups and Households Are Modeled in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_household_group_data_model.htm&release=264.0.0&type=5 "To show how different relationship groups are represented in Automotive Cloud, we’ll use the example of Neo Motors, an automotive original equipment manufacturer (OEM).")