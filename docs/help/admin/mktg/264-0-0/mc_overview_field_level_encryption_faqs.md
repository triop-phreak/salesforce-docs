---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0126b17c8848b1f1de8107fab2f6420e0d100608522fa60bedfd7143b837753
title: Frequently Asked Questions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_field_level_encryption_faqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_field_level_encryption_faqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6b8c62eaef946444f805777acbc80ab66c4d144e381b253d3e273bf2f91d7f9
description: Find answers to common questions about Field Level-Encryption in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Frequently Asked Questions

Find answers to common questions about Field Level-Encryption in Marketing Cloud Engagement.

- **[Can I Change or Rotate My Keys?](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_faq_change_rotate_key.htm&release=264.0.0&type=5)**  
    You can't rotate your Data Encryption Key (DEK). However, you can rotate the Key Encryption Key (KEK) that Marketing Cloud Engagement uses to encrypt your DEK.
- **[What Happens to Data from Audience Builder?](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_faq_audience_builder_data.htm&release=264.0.0&type=5)**  
    Marketing Cloud Engagement doesn’t decrypt data from Audience Builder. You can add data to encrypted fields, but you can’t query them.
- **[How is Field-Level Encryption Different from Data at Rest Encryption?](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_faq_fle_vs_tde.htm&release=264.0.0&type=5)**  
    Data at Rest Encryption encrypts the underlying files stored in the file system. It’s transparent to Marketing Cloud Engagement and doesn’t impact other features. Field-Level Encryption (FLE) protects sensitive data at the level of the Marketing Cloud Engagement application. Users and admins can’t view FLE data as plain text in the Marketing Cloud Engagement web interface.
- **[Can I Create a Data Extension with Field-Level Encryption Without Using a Template?](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_faq_use_encrypted_fields_de.htm&release=264.0.0&type=5)**  
    Yes. Use Contact Builder to create data extensions that use Field-Level Encryption. You don't need to copy an existing data extension that uses Field-Level Encryption.
- **[Why Do All Email Addresses Look the Same When Field-Level Encryption Is Enabled?](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_faq_email_address_format_with_fle_on.htm&release=264.0.0&type=5)**  
    When field-level encryption is turned on, email addresses in the All Subscribers list are shown in a similar format. Encrypted email addresses are displayed in this format: `Email_Unavailable_760544@exct.net`.
- **[Can I Use Suppression Lists When Field-Level Encryption is Enabled?](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_faq_use_suppression_lists.htm&release=264.0.0&type=5)**  
    Yes, you can use still suppression lists after enabling Field-Level Encryption. Add subscribers to your suppression lists by using their subscriber keys.
- **[Can I Use Data Filters when Field-Level Encryption is Enabled?](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_faq_data_filters_field_level_encryption.htm&release=264.0.0&type=5)**  
    No, you can’t use data filters when Field-Level Encryption is enabled in your account. Additionally, you can’t filter encrypted values or save data filters with encrypted fields.
- **[How Do Query Activities Work with Field-Level Encryption?](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_faq_max_query_activities_field_level_encryption.htm&release=264.0.0&type=5)**  
    You can use plain text values to filter, copy, or overwrite data in other data extensions with matching field types. Marketing Cloud Engagement can perform AMPscript functions on unencrypted data in a data extension, but can’t encrypt or decrypt manipulated data.
- **[Which Account Types Can Use Field-Level Encryption?](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_faq_account_types_using_field_level_encryption.htm&release=264.0.0&type=5)**  
    All Marketing Cloud Engagement account types can use Field-Level Encryption if they meet the requirements for doing so.
- **[Which Send Types Does Field-Level Encryption Support](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_faq_send_types_support_field_level_encryption.htm&release=264.0.0&type=5)**  
    Field-Level Encryption supports data extension sends and triggered sends.
- **[How Do I View the Data in an Encrypted Field?](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_faq_view_unencrypted_data.htm&release=264.0.0&type=5)**  
    Marketing Cloud Engagement automatically decrypts data stored in encrypted fields. Use personalization strings in sent emails, web pages, preview sends and landing pages to view the unencrypted data.
- **[Can I Use Field-Level Encryption with Tokenized Sending or Data Obfuscation?](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_faq_use_fle_with_tokenized_sending_data_obf.htm&release=264.0.0&type=5)**  
    No, you can’t use Field-Level Encryption with tokenized sending or data obfuscation.
- **[Can I Use Field-Level Encryption with Data at Rest Encryption?](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_faq_use_fle_with_tde_together.htm&release=264.0.0&type=5)**  
    You can use Data at Rest Encryption at the same time as Field-Level Encryption. Data at Rest Encryption encrypts the underlying files stored in the file system. Field-Level Encryption is applied at the application level for certain configurable fields.
- **[Can I Use Mobile Studio with Field-Level Encryption?](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_faq_use_mobile_studio_with_fle.htm&release=264.0.0&type=5)**  
    You can use Mobile Studio with Field-Level Encryption. Mobile Studio doesn’t permit encryption for mobile numbers used as subscriber keys and doesn’t decrypt mobile numbers at send time.