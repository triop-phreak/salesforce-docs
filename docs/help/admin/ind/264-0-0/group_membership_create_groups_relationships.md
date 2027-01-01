---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10ef1cf6ba008679c852f150d8afc40c235e23fc90a3586457ec4ff7d8de77c7
title: Create Groups and Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/group_membership_create_groups_relationships.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.group_membership_create_groups_relationships.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6625b2d6738ee9adfdbb0b1d30798a82d2c2f3456dce69aef23e0de55b38c62
description: Group membership includes records that represent groups and map relationships between individuals, households, groups, and organizations. Create a group, relate individuals to that group, and capture complex relationships between groups and individuals.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Groups and Relationships

Group membership includes records that represent groups and map relationships between individuals, households, groups, and organizations. Create a group, relate individuals to that group, and capture complex relationships between groups and individuals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.group_membership_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Group Membership. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3987e65">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3987e65 ">To create party relationship groups, account-contact relationships, account-account
                relationships, and contact-contact relationships:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3987e65 "><a href="https://help.salesforce.com/s/articleView?id=ind.group_membership_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Group Membership. Then learn about how your product handles permissions and how to assign them.">View
                  permissions information</a>.</td>

            </tr>
          </tbody>
        </table>

## Create a Group

Create groups for individuals, such as members of a household.

Every party relationship group relates to a business account. The party relationship group defines the business account as a group, and the business account relates to each member of the group. First, create a business account for your group, and then define it with a related party relationship group. Or create the account when you create the party relationship group.

1. From the App Launcher, find and select **Party Relationship Groups**.
2. Click **New**.
3. Specify these details.
    1. Enter a name.
    2. For Account, search for and select a business account. To create one, click **New Account**.
4. Specify these recommended details.
    1. For Category, select the option that best describes the group.
    2. For Type, select whether the group is a household.
    3. Enter a primary address.
5. If desired, enter start and end dates and a description, subtype, group income, and group size.
6. Save your changes.

## Relate Individuals to Groups

Map relationships between a group and its members by using an account-contact relationship. An individual can relate to multiple groups and play different roles in each group. For example, an individual can have two account-contact relationships—one to their household and another to their employer.

Before you create account-contact relationships, make sure that you've enabled contacts to multiple accounts and added the Related Contacts related list to the account page layout. See [Set Up Contacts to Multiple Accounts](https://help.salesforce.com/s/articleView?id=sales.shared_contacts_set_up.htm&type=5&language=en_US). In addition, add optional fields to the account contact relationship page layout. See [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).

1. From an Accounts list view, select the account for your party relationship group.
2. In the Related Contacts related list, click **Add Relationship**.
3. In the New Account Contact Relationship window, for Contact, search for and select a contact. You can add a contact or a person account.
4. For Roles, move the relevant roles to the Chosen list.
5. Specify the optional fields.
    1. To indicate that the contact is actively involved with the selected account, select **Active**.
    2. Select the start and end dates for the relationship.
    3. To indicate that the account is the contact’s primary account based on the Account Name field on the contact record, select **Direct**.
6. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-group_membership_household-264-0-0-production-enus/23c6b60b-958b-40eb-9a37-c8bb37514d17/images/icon_example.png)

Example

An individual, represented by a person account, is related to multiple groups, represented by business accounts, using account-contact relationships.

Leah Mason is the primary contact for the Mason Household business account. She’s also an employee at DreamHouse Realty. Here are the account-contact relationship records that connect her with these accounts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3987e331">Account Contact Record 1</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3987e334">Account Contact Record 2</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Account Contact Record 1" class="slds-cell-wrap" style="vertical-align:top;" headers="d3987e331 ">
                      <ul>
                        <li>Account: Mason Household</li>

                        <li>Contact: Leah Mason</li>

                        <li>Direct: Yes</li>

                        <li>Role: Decision Maker</li>

                      </ul>
                    </td>

                    <td data-label="Account Contact Record 2" class="slds-cell-wrap" style="vertical-align:top;" headers="d3987e334 ">
                      <ul>
                        <li>Account: DreamHouse Realty</li>

                        <li>Contact: Leah Mason</li>

                        <li>Direct: No</li>

                        <li>Role: Employee</li>

                      </ul>
                    </td>

                  </tr>
                </tbody>
              </table>

## Relate Groups to Groups

Map a relationship between two households, groups, or other business accounts by using account-account relationships. Then, relate a party role relationship to describe the account-account relationship.

1. From the App Launcher, find and select **Account Account Relationships**.
2. Click **New**.
3. Select the account and the related account.
4. For Party Role Relationship, search for and select the relationship that defines the two accounts. The names include the role of the selected account followed by the role of the related account, followed by AAR.
5. For Related Inverse Record, select or create the account-account relationship that has an inverse relationship with the account.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-group_membership_household-264-0-0-production-enus/23c6b60b-958b-40eb-9a37-c8bb37514d17/images/icon_note.png)
    
    Note For an account-account relationship to be inverse, we recommend that each account has a related account-account relationship where it’s selected as the Account and the other account is selected as the Related Account.
6. Select a hierarchy type. 
    - If one account is included in or dependent on the other, such as a parent business and one of its subsidiaries, select **Parent** or **Child**.
    - If the accounts aren't dependent on each other, such as a client–service provider relationship, select **Peer**.
7. Select the start and end dates for the relationship.
8. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-group_membership_household-264-0-0-production-enus/23c6b60b-958b-40eb-9a37-c8bb37514d17/images/icon_example.png)

Example

Create an account-account relationship to relate a household business account to a service provider’s business account where the household is a customer. Relate a party role relationship for the account-account relationship to describe the relationship as Customer-Service Provider. Then create an inverse account-account relationship between the service provider and the household with the party relationship role Service Provider-Customer.

