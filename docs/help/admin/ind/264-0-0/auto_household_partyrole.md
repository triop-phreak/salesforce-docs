---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed3ae976212acd1fac86e584aa012e1f354ab0f6ce4b948bcea797ca2d0d46b6
title: Create Party Role Relationships in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_household_partyrole.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_household_partyrole.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab868df9f7c99f8530933176a9f9bf91555ee5ca7cd736f6b019486eebb69975
description: Define the role of members in a household, a group, or between two participants who are related to each other by using Party Role Relationship records.. An automotive manufacturer or dealer must track different types of relationships that are important to their customers. Some relationships are reciprocal, such as parent-child relationships in a household, or the service provider and service benefactor relationship between a repair shop and the vehicle owner. Other relationships can be linear, such as the relationship between two person accounts who are members of the same co-operative living society and are neighbors.
products:
  - Automotive
release: "264"
---
# Create Party Role Relationships in Automotive Cloud

Define the role of members in a household, a group, or between two participants who are related to each other by using Party Role Relationship records.. An automotive manufacturer or dealer must track different types of relationships that are important to their customers. Some relationships are reciprocal, such as parent-child relationships in a household, or the service provider and service benefactor relationship between a repair shop and the vehicle owner. Other relationships can be linear, such as the relationship between two person accounts who are members of the same co-operative living society and are neighbors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15013e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15013e63 ">To create party role relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15013e63 ">Automotive Foundation permission set AND Group Membership permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Party Role Relationships**.
2. Click **New.**
3. For Role Name, enter the primary role in the relationship.
4. For Related Role Name, enter the secondary role that’s in the relationship.
5. For Relationship Object Name, select either **Account Account Relationship** or **Contact Contact Relationship**.
6. If the relationship isn’t reciprocal, or if one reciprocal role has already been created with this selection, select **Create Inverse Role Automatically**.
7. For Related Inverse Record, select the reciprocal role record if you’ve already created it.
8. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example

Scenario: A reciprocal relationship exists between two accounts, but the relationship must be created manually.

- Record 1
    - Role Relationship Record: Household-Law Firm-AAR
    - Role Name: Household
    - Related Role Name: Law Firm
    - Relationship Object Name: Account Account Relationship
    - Create Inverse Role Automatically: Yes
    - Related Inverse Record: Leave it blank, gets autopopulated with Record 2's name
- Record 2 is automatically created when you create Record 1
    - Role Relationship Record: Law Firm-Household-AAR
    - Role Name: Law Firm
    - Related Role Name: Household
    - Relationship Object Name: Account Account Relationship
    - Create Inverse Role Automatically: No
    - Related Inverse Record: Household-Law Firm-AAR

Scenario: Two contacts don’t have a reciprocal relationship because both participants have the same role in the relationship.

- Role Name: Colleague
- Related Role Name: Colleague
- Relationship Object Name: Contact Contact Relationship
- Create Inverse Role Automatically: No
- Related Inverse Record: Leave it blank

Scenario: Two contacts have a reciprocal relationship, and the related role can be created automatically.

- Record 1
    - Role Relationship Record: Husband-Wife-CCR
    - Role Name: Husband
    - Related Role Name: Wife
    - Relationship Object Name: Contact Contact Relationship
    - Create Inverse Role Automatically: No
    - Related Inverse Record: Leave it blank, gets autopopulated with Record 2's name
- Record 2
    - Role Relationship Record: Wife-Husband-CCR
    - Role Name: Wife
    - Related Role Name: Husband
    - Relationship Object Name: Contact Contact Relationship
    - Create Inverse Role Automatically: No
    - Related Inverse Record: Husband-Wife-CCR

Scenario: Two accounts don’t have a reciprocal relationship because both participants have the same role in the relationship.

- Role Name: Sales Dealer
- Related Role Name: Sales Dealer
- Relationship Object Name: Account Account Relationship
- Create Inverse Role Automatically: No
- Related Inverse Record: Leave it blank

#### See Also

- [_Salesforce Help_: How Groups and Households Are Modeled in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_household_group_data_model.htm&release=264.0.0&type=5 "To show how different relationship groups are represented in Automotive Cloud, we’ll use the example of Neo Motors, an automotive original equipment manufacturer (OEM).")