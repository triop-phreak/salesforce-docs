---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f96d074aa955d087976611053423ae4c46908b4cba7e2a8fc4714ff967660557
title: Create Party Relationship Groups in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_create_party_relationship_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_create_party_relationship_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4744ba1d895765a9aee12f68b3485e7458b9214bbb3312b8dbb8475bd42d7fd5
description: Create a party relationship group to represent a group of people living together, such as a household, a co-operative, a group of spare parts dealers, or a group of vehicle accessory wholesalers. When you define a customer as a business account in Automotive Cloud, create a related Party Relationship Group record to store information about the household of the customer. Or, create a party relationship group to represent dealer groups and relate them to a dealer account. Use party relationship groups to track the lifetime value of vehicles, parts, and services that a group purchased.
products:
  - Automotive
release: "264"
---
# Create Party Relationship Groups in Automotive Cloud

Create a party relationship group to represent a group of people living together, such as a household, a co-operative, a group of spare parts dealers, or a group of vehicle accessory wholesalers. When you define a customer as a business account in Automotive Cloud, create a related Party Relationship Group record to store information about the household of the customer. Or, create a party relationship group to represent dealer groups and relate them to a dealer account. Use party relationship groups to track the lifetime value of vehicles, parts, and services that a group purchased.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28017e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28017e63 ">To create party relationship groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28017e63 ">Automotive Foundation permission set AND Group Membership permission set.</td>

          </tr>
        </tbody>
      </table>

Make sure your admin has defined picklist values for the Category and Subtype fields on the Party Relationship Group object in Object Manager.

1. From the App Launcher, find and select **Party Relationship Groups**.
2. Click **New**.
3. Search for and select an Account.
    
    If your admin has added Party Relationship Groups as a related list on the Account record page layout, and you create a record from the related list, this field is prepopulated.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)
    
    Note You must create a Business Account record before creating a party relationship group.
4. For Category, select the classification of the group, such as Staying under one roof, or Sharing meals together.
5. For Type, select the type of the group, such as a household.
6. For Subtype, specify the group subclassification.
    
    For example, if the type is household, the subtype can be nuclear family or extended family.
7. For Group Size, enter the number of members in the group.
8. For Group Income, enter the cumulative income of the members in the group.
9. For Lifetime Vehicle Purchase Count, enter the total number of vehicles that the group members purchased.
10. For Lifetime Service Purchase Count, enter the number of parts, accessories, and other services, such as warranty services, that the group members purchased.
11. For Lifetime Vehicle Purchase Value, enter the total value of the vehicles that the group members purchased.
12. For Lifetime Service Purchase Value, enter the total value of the services that the group members purchased.
13. For Lifetime Accessory Purchase Value, enter the total value of the parts and accessories that the group members purchased.
14. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example

Neo Motors has a business account record for Acme Financials Florida, a small-scale financial company that purchased a fleet of cars from Xela Automotive to transport employees. Here's how Neo Motors creates a relationship group to get visibility into the purchase history of Acme and to track the total value of cars and accessories sold to all members of Acme:

- From the App Launcher, search and select **Accounts**.
- Click the **Acme Financials Florida** account.
- On the Party Relationship Groups related list, click **New**.
- Specify these values, and then save your changes:
    - Name: Acme Financials Florida Business Group
    - Category: **Business unit**
    - Type: **Group**
    - Subtype: **Corporate**
    - Group Size: 450
    - Lifetime Vehicle Purchase Count: 25
    - Lifetime Service Purchase Value: US$40,000
    - Lifetime Accessory Purchase Value: US$1,50,000

![A party relationship group for a customer household.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_stakeholder_party_relationship_group.png)

You can also create party relationship groups quickly and easily using a guided workflow. Click New Group on the Party Relationship Groups list view page, and members, related contacts, related business accounts, and even other party relationship groups. In the same workflow, you can also specify roles and relationships among all members and groups.

#### See Also

- [_Salesforce Help_: Customize the Business Profile Page for Automotive](https://help.salesforce.com/s/articleView?id=ind.auto_household_group_data_model.htm&release=264.0.0&type=5 "To show how different relationship groups are represented in Automotive Cloud, we’ll use the example of Neo Motors, an automotive original equipment manufacturer (OEM).")