---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7c691dc71b9f6e178220ae690507e625b52f38093430eb87524940427016829
title: Social Insurance Site Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_social_insurance_site_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_social_insurance_site_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2f2a484ac0bb7809531da1c96fa309a378f84de6224a1371ae9a8fb763ca1ce
description: After you set up the social insurance claim flows, prepare your social insurance Experience Cloud portal by completing these prerequisites.
products:
  - Public Sector
release: "264"
---
# Social Insurance Site Prerequisites

After you set up the social insurance claim flows, prepare your social insurance Experience Cloud portal by completing these prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Before community portal users and guest users can run OmniStudio components, grant them object-level access to the following objects:

- Omni Data Transformations
- Omni Data Transformation Items
- OmniScriptSavedSession
- Omni Process

1. From Setup, in the Quick Find box, enter Perm, and then select **Permission Sets**.
2. Click **New**, enter a label, and click **Save**.
3. Open the permission set and click **Object Settings**.
4. Select **Omni Data Transformations** and click **Edit**.
5. Under **Object Permissions**, select **Read** and **View All Fields**. Click **Save**.
6. Repeat steps 4 and 5 for these objects.
    - Omni Data Transformation Items
    - OmniScriptSavedSession
    - Omni Process
7. Assign the permission set to the guest user profile and community portal user profiles.

## General Site Setup

Start by completing basic configuration that applies to all Experience Cloud sites.

1. Review and understand Experience Cloud licenses. See [Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&type=5&language=en_US), [Industries Object Access by Community License](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/industries_object_access_by_license.htm), and [Public Sector Products: User, Feature, and Permission Set Licenses](http://sfdc.co/bp0UUU).
2. [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&type=5&language=en_US).
3. Set up templates for your welcome email and other communications to site members. See [Create an Email Template in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.email_create_a_template.htm&type=5&language=en_US).
4. Configure optional Service Cloud features such as embedded chat and Salesforce Knowledge. See [Embedded Chat](https://help.salesforce.com/s/articleView?id=service.snapins_chat_overview.htm&type=5&language=en_US) and [Create a Knowledge Base with Salesforce Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_whatis.htm&type=5&language=en_US).
5. For additional site setup tasks, see [Experience Cloud Site Setup Checklist](https://help.salesforce.com/s/articleView?id=experience.networks_napili_template_setup_checklist.htm&type=5&language=en_US).

## Customize the Customer Community Profile for Social Insurance Site Users

Clone and customize the Customer Community Plus User profile to grant site users access to required objects and data. To make the Respond action in the Claims list view available to users, grant them access to the Social Insurance Claim Flow custom setting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59566e273">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59566e273 ">To create profiles:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59566e273 ">Manage Profiles and Permission Sets</td>

            </tr>
          </tbody>
        </table>

Every Salesforce org includes standard profiles that you can assign to users so that they have access to the features and objects they need to use the site. Clone and customize the profile that constituents use when they log in to your Experience Cloud site so that they have access to features and objects they need to file social insurance claims.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note Salesforce offers two ways to work with profiles: the enhanced profile user interface and the original profile user interface. You can switch between the two in Setup. Search for and select **User Management Settings**, and then turn **Enhanced Profile User Interface** on or off as needed. These instructions assume you're working with the enhanced profile user interface.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Next to the Customer Community Plus User profile, click **Clone**.
3. Enter a name for the profile, such as Social Insurance Site User, and save your changes.
4. Select **System Permissions** and then click **Edit**.
5. Select these options.
    - **Access Activities**
    - **Discovery Framework Platform User**
    - **Edit Tasks**
    - **Enables consumers and partners to execute Omniscripts, DRs, Cards through a Community or off platform**
    - **Grant community users access to LPI features**
    - **Provides access to Public Sector data for Community users**
    - **View Roles and Role Hierarchy**
6. Save your changes.
7. Select **Object Settings**, and then click **Edit**.
8. Set permissions based on your needs, using the table as a guide.
    
     
    | Object | Access Level |
    | --- | --- |
    | Accounts | Read |
    | Assessment Questions | Read |
    | Assessment Question Responses | Read, Create, Edit |
    | Assessment Question Sets | Read |
    | Assessment Question Versions | Read |
    | Assessments | Read, Create, Edit |
    | Claims | Read, Create, Edit |
    | Code Sets | Read |
    | Healthcare Providers | Read |
    | Individual Applications | Read, Create, Edit |
    | Omni Data Transformations | Read |
    | Omni Data Transformation Items | Read |
    | Omni Electronic Signature Templates | Read |
    | Omni Process Compilations | Read |
    | Omni Process Elements | Read |
    | Omni Process Transient Data | Read |
    | Omni Processes | Read |
    | Omniscript Saved Sessions | Read |
    | Omni UI Cards | Read |
    | Party Incomes | Read |
    | Preliminary Application References | Read, Create, Edit |
9. Save your changes.
10. Select **Custom Settings Definitions**, and then click **Edit**.
11. Add **Social Insurance Claim Flow** to the Enabled Custom Setting Definitions list.
12. Save your changes.

## Create Experience Cloud Site Users

To allow constituents to access your site, enable them as customer users and assign them the Customer Community Plus license and the Constituent Portal User profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59566e707">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59566e707 ">To create or edit Customer Community Plus users:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59566e707 ">Manage Customer Users</td>

            </tr>
          </tbody>
        </table>

Ensure that the user who owns a constituent’s person account is assigned a role. If necessary, before you begin, create and assign a role to the user.

1. From the App Launcher, find and select **Accounts**, and then click a constituent’s person account.
2. Click ![The Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/click_down_icon.png), and then select **Enable Customer User**.
3. On the user record page, enter an email address and a unique username in the form of a email address. By default, the username is the same as the email address.
4. (Optional) Change the system-generated nickname for the user. The nickname is the user’s display name in an Experience Cloud site.
5. For User License, select **Customer Community Plus**.
6. For Profile, select Social Insurance Site User.
7. Deselect **Generate new password and notify user immediately** so that the user doesn’t receive a password until you activate your Experience Cloud site.
8. Save your changes.

## Assign Permissions to Employee Users

Assign these permission sets to employee users so that they can file workers’ compensation claims on the Experience Cloud site. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).

- Benefit Assistance Community Access
- Omnistudio Experience Cloud User
- Licensing, Permitting, and Inspections for Community User

## Assign Permissions to Employer Representative Users

Give employer representative users the permissions they need to review workers’ compensation claims and provide the information required to process them.

1. Clone the Benefit Assistance Community Access permission set.
    1. From Setup, in the Quick Find box, enter Permission, and then select **Permission Sets**.
    2. For Benefit Assistance Community Access, click **Clone**.
    3. Enter a name for the cloned permission set. For example, enter Social Insurance Site Access for Employers. Then, press Tab to autopopulate the API name.
    4. (Optional) Modify the description.
    5. Save your changes.
2. Enable the Respond to Social Insurance Claims system permission in the cloned permission set.
    1. Click **Social Insurance Site Access for Employers**.
    2. Select **System Permissions**, and then click **Edit**.
    3. Turn on Respond to Social Insurance Claims.
    4. Save your changes.
3. Assign these permission sets to employer representative users.
    - Social Insurance Site Access for Employers
    - Omnistudio Experience Cloud User
    - Licensing, Permitting, and Inspections for Community User