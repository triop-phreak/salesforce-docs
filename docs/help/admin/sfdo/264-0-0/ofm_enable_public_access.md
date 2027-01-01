---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8204215327e7146ea240c237e1fb2af4b02e9b045d81d14e91c22ff8621cb0f
title: Enable Public Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ofm_enable_public_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ofm_enable_public_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d615a83439feb3ac242cf482aa1247ef987c2af6d50669624c46f06869cbc1bb
description: Configure which users can access the fundseeker portal.
products:
  - Nonprofit
release: "264"
---
# Enable Public Access

Configure which users can access the fundseeker portal.

- **[Enable Public Access](https://help.salesforce.com/s/articleView?id=sfdo.ofm_enable_public_access.htm&release=264.0.0&type=5)**  
    After creating the fundseeker portal, decide how visible you want it to be to people who haven’t registered for an account or logged in. These are considered guest users.

## Enable Public Access

After creating the fundseeker portal, decide how visible you want it to be to people who haven’t registered for an account or logged in. These are considered guest users.

For example, if you want guest users to see the home page and view Funding Programs without registering for an account, you can enable public access.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/setup.png), then click **Setup**.
2. Enter Digital Experiences in the Quick Find box, then click **All Sites**.
3. Click **Builder** next to your new portal.
4. If this is your first time in your fundseeker portal, click **Continue** to learn more about using Experience Builder. If you are ready to start configuring the template, close out of the Experience Builder introduction pop-up.
5. Click ![Settings icon next to Home](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/enable_access_settings.png), then select **Public** from Page Access. This allows guest users to view the Grantee Portal Home Page. When deselected, a guest user is required to register and log in to view your portal.
    
    ![Select Public from Page Access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/enable_access_2.png)
6. Click ![Site Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/enable_access_settings_2_1.png) to open Settings.
7. Select **Public can access the site** to allow users to view your site based on your guest user profile. This makes pages such as View Funding Programs accessible to guest users.

![Select Public can access the site.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/ofm_publicaccess.png)

These settings enable guest users' access to your portal. You still need to ensure the appropriate organization-wide defaults and object and field level access are set for the guest user profile based on what you want the guest user to see.