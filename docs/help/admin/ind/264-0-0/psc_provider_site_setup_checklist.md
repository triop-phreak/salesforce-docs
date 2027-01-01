---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 818bbe6cf8625587ab46a948d31dfcad5e25426d65d6f74327ad0dcfcf268bc0
title: Provider Site Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_provider_site_setup_checklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_provider_site_setup_checklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fc389f2a0c9939b7b73d7134ac352436d1770d703d01c5275880c8e9e53679b
description: Before you create a provider portal from the Experience Cloud site template in Public Sector, complete the prerequisites.
products:
  - Public Sector
release: "264"
---
# Provider Site Prerequisites

Before you create a provider portal from the Experience Cloud site template in Public Sector, complete the prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Org Setup

Start by completing some basic configuration tasks.

1. Enable Program and Case Management. See Enable Program and Case Management Settings in [Social Program Management Prerequisites](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_prereqs.htm&type=5&language=en_US).
2. Enable Provider Management. See [Provider Management Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_enable_provider_management_settings.htm&type=5&language=en_US).
3. Confirm that the page layouts for these objects include the listed field. If necessary, add the field to the page layout.
    
    | Object | Field |
    | --- | --- |
    | Benefit Schedule | Approval Status |
    | Referral | Authorization Status |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note Only users with Provider Management Access permission set have read-write access to the Approval Status field, which means only caseworkers or internal org users can approve a benefit schedule. Other users have read-only permission to the field.

## General Site Setup

Complete the setup tasks that apply to all Experience Cloud sites.

1. Review and understand Experience Cloud licenses. See [Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&type=5&language=en_US), [Industries Object Access by Community License](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/industries_object_access_by_license.htm), and [Public Sector Solutions Products: User, Feature, and Permission Set Licenses](http://sfdc.co/bp0UUU).
2. [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&type=5&language=en_US).
3. Set up templates for your welcome email and other communications to site members. See [Create an Email Template in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.email_create_a_template.htm&type=5&language=en_US).
4. Configure optional Service Cloud features such as embedded chat and Salesforce Knowledge. See [Embedded Chat](https://help.salesforce.com/s/articleView?id=service.snapins_chat_overview.htm&type=5&language=en_US) and [Create a Knowledge Base with Salesforce Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_whatis.htm&type=5&language=en_US).
5. For additional site setup tasks, see [Experience Cloud Site Setup Checklist](https://help.salesforce.com/s/articleView?id=experience.networks_napili_template_setup_checklist.htm&type=5&language=en_US).

## Customize the Partner Community User Profile

Clone and customize the Partner Community User profile to grant provider users access to required objects and data on the site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86218e238">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86218e238 ">To create profiles:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86218e238 ">Manage Profiles and Permission Sets</td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note Salesforce offers two ways to work with profiles: the enhanced profile user interface and the original profile user interface. You can switch between the two in Setup. Search for and select User Management Settings, and then turn Enhanced Profile User Interface on or off as needed. These instructions assume you're working with the enhanced profile user interface.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Next to the Partner Community User profile, click **Clone**.
3. Enter a name for the profile, such as Provider Site User, and save your changes.
4. Click **Edit**.
5. In the Field-Level Security section, next to the Healthcare Provider object, click **View**.
6. Click **Edit**.
7. For the Practitioner field name, enable **Read Access**, and save your changes.

## Create Partner Users for the Site

To allow providers to access your Experience Cloud site, enable them as partner users and assign them the required permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86218e357">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86218e357 ">To create or edit Partner Community users:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86218e357 ">Manage External Users</td>

            </tr>
          </tbody>
        </table>

1. From the App Launcher, find and select Accounts, and then click a provider’s account.
2. Click ![The Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/click_down_icon.png), and then select **Enable As Partner**.
3. Click **Related**, and then select a contact.
4. Click ![The Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/click_down_icon.png), and then select **Enable Partner User**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note External users must have a role assigned to them. See [Create Roles for Public Sector Users](https://help.salesforce.com/s/articleView?id=ind.psc_create_roles.htm&release=264.0.0&type=5 "Define roles for users to control their access to org data based on job responsibilities and the reporting structure of your agency.") and [Create Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=platform.networks_create_external_users.htm&type=5&language=en_US).
5. Assign these permission sets to partner users. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).
    
    - Omnistudio Experience Cloud User
    - Provider Management For Partner
    
    Alternatively, assign the partner users the Social\_Program\_Management\_Provider permission set group to assign them the required permission sets. The permission set group also provides access to additional common features.
    
    See [View and Assign Permission Sets in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_permsets.htm&release=264.0.0&type=5 "Understand permission sets in Public Sector and how to assign them to users.") and [View and Assign Permission Set Groups in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_view_and_assign_permission_set_groups.htm&release=264.0.0&type=5 "Use permission set groups to assign users the permission sets they require based on their persona or job function.").

## Configure Sharing Settings for Providers in Public Sector

Review and edit the org-wide default sharing settings for the objects that Public Sector uses to determine the level of access that users have to each others’ data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86218e506">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86218e506 ">To edit org-wide default sharing settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86218e506 ">Manage Sharing</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Security, and then select **Sharing Settings**.
2. Click **Edit**.
3. Set organization-wide defaults based on your needs, using the table as a guide.
    
       
    | Object | Default Internal Access | Default External Access | Grant Access Using Hierarchies |
    | --- | --- | --- | --- |
    | Benefit Assignment | Private | Private | Yes |
    | Benefit Schedule | Private | Private | Yes |
    | Benefit Session | Controlled by Parent | Controlled by Parent | Yes |
    | Benefit Type | Public Read Only | Public Read Only | Yes |
    | Healthcare Provider | Public Read Only | Public Read Only | Yes |
    | Program | Public Read Only | Public Read Only | Yes |
4. Save your changes.
5. For caseworkers and other internal users to be able to access the schedules created by the provider users, create share groups to grant access to these objects: Benefit Schedule, Recurrence Schedule.
    
    See [Use Share Groups to Share Records](https://help.salesforce.com/s/articleView?id=platform.networks_sharing_light_users.htm&type=5&language=en_US).
    
    You can use other ways to share records, such as Salesforce queues or flows.

#### See Also

- [Create a User Role](https://help.salesforce.com/s/articleView?id=platform.admin_roles.htm&type=5&language=en_US)
- [Create Partner Accounts](https://help.salesforce.com/s/articleView?id=experience.networks_partner_community_create_account.htm&type=5&language=en_US)
- [Create Partner Users](https://help.salesforce.com/s/articleView?id=platform.networks_create_external_users.htm&type=5&language=en_US)
- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [Customize Page Layouts](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US)