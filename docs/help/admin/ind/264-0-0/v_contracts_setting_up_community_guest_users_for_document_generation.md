---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d38d13d92bbfa109eac674249ee3a36865b7860b5ca54ef1853818f034f4a4d6
title: Setting Up Community Guest Users for Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_setting_up_community_guest_users_for_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_setting_up_community_guest_users_for_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bb89991c00836645f258334746e835359ca914fe63338217396e122eaeb37b8
description: To enable community guest users for document generation, complete this series of setup tasks.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Setting Up Community Guest Users for Document Generation

To enable community guest users for document generation, complete this series of setup tasks.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

Before you can install the ​Salesforce Industries Communications, Media, and Energy Winter '22package, you must enable the option **Content Deliveries feature can be enabled for users**. For details about the Content Deliveries feature, see [Set Up Content Deliveries](https://help.salesforce.com/articleview?id=content_delivery_about.htm&amp;type=5). This functionality includes giving access to guest users to download PDFs. For details about enabling the option, see [Preparing to Install the ​Salesforce Industries Communications, Media, and Energy Vlocity Applications Package](https://help.salesforce.com/s/articleview?id=ind.comms_preparing_to_install_the__salesforce_industries_communications__media__and_energy_vlocity_applications_package.htm&type=5).

1. Verify the secure guest user record access.
2. Give the guest user access to the community.
3. Set up general settings.
4. Set up permission sets.
5. Set up sharing rules for document templates, Omniscripts, and Data Mappers.
6. Set up PDF downloads.

- **[Verify the Secure Guest User Record Access](https://help.salesforce.com/s/articleView?id=ind.v_contracts_verify_the_secure_guest_user_record_access.htm&release=264.0.0&type=5)**  
    Starting with the Salesforce Winter ’21 release, the Secure Guest Users feature is enabled.
- **[Give the Guest User Access to the Community](https://help.salesforce.com/s/articleView?id=ind.v_contracts_give_the_guest_user_access_to_the_community.htm&release=264.0.0&type=5)**  
    Complete the following procedure.
- **[Set Up the Default Owner for Records](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_the_default_owner_for_records.htm&release=264.0.0&type=5)**  
    If you don’t set up a default owner and the security feature is enabled, the user who created the community is automatically assigned as the record owner.
- **[Set Up Guest Users for Uploading Documents](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_guest_users_for_uploading_documents.htm&release=264.0.0&type=5)**  
    Before guest users can insert documents, you must set up the ability to upload files.
- **[Add Guest Users to the Vlocity Document Template Library](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_guest_users_to_the_vlocity_document_template_library.htm&release=264.0.0&type=5)**  
    You must add guest users to the Vlocity Document Template library.
- **[Set Up Object Permissions for Document Generation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_object_permissions_for_document_generation.htm&release=264.0.0&type=5)**  
    Vlocity recommends that you set up a permission set for document generation, and assign it to the guest user profile. This is the best practice instead of adding these configurations directly to a profile.
- **[Add the Document Generation Permission Set to the Guest User Profile](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_the_document_generation_permission_set_to_the_guest_user_profile.htm&release=264.0.0&type=5)**  
    After you create the document generation permission set, you must add it to the guest user profile.
- **[Add Other Permission Sets](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_other_permission_sets.htm&release=264.0.0&type=5)**  
    If you want to use tokens in document templates for extracting data, you can add Read permission in the permission sets of the guest user.
- **[Set Up Sharing Rules](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_sharing_rules.htm&release=264.0.0&type=5)**  
    Sharing rules grants guest users read access to records, according to the rule.
- **[Set Up a Connected App](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_a_connected_app.htm&release=264.0.0&type=5)**  
    You must set up a connected app first in order to allow guest users to download PDFs.
- **[Edit the Connected App](https://help.salesforce.com/s/articleView?id=ind.v_contracts_edit_the_connected_app.htm&release=264.0.0&type=5)**  
    After you set up the connected app, you must make the following changes to it.
- **[Set Up Authentication Providers](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_authentication_providers.htm&release=264.0.0&type=5)**  
    Now that you set up the connected app, you can set up the authentication providers.
- **[Set Up Named Credentials](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_named_credentials.htm&release=264.0.0&type=5)**  
    Complete the following procedure to set up named credentials for the connected app. Vlocity uses the named credential to create the content distribution record and respective URL to download the document.
- **[Create a Custom Setting for Named Credentials](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_a_custom_setting_for_named_credentials.htm&release=264.0.0&type=5)**  
    This configuration is for the named credential that Vlocity uses to create the content distribution. To create a custom setting for your named credentials, complete the following.