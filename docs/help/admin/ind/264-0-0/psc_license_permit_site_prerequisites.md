---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6dd36efae8facc0d11be366928c481e2db4cd312adc46b42004d1da8025efb83
title: License and Permit Site Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_license_permit_site_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_license_permit_site_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd5da298e683684be43fa12654386998c073f49842724ea75adbf4f16b15f5fd
description: Before you create a license and permit site from the Experience Cloud site template, complete the prerequisites.
products:
  - Public Sector
release: "264"
---
# License and Permit Site Prerequisites

Before you create a license and permit site from the Experience Cloud site template, complete the prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Org Setup

Start by completing some basic configuration tasks.

[Create Regulatory Authorities](https://help.salesforce.com/s/articleView?id=ind.psc_create_regulatory_authority.htm&release=264.0.0&type=5 "Create records to represent the agencies and departments that have the authority to issue licenses and permits in Public Sector.").

### General Site Setup

Complete the setup tasks that apply to all Experience Cloud sites.

1. Review and understand Experience Cloud licenses. See [Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&type=5&language=en_US), [Industries Object Access by Community License](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/industries_object_access_by_license.htm), and [Public Sector Solutions Products: User, Feature, and Permission Set Licenses](http://sfdc.co/bp0UUU).
2. [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&type=5&language=en_US).
3. Set up templates for your welcome email and other communications to site members. See [Create an Email Template in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.email_create_a_template.htm&type=5&language=en_US).
4. Configure optional Service Cloud features such as embedded chat and Salesforce Knowledge. See [Embedded Chat](https://help.salesforce.com/s/articleView?id=service.snapins_chat_overview.htm&type=5&language=en_US) and [Create a Knowledge Base with Salesforce Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_whatis.htm&type=5&language=en_US).
5. For additional site setup tasks, see [Experience Cloud Site Setup Checklist](https://help.salesforce.com/s/articleView?id=experience.networks_napili_template_setup_checklist.htm&type=5&language=en_US).

## Customize the Customer Community Profile for Site Users

Clone and customize the Customer Community Plus User profile to grant Experience Cloud site users access to required objects and data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121782e188">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121782e188 ">To create profiles:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121782e188 ">Manage Profiles and Permission Sets</td>

            </tr>
          </tbody>
        </table>

Every Salesforce org includes standard profiles that you can assign to users so that they have access to the features and objects they need to use the site. Clone and customize the profile that constituents use when they log in to your Experience Cloud site so that they have access to features and objects they need to apply for licenses, permits, and benefits.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note Salesforce offers two ways to work with profiles: the enhanced profile user interface and the original profile user interface. You can switch between the two in Setup. Search for and select **User Management Settings**, and then turn **Enhanced Profile User Interface** on or off as needed. These instructions assume you're working with the enhanced profile user interface.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Next to the Customer Community Plus User profile, click **Clone**.
3. Enter a name for the profile, such as License and Permit Site User, and save your changes.
4. Select **System Permissions** and then click **Edit**.
5. Select these options.
    - **Access Activities**
    - **Edit Tasks**
    - **Run Decision Tables**
    - **View Roles and Role Hierarchy**
6. Save your changes.
7. Select **App Permissions**, and then click **Edit**.
8. Select **Run Flows**, and then save your changes.
9. Select **Object Settings**, and then click **Edit**.
10. Set permissions based on your needs, using the table as a guide.
    
    Object Settings for Licensing and Permitting  
    | Object | Access Level |
    | --- | --- |
    | Assessments | Read, Create, Edit |
    | Assessment Questions | Read, Create |
    | Assessment Question Responses | Read, Create, Edit |
    | Assessment Question Sets | Read, Create |
    | Assessment Question Versions | Read, Create |
    | Assessment Task Orders | Read |
    | Care Plan Templates | Read |
    | Cases | Read, Create, Edit |
    | Complaint Cases | Read, Create, Edit |
    | Documents | Read |
    | Document Checklist Items | Read, Create, Edit, Delete |
    | Individuals | Read |
    | Omni Data Transformations | Read |
    | Omni Data Transformation Items | Read |
    | Omni Electronic Signature Templates | Read |
    | Omni Processes | Read |
    | Omni Process Compilations | Read |
    | Omni Process Elements | Read |
    | Omni Process Transient Data | Read |
    | Omniscript Saved Sessions | Read, Create, Edit, Delete |
    | Omni UI Cards | Read |
    | Received Documents | Read, Create |
11. Save your changes.
12. Select **Custom Settings Definitions**, and then click **Edit**.
13. Add **Benefit Recertification Flow** to the Enabled Custom Setting Definitions list.
14. Save your changes.

## Create Experience Cloud Site Users

To allow constituents to access your Experience Cloud site, enable them as customer users and assign them the Customer Community Plus license and the License and Permit Site User profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121782e636">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121782e636 ">To create or edit Customer Community Plus users:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121782e636 ">Manage Customer Users</td>

            </tr>
          </tbody>
        </table>

Ensure that the user who owns a constituent’s person account is assigned a role. If necessary, before you begin, create and assign a role to the user.

1. From the App Launcher, find and select **Accounts**, and then click a constituent’s person account.
2. Click ![The Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/click_down_icon.png), and then select **Enable Customer User**.
3. On the user record page, enter an email address and a unique username in the form of an email address. By default, the username is the same as the email address.
4. (Optional) Change the system-generated nickname for the user. The nickname is the user’s display name in an Experience Cloud site.
5. For User License, select **Customer Community Plus**.
6. For Profile, select **License and Permit Site User**.
7. Deselect **Generate new password and notify user immediately** so that the user doesn’t receive a password until you activate your Experience Cloud site.
8. Save your changes.

## Assign Permissions to Site Users

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121782e753">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121782e753 ">To assign permission sets and permission set groups:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121782e753 ">View Setup and Configuration AND Assign Permission Sets</td>

            </tr>
          </tbody>
        </table>

Assign these permission sets to your Experience Cloud site users.

- Decision Explainer Site Permission Set License
- DocGen Runtime for Community Users
- Document Checklist
- Industries Visit
- Licensing, Permitting, and Inspections for Community User
- Omnistudio Experience Cloud User
- Rule Engine Runtime

Alternatively, assign them the Licensing\_Permitting\_Constituent permission set group. See [View and Assign Permission Set Groups in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_view_and_assign_permission_set_groups.htm&release=264.0.0&type=5 "Use permission set groups to assign users the permission sets they require based on their persona or job function.").

#### See Also

- [Create a Permission Set Associated with a Permission Set License](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_and_perm_sets.htm&type=5&language=en_US)
- [Add Members to Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.networks_customize_members.htm&type=5&language=en_US)

## Configure Sharing Settings for Public Sector

Review and edit the org-wide default sharing settings for the objects that Public Sector uses to determine the level of access that users have to each others’ data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121782e855">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121782e855 ">To edit org-wide default sharing settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121782e855 ">Manage Sharing</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Security, and then select **Sharing Settings**.
2. Click **Edit**.
3. Set organization-wide defaults based on your needs, using the table as a guide.
    
      
    | Object | Default Internal Access | Default External Access |
    | --- | --- | --- |
    | Account and Contact | Public Read, Write | Public Read Only |
    | Asset | Controlled by Parent | Controlled by Parent |
    | Activity | Controlled by Parent | Private |
    | Action Plan | Public Read, Write | Private |
    | Action Plan Template | Public Read, Write | Private |
    | Assessment | Public Read Only | Public Read Only |
    | Assessment Envelope | Public Read Only | Public Read Only |
    | Assessment Indicator Definition | Public Read, Write | Public Read Only |
    | Assessment Indicator Value | Public Read, Write | Public Read Only |
    | Assessment Question | Public Read Only | Public Read Only |
    | Assessment Question Assignment | Public Read Only | Public Read Only |
    | Assessment Question Response | Public Read Only | Public Read Only |
    | Assessment Question Set | Public Read Only | Public Read Only |
    | Assessment Task | Public Read, Write | Public Read Only |
    | Assessment Task Definition | Public Read, Write | Public Read Only |
    | Authorization Application Asset | Public Read, Write | Private |
    | Authorization Application Place | Public Read, Write | Private |
    | Business License | Public Read Only | Public Read Only |
    | Business License Application | Public Read, Write | Private |
    | Business Regulatory Authorization Type Dependency | Public Read Only | Public Read Only |
    | Business Type | Public Read Only | Public Read Only |
    | Calculation Procedure | Public Read Only | Public Read Only |
    | Case | Public Read, Write, Transfer | Public Read Only |
    | Course Offering | Public Read Only | Public Read Only |
    | Decision Matrix | Public Read Only | Public Read Only |
    | Document Checklist Item | Public Read Only | Public Read Only |
    | Examination | Public Read Only | Public Read Only |
    | Expression Set | Public Read Only | Public Read Only |
    | Individual Application | Public Read, Write | Public Read Only |
    | Inspection Type | Public Read Only | Public Read Only |
    | Location | Public Read Only | Public Read Only |
    | Omni Assessment Task | Public Read, Write | Public Read Only |
    | Omni DataPack | Private | Private |
    | Omni Data Transformation | Public Read Only | Public Read Only |
    | Omni Electronic Signature Template | Public Read Only | Public Read Only |
    | Omni Process | Public Read Only | Public Read Only |
    | Omni Process Assessment Question Version | Public Read, Write | Public Read Only |
    | Omni Process Transient Data | Public Read Only | Public Read Only |
    | Omniscript Saved Session | Public Read Only | Public Read Only |
    | Omni UI Card | Public Read Only | Public Read Only |
    | Person Education | Public Read, Write | Private |
    | Person Examination | Public Read, Write | Private |
    | Polygon | Public Read Only | Public Read Only |
    | Preliminary Application Reference | Public Read, Write | Public Read Only |
    | Public Complaint | Public Read, Write | Private |
    | Regulatory Authority | Public Read Only | Public Read Only |
    | Regulatory Authorization Type | Public Read Only | Public Read Only |
    | Regulatory Code Violation | Public Read, Write | Public Read Only |
    | Regulatory Transaction Fee | Public Read, Write | Private |
    | Training Course | Public Read Only | Public Read Only |
    | User | Public Read Only | Public Read Only |
    | Violation Type | Public Read Only | Public Read Only |
    | Visit | Public Read, Write | Public Read Only |
4. Save your changes.

After completing these prerequisites, create the site from the template and customize the pages.

#### See Also

- [Sharing Settings](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&type=5&language=en_US)