---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d64c8a3e29a3be4da876e43df630cfa024121b77ede32914372f3ef84c959d76
title: 21.2 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_21_2_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_21_2_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 239e66fa66d6482206646bb57f239b0b58cfde8c0ca1329806c6945fd2ac26c8
description: The B2C Commerce 21.2 release occurs January 21, 2021 through February 23, 2021.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 21.2 Release

The B2C Commerce 21.2 release occurs January 21, 2021 through February 23, 2021.

Stay current with all the important B2C Commerce product updates by reviewing the release notes! For a closer look at the features and enhancements in this release, watch the [21.2 Product Release Preview](https://salesforce.vidyard.com/watch/ZWNUCVPaZ9MPaJiR7GtnP3?) video or [download](https://org62.my.salesforce.com/sfc/p/#000000000062/a/3y000000oQbN/8ZU2H1wy.LIsUyFSqn6GPIMDxGoTfyNpFIqV_w_fIzM) a PDF of the Preview.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Access New JavaScript Features and Functionality with the Latest Compatibility Mode](https://help.salesforce.com/s/articleView?id=commerce.rn_comp_mode_b2c_21_2_w8484513_la.htm&release=264.0.0&type=5)**  
    When you select compatibility mode 21.2, the B2C Commerce Server-Side JavaScript engine supports elements from ECMAScript 6 (ES6) and later. With compatibility mode 21.2, you can access numerous fixes and new and expanded features, including new top-level built-in types and methods for existing classes.
- **[Assign Customer Names when Creating External Profiles with OCAPI](https://help.salesforce.com/s/articleView?id=commerce.rn_ext_profile_name_b2c_21_2_w8552635_as.htm&release=264.0.0&type=5)**  
    When creating an external customer profile with the OCAPI Shop API `/dw/shop/v21_2/customers/ext_profile` endpoint, you can now specify a first name and last name.
- **[Determine Whether a Customer Has an External Profile](https://help.salesforce.com/s/articleView?id=commerce.rn_get_customer_ext_profile_b2c_w8449192_21_2_je.htm&release=264.0.0&type=5)**  
    If your client application authenticates customers through an external Identification Provider (IDP) such as Google or Facebook, each customer needs an external profile. You can now make a GET call to the Shop API customers/ext\_profile endpoint to determine whether customer has an external profile.
- **[Manage Inventory with Salesforce Omnichannel Inventory](https://help.salesforce.com/s/articleView?id=commerce.rn_integrate_omnichannel_inventory_b2c_21_2_w8378515_as.htm&release=264.0.0&type=5)**  
    You can support real-time availability for your storefront experiences by integrating with the new Salesforce Omnichannel Inventory product. B2C Commerce provides a seamless native integration that you can configure using clicks, not code.
- **[A Unique ID Was Added to Log Files for Jobs](https://help.salesforce.com/s/articleView?id=commerce.rn_job_file_names_b2c_21_2_w8552701_la.htm&release=264.0.0&type=5)**  
    The name of the log file for a job executed in the new job framework now includes a unique ID.
- **[Use Strong Authentication as Required for Some Business Manager Modules](https://help.salesforce.com/s/articleView?id=commerce.rn_mfa_warning_b2c_21_2_w8520479_la.htm&release=264.0.0&type=5)**  
    For security reasons, starting with Release 21.3, you must use strong authentication, such as through Multi-factor Authentication (MFA) with Account Manager, to access certain Business Manager modules. In Release 21.2, a warning message appears if you try to access these modules without using strong authentication.
- **[A New Quota and Logging for Objects Embedded in HTML Attributes Were Added](https://help.salesforce.com/s/articleView?id=commerce.rn_new_quota_b2c_21_2_w8520607_la.htm&release=264.0.0&type=5)**  
    Starting with Release 21.3, only users with strong authentication, such as through MFA with Account Manager, can include objects embedded with iframe, object, applet, or embed tags into HTML attributes. A new quota implemented in Release 21.2, `api.object.EmbeddedObjectInHTMLAttributeUserWithoutStrongAuth`, helps you to prepare for the upcoming 21.3 restriction. Use the new quota to see if you have objects embedded in HTML attributes and if so, make sure that users who embed such objects use strong authentication.
- **[Deleted Impex and Temp Files No Longer Being Retained in Trash Folders for 30 Days](https://help.salesforce.com/s/articleView?id=commerce.rn_no_trash_files_b2c_21_2_w8553458_la.htm&release=264.0.0&type=5)**  
    As previously announced, updated file retention rules are applied to files in the /Logs, /Securitylogs, /Impex, and /Temp folders. During the transition period to these new rules, some instances used /Impex/\_trash and /Temp/\_trash folders to retain deleted files for 30 days. The transition period ends with the 21.2 release for POD sandbox and primary instances. /Impex and /Temp files are now deleted without first being moved to the \_trash folders.
- **[Add Product Sets as Qualifying or Discounting Conditions for Promotions](https://help.salesforce.com/s/articleView?id=commerce.rn_product_set_promotion_qualifer_b2c_21_2_w8487083_lb.htm&release=264.0.0&type=5)**  
    You can add product sets as qualifying or discounting conditions to all promotion rules, except for the Choice of Bonus Product rule. When you add Product Set ID as a qualifying or discounting condition, any product belonging to that set can trigger the promotion and receive a discount from the promotion, or both. The only exception is that a Choice of Bonus Product rule promotion can’t use a product set to define the bonus products.
- **[Use the Profile Connector API](https://help.salesforce.com/s/articleView?id=commerce.rn_profile_connector_b2c_21_2_w8851114_mjb.htm&release=264.0.0&type=5)**  
    The Salesforce Profile Connector API is generally available as of February 22, 2021.