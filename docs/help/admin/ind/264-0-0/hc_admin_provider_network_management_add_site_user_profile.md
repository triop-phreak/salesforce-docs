---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d74db14a9c34520ae23ef8d1ea04c96fcf8ce56ef88aaa1eb8520468a0003d8
title: Create a User Profile for Your Provider Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_add_site_user_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_add_site_user_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9ebd492762b79c7127406e12e60957ab567edb34bf20e3b70a3182561a97cf6
description: Create a user profile for your Provider Experience Cloud site and assign the required permissions to that profile. Use this profile to manage the site membership. All site members can then log in to the site and complete the credentialing process.
products:
  - Health
release: "264"
---
# Create a User Profile for Your Provider Experience Cloud Site

Create a user profile for your Provider Experience Cloud site and assign the required permissions to that profile. Use this profile to manage the site membership. All site members can then log in to the site and complete the credentialing process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and
                Health Cloud for Experience Cloud Sites</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d223010e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d223010e66 ">To create profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d223010e66 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Profiles, and click **New Profile**.
2. For Existing Profile, select **Customer Community Plus User**.
3. For User License, select **Customer Community Plus (default)**.
4. For Profile Name, enter Network Express Community User.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)
    
    Important Use the exact name **Network Express Community User** for this profile to ensure that the provider enrollment processes are completed without any issues.
5. Save your changes.
6. Click **Edit**.
7. Under Administrative Permissions, select **Manage Health Cloud**.
8. Under General User Permissions, select **Enable consumers and partners to execute OmniScripts, DRs, Cards through a Community or off platform**.
9. Enable Read, Create, Edit, and Delete access for these standard objects:
    - Accounts (Read, Create, Edit access only)
    - Application Cases
    - Board Certifications
    - Business Licenses
    - Care Provider Adverse Actions
    - Care Specialties
    - Cases (Read, Create, Edit access only)
    - Contacts (Read, Create, Edit access only)
    - Healthcare Providers
    - Healthcare Provider NPIs
    - Healthcare Provider Specialties
    - Individual Applications
    - Insurance Policies
    - Omni Data Transformations (Read access only)
    - Omni Data Transformation Items (Read access only)
    - Omni Electronic Signature Templates (Read access only)
    - Omni Processes (Read access only)
    - Omni Process Compilations (Read access only)
    - Omni Process Elements (Read access only)
    - Omni Process Transient Data (Read access only)
    - OmniScript Saved Sessions
    - Omni UI Cards (Read access only)
    - Person Educations
    - Person Employments
    - Person Languages
10. Enable Read, Create, Edit, and Delete access for these custom objects:
    - Vlocity DataPack Objects
    - Vlocity Data Mapper Batch Queue
    - Vlocity Data Mapper Object Interface
    - Vlocity DocuSign Templates
    - Vlocity Error Log Entries
    - Vlocity Scheduled Jobs
    - Vlocity Tracking Entries
11. Save your changes.