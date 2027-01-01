---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce1f414b5d4c74fe10404e089493aa08a77d5be0100362eca8169ce79c197c2c
title: Create Your Career Site from the Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_create_career_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_create_career_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2a1449660a3cd4f98f7787dd39892d8d200857fa74124b192ca2a6ac03daa01
description: Use the Applicant Site for Recruitment template and quickly set up your career site in Experience Cloud. Configure guest user access, and customize and publish the site.
products:
  - Public Sector
release: "264"
---
# Create Your Career Site from the Template

Use the Applicant Site for Recruitment template and quickly set up your career site in Experience Cloud. Configure guest user access, and customize and publish the site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37193e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37193e60 ">To create, customize, and publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37193e60 ">
              <p dir="ltr">Create and Set Up Experiences</p>
              <p dir="ltr">AND</p>
              <p style="margin-bottom:0;" dir="ltr">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37193e60 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37193e60 ">
              <p>Be a member of the site</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create and Set Up
                Experiences</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37193e60 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37193e60 ">
              <p>Be a member of the site</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create and Set Up
                Experiences</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37193e60 ">To edit app and system permissions in profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37193e60 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37193e60 ">To edit object and field permissions in profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37193e60 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Click **New**.
3. Select **Applicant Site for Recruitment**, and then click **Get Started**.
4. Enter a site name.
5. Complete the URL.
    
    The string that you enter is appended to the Experience Cloud site domain that you created when you enabled Digital Experiences.
    
    For example, if your site domain is cosvilleGov.my.site.com, and for URL you enter careers, then your site URL is cosvilleGov.my.site.com/careers.
6. Click **Create**.
7. Add members to the site.
    1. In the Administration workspace, click **Members**.
    2. Under Select Profiles, in Search, select **Customer**.
    3. Move **Applicant User** to the Selected Profiles list.
    4. Save your changes.
8. In the Builder workspace, preview and publish your site.

## Set Up Self-Registration for Your Career Site

Configure your Experience Cloud site to create person accounts for job seekers who register as users.

1. In the Administration workspace, click **Login & Registration**.
2. Under Registration Page Configuration, select **Allow customers and partners to self-register**.
3. In the Assign users to a profile and account section, in Profile, select **Applicant User**.
4. To make sure that Salesforce creates a person account for each self-registering visitor, under Assign users to a profile and account, leave the Account field blank.
5. Save your changes.
6. On your site, show a user’s full name instead of the nickname generated when they register.
    1. Click **Preferences**.
    2. Deselect Show nicknames.
    3. Save your changes.
7. To activate the site, click **Settings**, and then click **Activate**.

## Assign Permissions to Your Site’s Guest User Profile

Give job seekers to access your career site without registering as users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note

Salesforce offers two ways to work with profiles: the enhanced profile user interface and the original profile user interface. You can switch between the two in Setup. Search for and select User Management Settings, and then turn Enhanced Profile User Interface on or off as needed. These instructions assume you're working with the enhanced profile user interface.

1. In the Builder workspace, click ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/experience_builder_settings_icon.png).
2. On the General tab, select **Guest users can see and interact with the site without logging in**.
3. To configure the guest user profile, under Guest User Profile, click **site-name Profile**.
    
    For example, if the site name is careers, click **careers Profile**.
4. Select **System Permissions**, and then click **Edit**.
5. Select **Enables consumers and partners to execute Omniscripts, DRs, Cards through a Community or off platform** and **Search and Apply for Jobs**.
6. Save your changes.
7. Select **Object Settings**.
8. Assign the person account record type to the profile.
    1. Click **Accounts**, and then click **Edit**.
    2. In the Account: Record Types and Page Layout Assignments section, set Person Account as an assigned record type.
    3. Under Object Permissions, turn on the Read and Create permissions.
    4. Save your changes.
9. Set object permissions based on your needs, using the table as a guide.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;"><strong>Object</strong></td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;"><strong>Permissions</strong></td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Contacts</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read, Create</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Job Posting Searchable Fields</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Occupations</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Occupation Groups</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omni Data Transformations</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omni Data Transformation Items</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omni Processes</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omni Process Compilations</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omni Process Elements</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omni UI Cards</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr></tbody></table>
    
    1. Click an object’s name to view its settings page, and then click **Edit**.
    2. In the Object Permissions section, turn on the required permissions.
    3. Save your changes.
10. Assign the Criteria-Based Search and Filter for Experience Cloud permission set to guest users.
    1. Under Profile Overview, click **Assigned Users**.
    2. In the Full Name column, click the guest user’s name.
    3. Click **Permission Set Assignments**, and then click **Edit**.
    4. Under Available Permission Sets, select **Criteria-Based Search and Filter for Experience Cloud**, and click **Add**.
    5. Save your changes.

## Add Salesforce Knowledge Articles to Your Site

Create Salesforce knowledge articles to engage and assist job seekers. Make these articles available on your career site by using Knowledge components.

1. Set up your knowledge base.
    
    See [Salesforce Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_whatis.htm&type=5&language=en_US).
2. Add articles to your site.
    
    See [Enable Salesforce Knowledge in Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_knowledge_access.htm&type=5&language=en_US).