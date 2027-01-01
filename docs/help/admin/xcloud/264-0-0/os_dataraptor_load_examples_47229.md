---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1b9744004386a49be9421d0888fe3ee9080a1e9c55696f65366204714e31ade
title: Omnistudio Data Mapper Load Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_dataraptor_load_examples_47229.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_load_examples_47229.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3db29ab6009ec364b994ee652704fc49ac0dd36b7b47d9f57f7e245f29b08fe
description: Data Mapper Load examples demonstrate formulas and object relationships.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Data Mapper Load Examples

Data Mapper Load examples demonstrate formulas and object relationships.

- **[Create a Contact and Use a Formula](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_contact_and_use_a_formula_47232.htm&release=264.0.0&type=5)**  
    A common task for an Omnistudio Data Mapper Load is to create a record in a Salesforce object. Depending on the source data, the input might need light cleanup or a check for a particular field status. In this example, the Data Mapper load creates a record in the Contact object and sets the Authorized field to true if the contact is over 18 years old.
- **[Create a Contact for an Existing Account](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_contact_for_an_existing_account_47333.htm&release=264.0.0&type=5)**  
    A common task for an Omnistudio Data Mapper Load is to create a record in a Salesforce object that's linked to another object. In this example, a Data Mapper Load creates a record in a Contact object. A link to an Account object record with a specific Id ensures that the new Contact is related to that Account.