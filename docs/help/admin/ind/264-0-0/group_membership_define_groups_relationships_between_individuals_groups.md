---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 644910865904563406e82003e82968e91b1b7f9e3c3199d1cb1b7948318eb379
title: Define Groups and Relationships Between Individuals and Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/group_membership_define_groups_relationships_between_individuals_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.group_membership_define_groups_relationships_between_individuals_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc31c418d1f42b119411cb2564c71ee6616272ba778ef883aa572074185a47fd
description: Set up details about the types of groups and relationships common to your organization. To describe groups with greater nuance, use categories and subtypes. Create common role and relationship definitions for contacts and accounts.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Define Groups and Relationships Between Individuals and Groups

Set up details about the types of groups and relationships common to your organization. To describe groups with greater nuance, use categories and subtypes. Create common role and relationship definitions for contacts and accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.group_membership_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Group Membership. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2389e68">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2389e68 ">To edit picklists:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2389e68 ">Customize Application</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2389e68 ">To create party role relationships:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2389e68 "><a href="https://help.salesforce.com/s/articleView?id=ind.group_membership_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Group Membership. Then learn about how your product handles permissions and how to assign them.">View
                  permissions information</a>.</td>

            </tr>
          </tbody>
        </table>

## Define Group Categories and Subtypes

Party relationship groups designate a business account as a household or a group, which you select from the object's Type field. To further categorize groups, create values for the Category and Subtype picklists. These fields help you report on different classifications of groups and better understand group relationships.

1. From the object management settings for party relationship groups, go to **Fields & Relationships**.
2. Click **Category**.
3. In Category Picklist Values, click **New**.
4. On separate lines, enter the values for the picklist. For example, enter Live Together and Eat Meals Together.
5. Save your changes.
6. Repeat these steps to create values for the Subtype picklist field. For example, create the Subtype values Nuclear Family and Extended Family.

## Define Roles for Individuals in Groups

Use the Role field on an account-contact relationship to describe an individual’s relationship to a group or organization. Create picklist values to suit your needs.

1. From the object management settings for account contact relationship, go to **Fields & Relationships**.
2. Click **Roles**.
3. In Roles Picklist Values, click **New**.
4. On separate lines, enter the values for the picklist. For example, enter Primary Advisor and Preferred Technician.
5. Save your changes.

## Define Relationships Between Individuals and Relationships Between Groups

Party role relationships describe relationships between two accounts or between two contacts. Create and maintain party role relationships that describe the relationships between individuals, organizations, households, and groups.

Some party role relationships require inverse records to represent both sides of a relationship. Mapping an inverse relationship is optional but helpful to capture different transactions between parties and review a relationship from either party’s record page. For example, create inverse party role relationships for parent-child relationships in a household, or for a vehicle repair shop and the vehicle owner’s household. In the parent-child example, create a parent-child party role relationship, and a child-parent party role relationship to map the relationship in both directions. Both of these party role relationships can be created at the same time by selecting Create Inverse Role Automatically.

Other relationships, such as the relationship between colleagues or neighbors, don’t require inverse party role relationships. In these situations, you need only one party relationship role, because a colleague-colleague or neighbor-neighbor party role relationship represents both sides of the relationship.

1. From the App Launcher, find and select **Party Role Relationships**.
2. Click **New**.
3. Enter a role name, such as Father or Parent Company.
4. Enter a related role name, such as Daughter or Subsidiary Company.
5. Select a relationship object name. For a father-daughter relationship, for example, select **Contact Contact Relationship**. For a parent-subsidiary relationship, select **Account Account Relationship**.
6. To create the inverse role relationship (of daughter-father, in our example), select **Create Inverse Role Automatically**.
7. Save your changes.