---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4a4eb779f86058d5a8dc1823c1c656c2429b90c618b4be48b90bcfa120703a6
title: Assign an Education Cloud Permission Set License to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_assign_an_education_cloud_permission_set_license_to_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_an_education_cloud_permission_set_license_to_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1013200915703ff315842d5bf5e21feebc7e62c36a3a682b996a7b7f18d5541
description: Users get different access to Education Cloud based on the license assigned to them.
products:
  - Education
release: "264"
---
# Assign an Education Cloud Permission Set License to Users

Users get different access to Education Cloud based on the license assigned to them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

- **[Assign Permission Set Licenses](https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_an_education_cloud_permission_set_license_to_users.htm&release=264.0.0&type=5)**  
    Before you configure the app, ensure that the Education Cloud Full Access permission set license is assigned to at least one user.
- **[Create a Permission Set for the Integration User](https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_an_education_cloud_permission_set_license_to_users.htm&release=264.0.0&type=5)**  
    Provide the integration user with the permissions and access they need in Education Cloud.
- **[Assign an Education Cloud Permission Set to Digital Experience Guest Users](https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_an_education_cloud_permission_set_license_to_users.htm&release=264.0.0&type=5)**  
    Assign the Education Cloud guest user permission set to anonymous users who can view Education Cloud components on an Experience site.

## Assign Permission Set Licenses

Before you configure the app, ensure that the Education Cloud Full Access permission set license is assigned to at least one user.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note The Education Cloud Full Access permission set license is also required for Salesforce admins to clone Education Cloud permission sets.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click the user's name.
3. In the Permission Set License Assignments related list, click **Edit Assignments**.
4. Select the **Education Cloud Full Access** permission set license.
5. Save your changes.

## Create a Permission Set for the Integration User

Provide the integration user with the permissions and access they need in Education Cloud.

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Click **New**.
3. Enter a label and API name for your Integration User permission set.
4. In License, select **Education Cloud Full Access**.
5. Save your changes.
6. Click **System Permissions**.
7. Click **Edit**, and then select **Access Education Cloud Objects**.
8. Save your changes.

After you create the permission set, assign access to the objects and fields that the integration user needs.

See Also:

- [Object Permissions](https://help.salesforce.com/s/articleview?id=platform.users_profiles_object_perms.htm&type=5)
- [Field Permissions](https://help.salesforce.com/s/articleview?id=platform.users_profiles_field_perms.htm&type=5)

## Assign an Education Cloud Permission Set to Digital Experience Guest Users

Assign the Education Cloud guest user permission set to anonymous users who can view Education Cloud components on an Experience site.

1. Clone the Education Cloud Guest Access permission set.
    1. From Setup, in the Quick Find box, find and select **Permission Sets**.
    2. Clone Education Cloud Guest Access.
    3. Enter a label and API name for your permission set.
    4. Save your changes.
2. Select the objects and fields to make available to your guest users.
    1. Open your cloned copy of Education Cloud Guest Access.
    2. Click **Object Settings**.
    3. Select an object, and then click **Edit**.
    4. Select the object and field permissions.
    5. Save your changes.
    6. Similarly, set object and field permissions for additional objects.
3. Assign the Education Cloud Guest Access permission set to your Experience site.
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
    2. Next to the site that you want to grant access to guest users, click **Builder**.
    3. Click ![Settings gear icon on Experience site.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_expcloudgear.png), and then click **General**.
    4. Select **Guest users can see and interact with the site without logging in**.
    5. In the Guest User Profile section, click the link to the guest user profile.
    6. On the user profile page, click **Assigned Users**.
    7. Select the name of the guest user.
    8. In the Permission Set Assignments section, click **Edit Assignments**.
    9. Add your cloned copy of the Education Cloud Guest Access permission set to the Enabled Permission Sets list.
    10. Save your changes.