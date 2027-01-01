---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe61ccd905506c3ea89928c66c0b966344c6f55314062d54a09b6e8db9304019
title: Omnistudio Data Mapper Load Examples (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_dataraptor_load_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_load_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac46648467f050cdd6914a50e29a1175e7a7077384a3ba4f5b45e8e16eef8def
description: For the managed package runtime, Data Mapper Load examples demonstrate formulas and object relationships, and working with attributes.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Data Mapper Load Examples (Managed Package)

For the managed package runtime, Data Mapper Load examples demonstrate formulas and object relationships, and working with attributes.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- **[Create a Contact and Use a Formula (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_contact_and_use_a_formula.htm&release=264.0.0&type=5)**  
    For the managed package runtime, an Omnistudio Data Mapper Load creates a record in the Salesforce Contact object. A formula checks whether the contact is over 18 years old: if so, a custom Authorized field is set to true.
- **[Create a Contact for an Existing Account (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_contact_for_an_existing_account.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the following example of an Omnistudio Data Mapper Load creates a record in the Salesforce Contact object. A link to an Account object record with a specific Id ensures that the new Contact is related to that Account.
- **[Add and Modify Account Attributes (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_and_modify_account_attributes.htm&release=264.0.0&type=5)**  
    For the managed package runtime, an Omnistudio Data Mapper Load adds or modifies Profile Attributes for the account with the specified Id.