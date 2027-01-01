---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eed834c50efdd444f9e1219aaf5306a2cead9e7bebc7e43da4687739a2b651cf
title: Create a Household Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_households_create_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_households_create_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93f63840dfa6527282849c9e3ab995b3fab1a72d65759b517a5176651786928b
description: Before your users can create households, complete the prerequisite tasks and build a household configuration in Setup. The configuration controls which fields and record types appear during household creation, including primary member details, member relationships, household account information, and record type.
products:
  - Financial Services
release: "264"
---
# Create a Household Configuration

Before your users can create households, complete the prerequisite tasks and build a household configuration in Setup. The configuration controls which fields and record types appear during household creation, including primary member details, member relationships, household account information, and record type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

The Households setup page guides you through the configuration in one place, giving you the flexibility to navigate between steps in any order. However, before you click Save & Sync, complete and save all prerequisite tasks and creation settings individually to apply your changes.

## Complete Prerequisite Tasks

Before you configure household creation settings, complete the prerequisite tasks to prepare your org. Enable org preferences, set up person accounts, define roles and relationships, create record types, and assign permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d233852e88">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233852e88 ">To turn on Households: </td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233852e88 ">Manage Household Configurations permission</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233852e88 ">To turn on Group Membership: </td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233852e88 ">Group Membership user permission</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233852e88 ">To turn on Context Definitions: </td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233852e88 ">Context Service Admin permission set</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233852e88 ">To turn on Person Accounts: </td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233852e88 ">
                <p>Customize Application</p>
                <p>AND</p>
                <p style="margin-bottom:0;">View All Profiles</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233852e88 ">To assign permission sets to users:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233852e88 ">Modify All Data and Privacy Center</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233852e88 ">To turn on Contacts to Multiple Accounts: </td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233852e88 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. Review your org's global preference setting. To change it, click **Change Org Preference**.
2. From Setup, in the Quick Find box, search and select **Households**.
3. To access the Households feature, turn on the Households org pref.
4. To complete the prerequisites and to create a household configuration, click **Set Up**.
5. To turn on the required org prefs, click **Feature Settings**, and perform these tasks.
    1. ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
        
        Important This step is applicable only for the Standard deployment type.
        
        To extend the existing standard feature, Group Membership and Households, turn on Group Membership.
    2. To create a context definition and map its nodes and attributes to the household configuration data that is used in the household creation workflow, turn on Context Definitions.
    3. Click **Save & Next**.
6. To turn on Person Accounts, set permissions and org-wide sharing settings, click **Account and Contact Settings**, and perform these tasks.
    1. Before you enable person accounts, review the impact of turning on person accounts in your org, and then accept the acknowledgment.
    2. To create a record type for business accounts, enter a record type name.
        
        To use person accounts, you must have at least one business account record type. The name you enter here is used to create a business account record type. Salesforce requires this record type to automatically create the person account record type when you turn on Person Accounts.
    3. To assign the Person Account record type, move the required profiles from Available Profiles to Selected Profiles.
    4. To view the permission settings, click **View Permissions**.
        
        To ensure that person account records open without permission errors, the setup assistant automatically assigns Read access on Contacts to all profiles with Read access on Accounts.
    5. To view the sharing settings, click **Sharing Settings**.
        
        The setup assistant automatically sets the organization-wide default internal access to Controlled by Parent for contact records, or Private for both account and contact records. Public Read access on contact records isn't permitted.
    6. Turn on Person Accounts.
    7. To provide access to the Account Contact Relationship object, turn on Contacts to Multiple Accounts.
    8. Click **Save & Next**.
7. To select the users to assign the required permission sets, click **Users and Permission Sets**, and perform these tasks.
    1. Select a permission set.
    2. Click the **All Users** tab.
    3. Select one or more users.
        
        Your selected users appear on the Assigned Users tab.
    4. Click **Save & Next**.
