---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc5640cb9942b47db06cbcd1b3617f96715e4e5eb20468a20f602819e45fd44c
title: Set Authorization Methods for Password-Protected Storefronts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_3_set_auth_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_3_set_auth_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02479adfafbeeee602211ad01477c0ca40d1bab20e2998124fbb88cbf6afcf4f
description: Business Manager administrators now have more options for managing access to a password-protected storefront. Administrators can select, the authentication method that’s best suited for their storefront.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Authorization Methods for Password-Protected Storefronts

Business Manager administrators now have more options for managing access to a password-protected storefront. Administrators can select, the authentication method that’s best suited for their storefront.

**How:** In Business Manager, select **Apps** | **Administration** | **Sites** | **manage Sites** | **SiteName** | **Site Status**. When **Select the Site Status** is set to Online (Protected), these authentication options are available:

- **Access using shared password**: Protect your storefront with a shareable password and user name.
- **Access using users password or access key**: Business Manager users with the functional permission `Access_Protected_Storefront` can use their credentials to log onto the Storefront.
- **Access using Storefront Toolkit**: Business Manager users with the functional permission `Access_Protected_Storefront` can use the Storefront Toolkit to access the storefront, without providing credentials.
- **Access using Storefront Toolkit without functional permission**: All Business Manager users can use the Storefront Toolkit to access the storefront, without providing credentials.

If the Storefront Preview doesn’t work with the new Storefront Toolkit, you can give Business Manager users permission to open a preview directly in the storefront. To do this, update the Organisation Profile or My Profile settings.

In Business Manager, select **Apps** | **Administration** | **Organization** | **Organization Profile** | **Default mode for all preview links**

- **Open in Storefront Toolkit**: opens storefront preview in new Storefront Toolkit
- **Open Direct on Storefront**: opens preview directly in storefront

Under User Profile, select **My Profile** | **Preview Link Mode**

- **Organisation Default**: uses the default value from the Organisation Profile
- **Open in Storefront Toolkit**: opens storefront preview in new Storefront Toolkit
- **Open Direct Link in Storefront**: opens preview directly in storefront