The Mason household is a client of Cumulus Cloud Bank’s financial advisory services. The Mason household business account and the Cumulus Cloud Bank business account have a peer relationship.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3987e509">Account Account Relationship Record 1</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3987e512">Account Account Relationship Record 2</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Account Account Relationship Record 1" class="slds-cell-wrap" style="vertical-align:top;" headers="d3987e509 ">
                      <ul>
                        <li>Account: Mason Household</li>

                        <li>Related Account: Cumulus Cloud Bank</li>

                        <li>Party Role Relationship: Client-Advisor-AAR</li>

                        <li>Hierarchy Type: Peer</li>

                        <li>Related Inverse Record: The record in Account Account Relationship Record 2</li>

                      </ul>
                    </td>

                    <td data-label="Account Account Relationship Record 2" class="slds-cell-wrap" style="vertical-align:top;" headers="d3987e512 ">
                      <ul>
                        <li>Account: Cumulus Cloud Bank</li>

                        <li>Related Account: Mason Household</li>

                        <li>Party Role Relationship: Advisor-Client-AAR</li>

                        <li>Hierarchy Type: Peer</li>

                        <li>Related Inverse Record: The record in Account Account Relationship Record 1</li>

                      </ul>
                    </td>

                  </tr>
                </tbody>
              </table>

## Relate Individuals to Individuals

Map a relationship between two individuals by using contact-contact relationships. Connect individuals represented by person accounts or contacts. 

1. From the App Launcher, find and select **Contact Contact Relationships**.
2. Click **New Relationship**.
3. For Contact and Related Contact, select a contact or person account.
4. For Party Role Relationship, search for and select the relationship that defines the two individuals. The names include the role of the selected contact, followed by the role of the related contact, followed by CCR.
5. For Related Inverse Record, select or create the contact contact relationship record that has an inverse relationship with the contact.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-group_membership_household-264-0-0-production-enus/23c6b60b-958b-40eb-9a37-c8bb37514d17/images/icon_note.png)
    
    Note For a contact-contact relationship to be inverse, we recommend that each account has a related contact-contact relationship where it’s selected as the Contact and the other account is selected as the Related Contact.
6. Select a hierarchy type.
    - If one individual is dependent on the other, such as a biological or legal parent and child, select **Parent** or **Child**.
    - If the contacts aren't dependent on each other, such as the relationship between spouses, select **Peer**.
7. Select the start and end dates for the relationship.
8. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-group_membership_household-264-0-0-production-enus/23c6b60b-958b-40eb-9a37-c8bb37514d17/images/icon_example.png)

Example

Create a contact-contact relationship to connect a parent’s person account to their child's person account. Create a party role relationship for the contact-contact relationship that describes the relationship as Parent-Child. Create an inverse contact-contact relationship and use a Child-Parent party relationship role for the relationship.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3987e689">Contact Contact Relationship Record 1</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3987e692">Contact Contact Relationship Record 2</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Contact Contact Relationship Record 1" class="slds-cell-wrap" style="vertical-align:top;" headers="d3987e689 ">
                      <ul>
                        <li>Contact: Jo Silvas</li>

                        <li>Related Contact: Gabriel Silvas</li>

                        <li>Party Role Relationship: Parent-Child-CCR</li>

                        <li>Hierarchy Type: Parent</li>

                        <li>Related Inverse Record: The record in Contact Contact Relationship Record 2</li>

                      </ul>
                    </td>

                    <td data-label="Contact Contact Relationship Record 2" class="slds-cell-wrap" style="vertical-align:top;" headers="d3987e692 ">
                      <ul>
                        <li>Contact: Gabriel Silvas</li>

                        <li>Related Contact: Jo Silvas</li>

                        <li>Party Role Relationship: Child-Parent-CCR</li>

                        <li>Hierarchy Type: Child</li>

                        <li>Related Inverse Record: The record in Contact Contact Relationship Record 1</li>

                      </ul>
                    </td>

                  </tr>
                </tbody>
              </table>

#### See Also

- [How Education Cloud Models Groups and Relationships](https://help.salesforce.com/s/articleView?id=ind.group_membership_how_education_cloud_models_groups_relationships.htm&release=264.0.0&type=5 "Educational institutions use group membership to define relationships for the institution’s constituents. Use the objects to connect learners and their families, and the institution to departments, colleges, and services.")
- [How Financial Services Cloud Models Groups and Relationships](https://help.salesforce.com/s/articleView?id=ind.group_membership_how_fsc_cloud_models_groups_relationships.htm&release=264.0.0&type=5 "In Financial Services Cloud, use party relationship groups to organize members under a single household and to connect related households or associated business accounts, such as the member’s lawyer, financial advisor, or health insurance provider.")
- [How Nonprofit Cloud Models Groups and Relationships](https://help.salesforce.com/s/articleView?id=ind.group_membership_how_nonprofit_cloud_models_groups_relationships.htm&release=264.0.0&type=5 "Group Membership enables a nonprofit to define relationships for its stakeholders. Use the objects to map program participants and their families, donors of all types, and supporting grantmakers and other organizations.")
- [How Public Sector Solutions Models Groups and Relationships](https://help.salesforce.com/s/articleView?id=ind.group_membership_how_public_sector_solutions_models_groups_relationships.htm&release=264.0.0&type=5 "In Public Sector Solutions, use party relationship groups to organize constituents under a single household and connect related households or associated business accounts, such as the constituent’s employer or health insurance provider.")
- [_Public Sector Developer Guide_: Group Definitions (POST)](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/connect_resources_group_definitions.htm)