---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da0c62d8d3d09179216ff4d2a2db2a68e70d42af150ac8b14727f4c0442f621a
title: GM Set Funding Program Visibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_set_funding_program_visibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_set_funding_program_visibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b762ab430a6d57c105de9fb48b0de31d275be9e949f203d781cd53abb14109b
description: Configure who can access the funding programs.
products:
  - Nonprofit
release: "264"
---
# GM Set Funding Program Visibility

Configure who can access the funding programs.

- **[Choose Who Sees Funding Programs](https://help.salesforce.com/s/articleView?id=sfdo.gm_set_funding_program_visibility.htm&release=264.0.0&type=5)**  
    Every organization is different, which is why we put the decision about who is allowed to see your Funding Programs in your hands. By default, Funding Programs are not visible to guest users on your portal, but you can choose to give access to your users based on your organization's preferences.
- **[Make Funding Programs Visible to Guest Users](https://help.salesforce.com/s/articleView?id=sfdo.gm_set_funding_program_visibility.htm&release=264.0.0&type=5)**  
    Open your Funding Programs to be visible to all users, even those who aren't registered on your portal. This is important if your organization wants grantseekers to find your available Funding Programs organically.

## Choose Who Sees Funding Programs

Every organization is different, which is why we put the decision about who is allowed to see your Funding Programs in your hands. By default, Funding Programs are not visible to guest users on your portal, but you can choose to give access to your users based on your organization's preferences.

### Public Access

Public access to Funding Programs allows your grantseekers to view all Funding Programs, regardless of status.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/setup.png), then click **Setup**.
2. Enter Sharing in the Quick Find box, then click **Sharing Settings**.
3. Click **Edit**.
4. Select **Public Read Only** for the Funding Program's default external access.
5. Click **Save**.

### Criteria-based Access

If you used the _Grants Management and Build Community_ installer, you already have a sharing rule that gives external users, such as a grantseekers, Read access to the Funding Request and Requirement objects based on the user's Account or Contact.

If you used the _Grants Management_ installer, you can create a similar sharing rule.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/setup.png), then click **Setup**.
2. Enter Sharing in the Quick Find box, then click **Sharing Settings**.
3. Scroll down to Funding Program Sharing Rules, then click **New**.
4. Enter a Label. For example, Shared Based on Status. The Rule Name autofills.
5. Optionally, enter a Description.
6. Select **Based on criteria** as the rule type.
7. Select the Field. In this example, select **Status**.
8. Select the Operator. In this example, **select not equal to**.
9. Enter the Value. In this example, enter Planned, Completed, Aborted. This hides any Funding Program with that status from the user.
10. Select **All Customer Portal Users** from the Shared with dropdown.
11. Click **Save**.

## Make Funding Programs Visible to Guest Users

Open your Funding Programs to be visible to all users, even those who aren't registered on your portal. This is important if your organization wants grantseekers to find your available Funding Programs organically.

### Update the Guest User Profile

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/setup.png), then click **Setup**.
2. Enter Digital Experiences in the Quick Find box, then click **All Sites**.
3. Click **Builder** for your site.
4. Click ![Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/enable_access_settings_2.png) to open Settings.
5. Click the profile listed under Guest User Profile.
    
    ![Click the guest user profile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/make_funding_programs_visible.png)
6. Scroll to Funding Program under Custom Field-Level Security, then click **View**.
7. Click **Edit**.
8. Ensure the guest user profile has Read access to all fields.
9. Click **Save**.

### Create a Sharing Rule

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/setup.png), then click **Setup**.
2. Enter Sharing in the Quick Find box, then click **Sharing Settings**.
3. Scroll down to Funding Program Sharing Rules, then click **New**.
4. Enter a Label. For example, Guest Access.
5. Press tab to autofill the Rule Name.
6. Optionally, enter a Description.
7. Select **Guest user access, based on criteria**.
8. Select the Field. In this example, select **Status**.
9. Select the Operator. In this example, select **not equal to**.
10. Enter the Value. In this example, enter Planned, Completed, Aborted. This displays only active Funding Programs to guest users.
11. Select the guest user profile from Share with.
    
    ![Configure the sharing rule](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/make_funding_programs_visible_2.png)
12. Click **Save**.