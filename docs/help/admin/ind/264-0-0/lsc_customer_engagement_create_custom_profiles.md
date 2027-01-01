---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdb6229915163624c1f9cccd83a8ca2d0c93dd53ff3695c6a895af1139dc9f24
title: Create Custom Profiles for Customer Engagement Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_create_custom_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_create_custom_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7e6b27067412d7ba2ede20a31f2d9d36b480b39de425b63453fce98c6759475
description: Before you create Customer Engagement user records, create custom profiles for admins and standard users by cloning the System Administrator or Standard User profile.
products:
  - Life Sciences
release: "264"
---
# Create Custom Profiles for Customer Engagement Users

Before you create Customer Engagement user records, create custom profiles for admins and standard users by cloning the System Administrator or Standard User profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63484e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63484e68 ">To create custom profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63484e68 ">Life Sciences Commercial Admin and Health Cloud Starter permission sets</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Life Sciences Cloud mobile app doesn't support users with the System Admin profile. Make sure to access the app with a user profile such as Field Sales Representative or Medical Science Liaison.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Use only letters, digits, spaces, hyphens, and underscores in profile names. Profile names that contain special characters, such as `& / \ : * ? " < > | # % @ ! ( )` or non-ASCII glyphs, aren't supported by the metadata service and can cause metadata cache generation to fail or the mobile bundle not to download. If a profile name contains unsupported characters, take one of these actions:

- Rename the profile to use only supported characters before you generate the metadata cache.
- If a rename isn't acceptable for permissions or audit reasons, clone the profile under a compliant name and switch mobile users to the clone.
- Confirm that metadata cache generation and download succeed before you roll the profile out to field users.

For recommended practices when you plan and name profiles, see [Profile and Page Layout Best Practices for Life Sciences Cloud](https://help.salesforce.com/s/articleView?id=ind.lsc_security_best_practices_profiles_page_layouts.htm&release=264.0.0&type=5 "Life Sciences Cloud provides standard security profiles such as the Salesforce admin and the Standard User profiles as a template to customize security profiles for your organization.").

## Create Custom Admin Profiles for Life Sciences Customer Engagement

Create custom profiles for business admins and mobile admins by cloning the system administrator profile. Then create users and assign them to the relevant profiles.

1. From Setup, use the Quick Find box to search for and select **Profiles**.
2. Click **Clone** next to the System Administrator profile.
3. In Profile Name, enter a name such as Business Admin.
4. Save your changes.
5. Repeat the above steps to create a Mobile Admin profile.
6. To add users, see [Add Life Sciences Users](https://help.salesforce.com/s/articleView?id=ind.lsc_add_new_users.htm&release=264.0.0&type=5 "You can add internal Life Sciences users one at a time or in batches of up to 10 users.").

## Create Custom User Profiles for Life Sciences Customer Engagement

Create custom profiles for personas such as Field Sales Representative and Medical Science Liaison by cloning the Standard User profile.

1. From Setup, use the Quick Find box to search for and select **Profiles**.
2. Click **Clone** next to the Standard User profile.
3. In Profile Name, enter a name for the user profile based on your organization's naming conventions for your users.
4. Turn off the View Setup and Configuration permission.
5. Save your changes.
6. Repeat the steps to create more profiles for your users.
7. To add users, see [Add Life Sciences Users](https://help.salesforce.com/s/articleView?id=ind.lsc_add_new_users.htm&release=264.0.0&type=5 "You can add internal Life Sciences users one at a time or in batches of up to 10 users.").