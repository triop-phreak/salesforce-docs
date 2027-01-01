---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8d294f18bed7f2fa28aa227bf0cb941290c4ae2490728bd9b27dc959316fefc
title: Assign Digital Origination for Lending Profile to Experience Cloud Site Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_experience_cloud_assign_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_experience_cloud_assign_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61ebc253e114331fe74f74c437fe80e3843523aafb39393136b5570a6748675d
description: Give your clients the ability to self-register to apply for loans using a self-serve experience.
products:
  - Financial Services
release: "264"
---
# Assign Digital Origination for Lending Profile to Experience Cloud Site Users

Give your clients the ability to self-register to apply for loans using a self-serve experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d262664e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d262664e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d262664e69 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d262664e69 ">To configure Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d262664e69 ">
              <p>Rule Engine Designer</p>
              <p>AND</p>
              <p>OmniStudio Admin</p>
              <p>AND </p>
              <p>Compliant Data Sharing Manager</p>
              <p>AND</p>
              <p>Document Checklist</p>
              <p>AND</p>
              <p>Product Catalog Management Designer</p>
              <p>AND</p>
              <p>Salesforce Pricing Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Design Time User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d262664e69 ">To use Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d262664e69 ">
              <p>OmniStudio User</p>
              <p>AND </p>
              <p>Rule Engine Runtime</p>
              <p>AND</p>
              <p>Product Catalog Management Viewer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Runtime User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experience, and then select **All Sites**.
2. Select the site you created in Configure the Digital Lending Experience Cloud Template.
3. Click the Workspace icon next to the home tab, then click **Administration**.
4. Click **Members**.
    1. In Select Profiles, select **Customer**.
    2. In Available Profiles, select the profile configured in the previous topic and move it to Selected Profiles.
    3. Save your changes.
5. Click **Login & Registration**.
    1. From Login Page Setup, select **Login Page Type Experience Builder Page**, and then select the login page you created.
    2. In Registration Page Configuration, select **Allow customers and partners to self-register**.
    3. In Registration Page Type, select **Experience Builder Page**, then select the registration page you created in Configure the Digital Lending Experience Cloud Template.
    4. Save your changes.

#### See Also

- [_Salesforce Help_: Add Members to Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.networks_customize_members.htm&type=5&language=en_US)
- [_Salesforce Help_: Self-Registration](https://help.salesforce.com/s/articleView?id=experience.rss_login_self_register.htm&type=5&language=en_US)