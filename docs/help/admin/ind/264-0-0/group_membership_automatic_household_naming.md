---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6975a5160f59bb7d0e87639bbfe081a8e8e1bc23129587741b56be2de680cb3
title: Automatically Generate and Maintain Household Names and Greetings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/group_membership_automatic_household_naming.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.group_membership_automatic_household_naming.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fd036a757b3cb6a75dee61b5f7517abf0d028a1dad1fa3d0b9224dd8196cdd1
description: Keep household account names and greetings accurate and professional as family dynamics change. Define formula-based patterns, and automatically recalculate household names whenever you add, remove, or update members. Household Naming listens for changes to household membership and member details, then recalculates names in real time.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Automatically Generate and Maintain Household Names and Greetings

Keep household account names and greetings accurate and professional as family dynamics change. Define formula-based patterns, and automatically recalculate household names whenever you add, remove, or update members. Household Naming listens for changes to household membership and member details, then recalculates names in real time.

### Required Editions

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, and **Developer** editions of Nonprofit Cloud with the Automatic Household Creation and Naming add-on |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1737e77">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1737e80">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1737e77 ">To set up automatic household naming:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d1737e80 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you set up automatic household naming, complete these tasks:

- [Turn on Group Membership](https://help.salesforce.com/s/articleView?id=ind.group_membership_set_up.htm&release=264.0.0&type=5 "To create and manage relationships, turn on prerequisite settings and Group Membership. Group Membership enables the Account Account Relationship, Contact Contact Relationship, Party Role Relationship, and Party Relationship Group objects.").
- In Setup, under Account Settings, select **Allow users to relate a contact to multiple accounts**.
- Clone and activate the Recalculate Household Names on Update record-triggered flow. If your custom naming format includes fields other than LastName, FirstName, and Salutation, add those fields to the entry criteria of the cloned flow.
- Clone and activate the Recalculate Household Names on Delete record-triggered flow.

If you have an active household name template, household naming generates a name for each household account from the template's naming pattern. Household Naming looks for changes to household membership and to member details, such as first name, last name, and salutation, and then recalculates the name. You can map and activate only one template to each household account destination field at a time. You can have multiple active naming and greeting templates.

These examples show how common naming formats appear for a household with members Sam Smith and Sally Smith.

Name Format Examples  
| Naming Format | Sample Household Name |
| --- | --- |
| {LastName} Household | Smith Household |
| {each:FirstName} {LastName} Household | Sam and Sally Smith Household |
| {LastName} Family | Smith Family |
| {each:FirstName} {LastName} Family | Sam and Sally Smith Family |

1. In Setup, enter Household in the Quick Find box, and under Group Membership, select **Household Naming Settings**.
2. Turn on **Automatic Household Naming**.
3. To create a household naming template, click **New Template**.
4. Enter a name for the household template.
5. Select the **Household Account Destination Field API Name** to define the destination of the household template.
    
    Map a template to the Account Name field for automatic household naming. For greetings, map the template to any custom text field.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-group_membership_household-264-0-0-production-enus/23c6b60b-958b-40eb-9a37-c8bb37514d17/images/icon_important.png)
    
    Important Enable Field History Tracking for the Account object and track the fields that are destinations. Field History Tracking provides an audit trail to review or reverse automatic naming changes. For more information, see [Track Object Field History](https://help.salesforce.com/s/articleView?id=xcloud.tracking_field_history_for_standard_objects.htm&language=en_US).
6. To use this template for household naming or greetings, select **Active**.
    
    Only one naming template per household account destination field can be active at a time. Multiple templates for household greetings mapped to custom fields can be active as well.
7. Format the household name by using one of these methods.
    - From the Naming Pattern Formula, select a pre-defined format for the household name.
    - From the Naming Pattern Formula, select **Create Custom Format** and enter your own format in the formula editor.
8. If you’re formatting a custom household name:
    1. From the **Person Account Field**, select the field to use in the greeting.
        
        The Merge Field Value field populates with the API name of the selected field.
    2. From the **Merge Field Value**, copy the field API name and paste it into the free text area.
    3. In the free text area, add text to complete the household greeting.
        
        For example, Dear {each:Name}.
    4. To check that the syntax of your naming pattern is valid, click **Check Syntax**.
    5. To see how your custom name format renders, click **Generate Preview**.
9. In **Name Conjunction**, enter the text that joins pairs of names for the household.
    
    If there are three or more names, commas separate the names and the name conjunction joins the last two.
    
    The default value is **and**.
    
    For example, “John & Jane”, or “John and Jane”, or “John, Jane and Jacob” or “John, Jane & Jacob”.
10. In **Maximum Member Count**, enter the maximum number of members to include in a household name.
11. To replace household members beyond the maximum member count with a group term, enter the term in **Member Limit Suffix**.
    
    The default value is **Friends**.
    
    For example, for a three-person household with a maximum member count of two, the household name is John and Jane Smith without the suffix. With the suffix, the greeting is John and Jane Smith and Friends.
12. To exclude household members from automatic household naming, complete the exclusion formula for those members and check the formula syntax before you save the template.
    
    For example, exclude an AccountContactRelation by using CONTAINS({AccountContactRelation.Roles}, "Child"). Or, exclude a household member by using {Account.IsTemporaryHouseholdMember\_\_pc} == TRUE
13. Save your changes.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-group_membership_household-264-0-0-production-enus/23c6b60b-958b-40eb-9a37-c8bb37514d17/images/icon_important.png)
    
    Important If your formulas reference fields other than FirstName, LastName, and Salutation, add them to the entry criteria for the Recalculate Household Names on Update cloned flow.

Household Naming uses the active naming template to name new household accounts and to recalculate names when household membership or member details change. If you remove the last member of a household, Household Naming sets the household name to Anonymous Household.

- **[Considerations for Household Naming and Greetings](https://help.salesforce.com/s/articleView?id=ind.group_membership_household_naming_considerations.htm&release=264.0.0&type=5)**  
    Learn how Household Naming evaluates and orders household members. Review the ways to exclude members or opt an entire household out of updates. Find out which field access users need, and review other considerations.
- **[Create Households Automatically](https://help.salesforce.com/s/articleView?id=ind.group_membership_create_households_automatically.htm&release=264.0.0&type=5)**  
    Create household accounts for person accounts without writing custom code. Turn on Automatic Household Creation, and then use the Create Households for Person Accounts invocable action to control when Salesforce creates households.
- **[Automatically Sync the Primary Household Field for Person Accounts](https://help.salesforce.com/s/articleView?id=ind.group_membership_primary_household_synchronization.htm&release=264.0.0&type=5)**  
    Keep the Primary Household Field accurate on person accounts without manual updates. To populate this field automatically with a person account's primary household account, turn on Primary Household Synchronization. Synchronization looks for changes to a person account's household relationship and updates the field in real time.