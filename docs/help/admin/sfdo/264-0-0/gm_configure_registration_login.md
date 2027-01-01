---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 165c252d53481fd0beae3598595b878ccbd988d48aa5d88f7bf26c1d460ef78f
title: GM Configure the Registration and Login Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_configure_registration_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_configure_registration_login.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 006df56a2bbde7e15adae634769693c14560c2b59ae556f2cbf06f77f5e24675
description: Set up the registration and login pages that your users see when they access the grants portal.
products:
  - Nonprofit
release: "264"
---
# GM Configure the Registration and Login Pages

Set up the registration and login pages that your users see when they access the grants portal.

- **[Update the Logo](https://help.salesforce.com/s/articleView?id=sfdo.gm_configure_registration_login.htm&release=264.0.0&type=5)**  
    The Grantee Portal site template comes with a fictitious logo on the Registration and Login pages, which you can update with your own.
- **[Change the Background](https://help.salesforce.com/s/articleView?id=sfdo.gm_configure_registration_login.htm&release=264.0.0&type=5)**  
    The background for the login and registration pages are light gray (RGB 238, 238, 238) by default, but this can be changed.
- **[Configure the Registration Page](https://help.salesforce.com/s/articleView?id=sfdo.gm_configure_registration_login.htm&release=264.0.0&type=5)**  
    The out-of-the-box registration page includes several components, including Rich Content Editors and Self-Registration.
- **[Configure the Login Page](https://help.salesforce.com/s/articleView?id=sfdo.gm_configure_registration_login.htm&release=264.0.0&type=5)**  
    The login page includes two Rich Content Editors, Login Form, and Employee Login Link. Similar to the registration page, this page can be configured to meet your organization’s needs and branding.

## Update the Logo

The Grantee Portal site template comes with a fictitious logo on the Registration and Login pages, which you can update with your own.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/setup.png), then click **Setup**.
2. Enter Digital Experiences in the Quick Find box, then click **All Sites**.
3. Click **Workspaces** for your site.
4. Click **Administration**.
5. Select **Login & Registration**.
6. Next to Logo File, click **Choose File**.
7. Select your organization’s logo then click **Open**.

## Change the Background

The background for the login and registration pages are light gray (RGB 238, 238, 238) by default, but this can be changed.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/setup.png), then click **Setup**.
2. Enter Digital Experiences in the Quick Find box, then click **All Sites**.
3. Click **Builder** next to your site.
4. Click ![Theme](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/theme.png), then click **Images**.
5. Click the Background Image box.
6. Click **Upload Image**.
7. Select an image file to display in the background of the login and registration page, then click **Open**.
8. Click **Add**.

## Configure the Registration Page

The out-of-the-box registration page includes several components, including Rich Content Editors and Self-Registration.

1. In Experience Builder, click ![Page Properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/settings_2.png) next to Home.
2. Click **Login**, then **Register**.
3. Click into any of the components to edit. ![Registration page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/registration_1.png)

Let's add a welcome message to new registering users and add the ability for the user to create a password.

1. Click **Rich Content Editor**.
2. Click **Edit Content**.
3. Enter a new statement. Since this is visible to registering users, enter a short welcome message.![Update welcome message on the registration page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/registration_2.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/images/icon_note.png)
    
    Note The Rich Content Editor also lets you change the size, formatting, and alignment of the text.
4. Click anywhere to close out of the Rich Content Editor.

Lastly, let's add a password field to the registration page.

1. Click **Self Registration**.
2. Select **Include Password Field?**
3. Click anywhere to close out of the Self Registration component menu to close it. The Create Password and Confirm Password fields are visible immediately.![Updated registration page with welcome message and Create Password and Confirm Password fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/registration_3.png)

## Configure the Login Page

The login page includes two Rich Content Editors, Login Form, and Employee Login Link. Similar to the registration page, this page can be configured to meet your organization’s needs and branding.

For example, if you doesn't need the Employee Login Link component, you can remove it.

1. In Experience Builder, click ![Page Properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/settings_2.png) next to Home.
2. Click **Login**.
3. Hover over the component, then click ![Trash icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/trashicon.png) to remove a component.
    
    ![Delete component on the Login page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/login_1.png)