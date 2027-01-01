---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 886c858592a9b96a3722f7adc6d4b15afb9137d0e13e5a905ec5cd4f2250460a
title: Create an Experience Cloud Site from the Employee Site for Recruitment Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_create_employee_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_create_employee_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1ca8065caa3107d3ea9133e0a7669360adbf7885c1f702b4a7fe47a4736f68d
description: Create an Experience Cloud site that includes a page for hiring managers to review and approve recruitment requisitions and job postings, and a page for hiring managers and interviewers to evaluate applicants.
products:
  - Public Sector
release: "264"
---
# Create an Experience Cloud Site from the Employee Site for Recruitment Template

Create an Experience Cloud site that includes a page for hiring managers to review and approve recruitment requisitions and job postings, and a page for hiring managers and interviewers to evaluate applicants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103295e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103295e63 ">To create, customize, and publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103295e63 ">
              <p>Create and Set Up Experiences </p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103295e63 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103295e63 ">Be a member of the site AND Create and Set Up Experiences</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103295e63 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103295e63 ">Be a member of the site AND Create and Set Up Experiences</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Click **New**.
3. Select **Employee Site for Recruitment**, and then click **Get Started**.
4. Enter a site name.
5. Complete the URL.
    
    The string that you enter is appended to the Experience Cloud site domain that you create when you enable Digital Experiences. For example, if your site domain is CosvilleGov.my.site.com, and for URL you enter sunprovider, then your site URL is CosvilleGov.my.site.com/sunprovider.
6. Click **Create**.
7. Add members to the site.
    1. In the Administration workspace, click **Members**.
    2. Under Select Profiles, for Search, select **Internal**.
    3. Move the profile that you cloned from Standard Platform User to the Selected Profiles list.
        
        For example, Employee Standard Platform User.
    4. Save your changes.
8. Allow employees to log in directly to the site.
    1. Click **Login & Registration**.
    2. Select **Allow employees to log in directly to an Experience Cloud site**.
9. If necessary, customize the pages for your needs, preview the site, and activate and publish it when you’re ready. See [Build and Customize Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_build.htm&type=5&language=en_US).