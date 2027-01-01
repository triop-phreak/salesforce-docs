---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9d149299423847c0a27d30e7e3242adb07f6dbf353b7f7641a6a700b9b91026
title: Experience Cloud Setup Checklist for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_community_tips.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_community_tips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4a4279c975ad3029474cb963f0b39aa948531cfb76a0ce0e54546d0997f5474
description: Building an Experience Cloud site is the result of research, mapping goals, and defining your audience. At the same time, you must have all your ducks in a row so the actual implementation process is seamless. You know your org best, but use this general checklist to help you organize what you need for your Health Cloud Experience sites.
products:
  - Health
release: "264"
---
# Experience Cloud Setup Checklist for Health Cloud

Building an Experience Cloud site is the result of research, mapping goals, and defining your audience. At the same time, you must have all your ducks in a row so the actual implementation process is seamless. You know your org best, but use this general checklist to help you organize what you need for your Health Cloud Experience sites.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note External care team members require at least a Customer Community Plus license to become Experience site members and collaborate around a person's care plan.

## Before You Begin

_Gather your branding assets._

- High-resolution image of your company logo
- Color scheme (or an image to upload to automatically generate one)
- Image to use as a header
- Thumbnail images (385x385 pixels), if you’re using [Featured Topics](https://help.salesforce.com/apex/HTViewHelpDoc?id=networks_topics_featured.htm&language=en_US)

_Configure the internal Salesforce org:_

- [Enable Digital Experiences for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_enable_community.htm&release=264.0.0&type=5 "If you’re extending the Health Cloud console with Experience Cloud sites, the first step to set up a site is to enable digital experiences."). Choose a unique URL that works for your business, because you can’t change it after it’s been set.
- [Set up email templates](https://help.salesforce.com/apex/HTViewHelpDoc?id=email_create_a_template.htm&language=en_US) for any communication between the Experience site and its members (welcome email, resetting password email, etc.).
- [Enable the global header](https://help.salesforce.com/apex/HTViewHelpDoc?id=networks_enable_global_header.htm&language=en_US) for the system administrator profile and for any other profiles accessing your Experience site from the internal org.
- Enable any other features you plan to use in the site, such as Salesforce Knowledge.

## Set Up Health Cloud Profiles and Permissions for Experience Cloud Site Users

_Create an Experience Cloud user profile_

- [Create a Health Cloud Experience Cloud user profile](https://help.salesforce.com/apex/HTViewHelpDoc?id=admin_userprofiles.htm&language=en_US). To update the profile from Setup, enter Profile in the Quick Find box, then select **Profiles**. Clone the existing Community User profile and modify it, as needed.
- [Apply system permissions](https://help.salesforce.com/s/articleView?id=ind.admin_community_system_permissions.htm&release=264.0.0&type=5 "Health Cloud provides special system permissions that give Experience Cloud site users access to specific Health Cloud features.") to the custom profile so site users can access Health Cloud features.
- [Specify object-level permissions](https://help.salesforce.com/articleView?id=bi_security_salesforce_object_field_levels_control_access.htm&language=en_US). For example, add Read access to Accounts, Contacts, Cases, Documents, Problems, and Goals. In addition, site users need Read access to Timeline View Configuration, Filter Column, Filter Condition, and Filter Criterion to use Health Cloud Empower components.
- [Update field-level security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US). Grant access to fields that your Experience site users need to use. For example, update field-level security to make fields visible for the Problem and Goal objects.

_Create Experience Cloud users_

- [Create users](https://help.salesforce.com/articleView?id=networks_create_external_users.htm&language=en_US). When you create site users manually, assign a community user profile to them and clear the Salesforce 1 checkbox.
- Configure sharing settings for cases. To update the setting from Setup, enter Sharing in the Quick Find box, then select **Sharing Settings**. Make sure that you select **Enable External Sharing Model** and set external case sharing to **Private**. That way, users can collaborate only with the care teams they are members of. Care plan access is restricted by membership in the site, as well.

## Perform General Configuration Steps in Setup

_Perform the following setup tasks from the Digital Experience node in Setup._

- Select a template. Under All Sites, click **New**. If you’re creating an app for communicating with patients or members, choose the Health Cloud Consumer App template. For other purposes, select the Customer Service template. In either case, users get the same visual and functional experience whether they use a tablet, a mobile device, or their desktop.
- Enable the global header. The global header lets users switch between their Experience site and the internal organization. Users must be assigned the “View Global Header” permission by selecting it on standard profiles, by creating custom profiles, or by creating a permission set.
- Customize Experience Cloud site properties. From the Site Management page, select **Administration** | **Members** to customize the properties of the site.
- Enable private messages. From the Site Management page, select **Administration** | **Preferences**, select **Users can send and receive private messages**. Remember that both the sender and receiver of private messages must have a profile that is associated with the site.

## Perform Configuration Steps in Experience Builder

_Perform the following setup tasks using Experience Builder._

From Setup, enter All Communities in the Quick Find box, then select **All Communities**. Click **Manage** to work with an existing community.

- Brand your Experience Cloud site. Add your logo and use Experience Builder’s enhanced Branding Editor to efficiently apply color and style to your site.
- Edit site pages and components. Remove unwanted default pages from the Customer Service template and create more pages, as needed. To allow access to the new pages you create, be sure to update the navigation menu.
- Update component properties. Review and update the properties for the User Profile Header, the Search Publisher, and any other components that you use.
- Configure page layouts. Configure page layouts in the Page Editor for objects using the Record Information component.
- Preview, test, and publish your Experience Cloud site. Look at your site in a desktop browser window and on mobile devices. When you’re happy with your changes, click **Publish** in the toolbar.

#### See Also

- [_Salesforce Help_: Set Up and Manage Salesforce Experience Cloud](https://help.salesforce.com/articleView?id=networks_overview.htm&language=en_US)
- [_Salesforce Help_: Set Up and Manage Salesforce Communities](https://help.salesforce.com/articleView?id=networks_overview.htm&language=en_US)