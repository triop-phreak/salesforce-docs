---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec440ae1a2172c02e4b1435567fd1532b1c1bbca9d01273bbd599ca881679925
title: Configure the Financial Intermediary Experience Cloud Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_configure_the_financial_intermediary_experience_cloud_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_configure_the_financial_intermediary_experience_cloud_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcd2748ced3b58829a435e04c005234d34042f3567082689fb3a22b7091f7f0a
description: Create a secure, branded site for your intermediary firm with the Financial Intermediary Portal template in Experience Cloud. Provide dedicated pages for firm registration, employee onboarding, and loan application intake. Configure site membership and public access for unauthenticated guest users to control navigation and security settings.
products:
  - Financial Services
release: "264"
---
# Configure the Financial Intermediary Experience Cloud Template

Create a secure, branded site for your intermediary firm with the Financial Intermediary Portal template in Experience Cloud. Provide dedicated pages for firm registration, employee onboarding, and loan application intake. Configure site membership and public access for unauthenticated guest users to control navigation and security settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45690e39">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45690e39 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45690e39 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45690e39 ">To configure Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45690e39 ">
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45690e39 ">To use Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45690e39 ">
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

Before you create an Experience Cloud site, [enable Digital Experiences in Salesforce](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&language=en_US).

Use the prebuilt portal template, Financial Intermediaries Portal to create an Experience Cloud site so that intermediary employees can use this portal to onboard employees and start loan application intake.

1. From Setup, find and select **All Sites**.
2. Click **New**.
3. Select the **Financial Intermediary Portal** template, and then click **Get Started**.
4. Enter a name and URL for the site, and then click **Create**.
5. To configure site members and security:
    1. Click **Administration**, and then select Members.
    2. From the Search list, select **Profiles**.
    3. Add the Partner Community User profile or your custom intermediary profile to the **Selected Profiles** list.
    4. Click **Save**.
6. To enable onboarding forms for unauthenticated guest users:
    1. Click **Builder**.
    2. Click **Settings**, and then select **General**.
    3. Select **Public can access the site**.
7. To create menus for firm admins and unauthenticated guest users, use the Navigation component in Builder.
8. From Builder, select **Navigation**.
9. To create the firm admin navigation menu.
    1. Click **Add a new Navigation Menu**.
    2. Click **Add Menu Item**.
    3. For Type, select **Site Page**.
    4. For Page, select **Intermediary Employee Onboarding**.
    5. Click **Save Menu**.
10. To create the navigation menu for unauthenticated guest users:
    1. Click **Add a new Navigation Menu**.
    2. Click **Add Menu Item**.
    3. For Type, select **Site Page**.
    4. For Page, select **Intermediary Firm Onboarding**.
    5. Select **Publicly Available**.
    6. Click **Save Menu**.
11. To show different navigation menus to different users, personalize navigation menus based on the audience.
    1. Click the Multilevel Navigation Menu.
    2. Select **Personalization**.
12. To personalize the menu for unauthenticated guest users:
    1. For Type, select User, then Profile, and then **Profile ID**.
    2. Enter the profile ID for the unauthenticated guest user.
    3. Click **Save and Assign**.
13. To personalize the menu for Salesforce admins:
    1. For Type, select Profile, and then select the admin profile.
    2. Save and assign the profile.
14. In Experience Builder, click **Publish**.
15. In the confirmation window, click **Publish** again, and then click **OK**.

After you create and publish the site, you can further customize the branding, navigation, and stage management settings to align with your institution's specific onboarding requirements.