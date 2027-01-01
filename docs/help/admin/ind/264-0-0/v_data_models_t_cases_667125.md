---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cda271c67db447fb4cefe9685a92e8b9e4194bd066a1713fd06afb911766410d
title: Cases in Communications, Media and Energy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_data_models_t_cases_667125.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_data_models_t_cases_667125.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbbcaa3b1efd082d322a97e03541cf11602f3980b05468e589fc17c270b3ae14
description: With Communications, you can create different Case records depending on the type of issue a customer is having. Create billing cases for customers with billing complaints. Create service cases if there is something wrong with the service provided or a product associated with that service.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Cases in Communications, Media and Energy

With Communications, you can create different Case records depending on the type of issue a customer is having. Create billing cases for customers with billing complaints. Create service cases if there is something wrong with the service provided or a product associated with that service.

You can create Cases from the following objects:

- Accounts
- Contacts
- Statements
- Statement Line Items
- Assets

Communications extends the standard [Salesforce Case](https://help.salesforce.com/s/articleView?id=sf.cases_intro.htm&language=en_US) to include lookups to Statements and Statement Line Items. When viewing a billing statement or statement line item, you can see any associated disputes. When viewing a customer's service assets, you can see any associated trouble tickets.