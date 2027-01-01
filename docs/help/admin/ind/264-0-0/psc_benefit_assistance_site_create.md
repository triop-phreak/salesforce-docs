---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe6c306f75ae0c77a92c71aede9d7327664f82a4d4a2a75a1ac8dc3d25d5d5c5
title: Create an Experience Cloud Site from the Benefit Assistance Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_benefit_assistance_site_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_benefit_assistance_site_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 366e18af9ebee4659b21767c34bec0f4b7d5e12b3e0857100c366fba9040ed3a
description: Use a template to create an Experience Cloud site where constituents can apply for benefits and file complaints.
products:
  - Public Sector
release: "264"
---
# Create an Experience Cloud Site from the Benefit Assistance Template

Use a template to create an Experience Cloud site where constituents can apply for benefits and file complaints.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120393e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120393e63 ">To create, customize, and publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120393e63 ">
              <p>Create and Set Up Experiences </p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120393e63 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120393e63 ">Be a member of the site AND Create and Set Up Experiences</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120393e63 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120393e63 ">Be a member of the site AND Create and Set Up Experiences</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120393e63 ">To edit app and system permissions in profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120393e63 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120393e63 ">To edit object and field permissions in profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120393e63 ">Manage Profiles and Permission Sets AND Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Click **New**.
3. Select **Benefit Assistance**, and then click **Get Started**.
4. Enter a site name.
5. Complete the URL.
    
    The string that you enter is appended to the Experience Cloud site domain that you created when you enabled Digital Experiences. For example, if your site domain is `CosvilleGov.my.site.com`, and for URL you enter benefitassistance, then your site URL is CosvilleGov.my.site.com/benefitassistance.
6. Click **Create**.
7. Add members to the site.
    1. In the Administration workspace, click **Members**.
    2. Under Select Profiles, for Search, select **Customer**.
    3. Move **Benefit Assistance Site User** to the Selected Profiles list.
    4. Save your changes.

## Set Up Self-Registration for Your Site

Configure your Experience Cloud site to create person accounts for visitors who self-register.

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Next to your site name, click **Workspaces**.
3. Select **Administration** and then select **Login & Registration**.
4. Under Registration Page Configuration, select **Allow customers and partners to self-register**.
5. Select the self-registration page type.
6. To ensure that Salesforce creates a person account for each self-registering visitor, under Assign users to a profile and account, leave the Account field empty.
7. Save your changes.

## Assign Permissions to Your Site’s Guest User Profile

Allow unauthenticated users to access your site to find benefits that they’re eligible for and to file complaints.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note Salesforce offers two ways to work with profiles: the enhanced profile user interface and the original profile user interface. You can switch between the two in Setup. Search for and select **User Management Settings**, and then turn **Enhanced Profile User Interface** on or off as needed. These instructions assume you're working with the enhanced profile user interface.

1. From the All Sites page in Setup, next to your site name, click **Builder**.
2. Click ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/experience_builder_settings_icon.png).
3. On the General tab, select **Guest users can see and interact with the site without logging in**.
4. Under Guest User Profile, click the profile name.
5. Select **System Permissions**, and then click **Edit**.
6. Select these options.
    - **Enables consumers and partners to execute Omniscripts, DRs, Cards through a Community or off platform**
    - **Grant community users access to LPI features**
    - **Grant users access to Industries Interaction Calculation features**
7. Save your changes, and then select **Object Settings**.
8. Set these permissions.
    
     
    | Object | Access Level |
    | --- | --- |
    | Accounts | Read, Create |
    | Decision Matrices | Read |
    | Decision Matrix Columns | Read |
    | Decision Matrix Rows | Read |
    | Decision Matrix Versions | Read |
    | Expression Sets | Read |
    | Expression Set Versions | Read |
    | Omni Data Transformations | Read |
    | Omni Data Transformation Items | Read |
    | Omni Processes | Read |
    | Omni Process Compilations | Read |
    | Omni Process Elements | Read |
    | Omni UI Cards | Read |
    | Public Complaints | Read, Create |
9. Save your work.