---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3679326cb9db309e5100a9366e5c9d8021c326058b86ac522cc5163c0a2b333e
title: "OM Plus: Security and Encryption"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_om_plussecurity_and_encryption_240859.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_om_plussecurity_and_encryption_240859.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68cf89268b2af72227e2ced020a14f0eb1192d97daf1f70acc15ab3ae5dbf5be
description: The topics in this section describe the security aspects of Order Management Plus.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# OM Plus: Security and Encryption

The topics in this section describe the security aspects of Order Management Plus.

Order Management Plus architecture includes significant differences from that of Order Management Standard, most notably the addition of AWS. Order Management Plus approaches security from two perspectives: data at rest, and data in motion (for more information, see [Data Security](https://help.salesforce.com/s/articleView?id=ind.comms_t_data_security_240867.htm&release=264.0.0&type=5 "Industries Order Management Plus approaches security from two perspectives: data at rest and data in motion.")).

In either case, Order Management Plus data is secured by both the sending and receiving entity possessing the same encryption key.

For information about Order Management Standard security and encryption, see [https://trust.salesforce.com/en/](https://trust.salesforce.com/en/).

- **[Data Security](https://help.salesforce.com/s/articleView?id=ind.comms_t_data_security_240867.htm&release=264.0.0&type=5)**  
    Industries Order Management Plus approaches security from two perspectives: data at rest and data in motion.
- **[Data Protection Requirements Summary](https://help.salesforce.com/s/articleView?id=ind.comms_t_data_protection_requirements_summary_240895.htm&release=264.0.0&type=5)**  
    Data protection requirements include protection of Salesforce and fulfillment system credentials, access control for object parameters, disaster recovery plans, and more.
- **[OM Plus: Manage Secrets](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_plusmanage_secrets_240957.htm&release=264.0.0&type=5)**  
    With OM Plus, you can view and edit custom secrets directly from the XOM Administration page. For security reasons, you can't actually see the values of the secrets, but you can delete them and replace them with new values.
- **[Perimeter Security](https://help.salesforce.com/s/articleView?id=ind.comms_t_perimeter_security_241005.htm&release=264.0.0&type=5)**  
    Communication between SFDC and AWS is through two-way certificates, where both sides confirm their identity with certificates using HTTPs.
- **[Authorizing Access to Order Management Resources](https://help.salesforce.com/s/articleView?id=ind.comms_t_authorizing_access_to_order_management_resources_241011.htm&release=264.0.0&type=5)**  
    You can manage access to a resource for a specific user. For example, you can hide the Scope field on an Orchestration Plan Definition object type for a user profile. The Scope field is then be hidden on all Orchestration Plan Definition objects for that user profile.
- **[Managing Encryption Keys](https://help.salesforce.com/s/articleView?id=ind.comms_t_managing_encryption_keys_241121.htm&release=264.0.0&type=5)**  
    To ensure data security, we have implemented an additional level of encryption for PII and lets customers manage encryption keys. Vlocity ensures that nobody, including our own staff, can access this key without explicit authorization from the customer.
- **[Exposing an API Service to the Internet with Basic Authentication](https://help.salesforce.com/s/articleView?id=ind.comms_t_exposing_an_api_service_to_the_internet_with_basic_authentication_241397.htm&release=264.0.0&type=5)**  
    Order Management Plus allows you to configure credentials on AWS and protect the configured credentials from the rest of the application in a way that is not accessible by any user.
- **[How OM Plus Prevents Exposure of Personally Identifiable Information (­PII)­ from Salesforce Fields](https://help.salesforce.com/s/articleView?id=ind.comms_t_how_om_plus_prevents_exposure_of_personally_identifiable_informationpiifrom_salesforce_fields_241441.htm&release=264.0.0&type=5)**  
    The majority of PII sent to Order Management Plus is sourced from Salesforce. SFDC fields and attributes are two potential sources for PII. When a field participates in Mappings or in Conditions, the SFDC off-platform submit functionality retrieves all the fields required and passes them to Order Management Plus. These fields are stored in Order Management Plus, in the field Values JSON attribute on order items.