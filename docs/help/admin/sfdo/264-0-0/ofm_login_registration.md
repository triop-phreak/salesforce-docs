---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d861918b97c6ac3c802181839a4ab61dd2172a0262d5754a0b5bda141be93fa8
title: Configure the Registration and Login Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ofm_login_registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ofm_login_registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85962ad5314eae0ae853568af030f077a2caed14a04759e1d90560422caed16b
description: Set up the registration and login pages of your fundseeker portal.
products:
  - Nonprofit
release: "264"
---
# Configure the Registration and Login Pages

Set up the registration and login pages of your fundseeker portal.

- **[Update the Logo](https://help.salesforce.com/s/articleView?id=sfdo.ofm_login_registration.htm&release=264.0.0&type=5)**  
    The Fundseeker Starter Portal site template comes with a fictitious logo on the Registration and Login pages, which you can update with your own.
- **[Change the Background](https://help.salesforce.com/s/articleView?id=sfdo.ofm_login_registration.htm&release=264.0.0&type=5)**  
    The background for the login and registration pages are light gray (RGB 250, 250, 250) by default, but this can be changed.
- **[Configure the Registration Page](https://help.salesforce.com/s/articleView?id=sfdo.ofm_login_registration.htm&release=264.0.0&type=5)**  
    The out-of-the-box registration page includes several components, including Rich Content Editors and Self-Registration.
- **[Configure the Login Page](https://help.salesforce.com/s/articleView?id=sfdo.ofm_login_registration.htm&release=264.0.0&type=5)**  
    The login page includes two Rich Content Editors, Login Form, and Employee Login Link. Similar to the registration page, this page can be configured to meet your organization’s needs and branding.

## Update the Logo

The Fundseeker Starter Portal site template comes with a fictitious logo on the Registration and Login pages, which you can update with your own.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/setup.png), then click **Setup**.
2. Enter Digital Experiences in the Quick Find box, then click **All Sites**.
3. Click **Workspaces** for your site.
4. Click **Administration**.
5. Select **Login & Registration**.
6. Next to Logo File, click **Choose File**.
7. Select your organization’s logo then click **Open**.

## Change the Background

The background for the login and registration pages are light gray (RGB 250, 250, 250) by default, but this can be changed.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/setup.png), then click **Setup**.
2. Enter Digital Experiences in the Quick Find box, then click **All Sites**.
3. Click **Builder** next to your site.
4. Click ![Theme](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/theme.png), then click **Images**.
5. Click the Background Image box.
6. Click **Upload Image**.
7. Select an image file to display in the background of the login and registration page, then click **Open**.
8. Click **Add**.

## Configure the Registration Page

The out-of-the-box registration page includes several components, including Rich Content Editors and Self-Registration.

1. In Experience Builder, click ![Page Properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/settings_2.png) next to Home.
2. Click **Login**, then **Register**.

Let's add a welcome message to new registering users and add the ability for the user to create a password.

1. Click **Rich Content Editor**.
2. Click **Edit Content**.
3. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/images/icon_note.png)
    
    Note The Rich Content Editor also lets you change the size, formatting, and alignment of the text.
4. Click anywhere to close out of the Rich Content Editor.

Lastly, let's add a password field to the registration page.

1. Click **Self Registration**.
2. Select **Include Password Field?**

## Configure the Login Page

The login page includes two Rich Content Editors, Login Form, and Employee Login Link. Similar to the registration page, this page can be configured to meet your organization’s needs and branding.

For example, if you doesn't need the Social Login component, you can remove it.

2. Click **Login**.
3. ![Delete component on the Login page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/login_1.png)