8. To define how individuals and groups relate to each other in a household, click **Roles and Relationships**, and perform these tasks.
    1. Review the predefined roles included in the setup assistant, and add custom roles as needed. To add a new role, enter a role name, and click **Add**.
        
        The Role field on the Account Contact Relationship object is used to represent an individual’s relationship to a group or household. For more information, see [Account Contact Relationship](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_accountcontactrelation.htm).
    2. ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
        
        Important This step applies only to the Standard deployment type.
        
        Review the predefined relationships included in the setup assistant. To add a relationship, enter a role name and a related role name, select the relationship object, and click **Add**.
        
        For example, to add a Father-Daughter relationship, enter Father as the role name, Daughter as the related role name, and select Contact Contact Relationship.
        
        Inverse relationships are created automatically for each selection. For example, adding a Father-Daughter relationship automatically creates a Daughter-Father relationship.
        
        Party Role Relationship records are used to represent an individual’s relationship to a group or household. For more information, see [Party Role Relationship](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_partyrolerelation.htm).
    3. ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
        
        Important This step applies only to the Managed Package deployment type.
        
        Review the predefined roles and inverse roles included in the setup assistant, and add custom roles and inverse roles as needed. To add a role and an inverse role, enter a role name, an inverse role name, relationship type, and click **Add**.
        
        For example, to add a Father-Daughter relationship, enter Father as the role name, Daughter as the inverse role name, and select Contact Role as the relationship type.
        
        Inverse relationships are created automatically for each selection. For example, adding a Father-Daughter relationship automatically creates a Daughter-Father relationship.
        
        The Role, Inverse Role, and Relationship Type fields on the Reciprocal Role object are used to represent an individual’s relationship to a group or household. For more information, see [Reciprocal Role](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_reciprocalrole.htm).
    4. Click **Save & Next**.
    5. [Create a household configuration](https://help.salesforce.com/s/articleView?id=ind.fsc_households_create_configuration.htm&release=264.0.0&type=5 "Create a household configuration that controls which fields and record types appear during household creation, including primary member details, member relationships, household account information, and record type.").

## Create a Household Configuration

Create a household configuration that controls which fields and record types appear during household creation, including primary member details, member relationships, household account information, and record type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d233852e483">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233852e483 ">To create, save and sync the household configuration: </td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233852e483 ">
                <p>Manage Household Configurations permission</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Context Service Admin permission set</p>
              </td>

            </tr>
          </tbody>
        </table>

Make sure you have completed all prerequisite tasks individually before you proceed with household configuration. If you clicked Save & Next on the Roles and Relationships step, you're already on this page. Otherwise, from Setup, in the Quick Find box, enter Households, and then select **Households**. Turn on Households, click **Set Up**, and then click **Household configuration**.

1. To configure the primary member and relationship settings, click **Members and Relationships**, and perform these tasks.
    1. Select the fields from the Person Account object.
        
        These selected fields appear when your users create a primary member to add to the household. Users complete these fields to create the primary member.
    2. Select the fields from the Account Contact Relationship object.
        
        These selected fields appear when users define the primary member's relationship to the household. Users complete these fields to define the relationship.
    3. Click **Save & Next**.
2. To configure the household account details, click **Household Account Settings**, and perform these tasks.
    1. ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
        
        Important This step applies only to the Standard deployment type.
        
        Select the fields from the Account and Party Relationship Group objects.
        
        To provide essential household context, the most commonly used fields are preselected by default. You can select other fields as needed. These selected fields appear when users add the household details.
    2. ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
        
        Important This step applies only to the Managed Package deployment type.
        
        Select the fields from the Account object.
        
        To provide essential household context, the most commonly used fields are preselected by default. You can select other fields as needed. These selected fields appear when users add the household details.
    3. Click **Save & Next**.
3. To configure the record type that'll be used when users create a household, click **Record Type**, and perform these tasks.
    1. Select a record type from the available record types.
        
        - For the Standard deployment type, this list shows record types associated with the Account object.
        - For the Managed Package deployment type, this list shows record types associated with the Group Record Type Mapper custom metadata type.
    2. Click **Save & Sync**.
        
        When you click Save & Sync, the system creates a context definition and syncs your household configuration details. Salesforce uses this definition when users create a household. If you update the configuration later, simply save and sync the household configuration again so the context definition reflects the latest changes.