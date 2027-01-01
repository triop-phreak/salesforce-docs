---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6993170ae9265c407458029093d19f2cdfb483b3087c0362800c0befb624a5b5
title: Guest User Enhancements with Vlocity Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_guest_user_enhancements_with_vlocity_products_27917.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_guest_user_enhancements_with_vlocity_products_27917.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 694f69e09f4220f8b327b6e85969cda8473809504287be52398fed8aa39e84a0
description: The guest user is part of several use cases in Vlocity, from anonymous e-commerce to insurance quotes. Vlocity products have been enhanced to follow Salesforce guidance.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Guest User Enhancements with Vlocity Products

The guest user is part of several use cases in Vlocity, from anonymous e-commerce to insurance quotes. Vlocity products have been enhanced to follow Salesforce guidance.

- **[Guest User Setup for Vlocity Products](https://help.salesforce.com/s/articleView?id=ind.v_admin_guest_user_setup_for_vlocity_products_27920.htm&release=264.0.0&type=5)**  
    Guest user profiles must be configured to allow access to the `namespace.ITrigger` class. Because this class is used across Vlocity products, use the appropriate product namespace, such as `vlocity_cmt` or `vlocity_ins`.
- **[CPQ and Digital Commerce Changes for Guest Users](https://help.salesforce.com/s/articleView?id=ind.v_admin_cpq_and_digital_commerce_changes_for_guest_users_27958.htm&release=264.0.0&type=5)**  
    The following subsets of the APIs for CPQ and Digital Commerce have been enhanced for guest users.
- **[Vlocity Insurance and Health Guest User Changes](https://help.salesforce.com/s/articleView?id=ind.v_admin_vlocity_insurance_and_health_guest_user_changes_28245.htm&release=264.0.0&type=5)**  
    A subset of the Vlocity Insurance services has been enhanced to work with guest users following Salesforce best practices.
- **[CLM Guest User Changes](https://help.salesforce.com/s/articleView?id=ind.v_admin_clm_guest_user_changes_28273.htm&release=264.0.0&type=5)**  
    Guest users can generate documents, such as a draft quote, and document generation has been enhanced to maintain data security.
- **[Data Mapper Guest User Changes](https://help.salesforce.com/s/articleView?id=ind.v_admin_dataraptor_guest_user_changes_28282.htm&release=264.0.0&type=5)**  
    Extract Data Mapper only work with a guest user if the record has been shared with the guest user. If you need to read a record that is not shared with the guest user, you must write custom Apex to run in system mode (without sharing).
- **[Saved OmniScript Guest User Changes](https://help.salesforce.com/s/articleView?id=ind.v_admin_saved_omniscript_guest_user_changes_28291.htm&release=264.0.0&type=5)**  
    Saved OmniScripts are stored in Salesforce and have changes to support the guest user.
- **[Custom Apex and Implementation with Guest Users](https://help.salesforce.com/s/articleView?id=ind.v_admin_custom_apex_and_implementation_with_guest_users_28310.htm&release=264.0.0&type=5)**  
    Custom code, if well written, would have user-mode most of the time. But with a guest user, you won’t be able to update records without system mode. All APIs used by the guest user should be tested to make sure they are working. Even custom Apex inside an Integration Procedure or implementing VlocityOpenInterface may require solution change and refactoring.
- **[Other Security Items with Guest User](https://help.salesforce.com/s/articleView?id=ind.v_admin_other_security_items_with_guest_user_28320.htm&release=264.0.0&type=5)**  
    Vlocity strongly recommends that you do the following tasks: