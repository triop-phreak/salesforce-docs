---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed9cf28e7e278670d00d6aca3b9544612660d1be82588dfdbfbff8d89ab526e6
title: Electronic Signature Envelope Configuration for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_electronic_signature_envelope_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_electronic_signature_envelope_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b6fde58833ab6656aba37bb533123d056234d64ea9295d4ada0dcc8fc681999
description: Using the Electronic Signature Envelope Config the system admin can define the default reminders and expiry for the envelopes submitted for eSignature.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Electronic Signature Envelope Configuration for Salesforce Contracts

Using the Electronic Signature Envelope Config the system admin can define the default reminders and expiry for the envelopes submitted for eSignature.

You can define these settings for custom objects and standard objects (opportunity, quote, order). The default values are defined for the standard objects.

For the contract object, if the signature settings are not defined in the Contract Type Config settings then the Salesforce Contracts application takes the values defined in the Electronic Signature Envelope Config.

For other standard and custom objects, if the reminder and expiry settings are not defined in the UI, the application takes the values defined in the Electronic Signature Envelop Config.

![Electronic signature envelope config settings page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_electronic_signature_envelope_config.png)

- **[Default Electronic Signature Envelope Configurations for Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_default_electronic_signature_envelope_configurations_for_contracts.htm&release=264.0.0&type=5)**  
    The Electronic Signature Envelope Config serves as a fallback for e-signature settings when the Contract Type Config doesn't define signature settings for a contract type.
- **[Edit Electronic Signature Envelope Configurations for Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_edit_electronic_signature_envelope_configurations_for_contracts.htm&release=264.0.0&type=5)**  
    Using the Electronic Signature Envelop Config the system admin can define the default reminders and expiration timeframes for envelopes submitted for e-signature.
- **[Create Electronic Signature Envelope Configurations for Standard and Custom Objects](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_electronic_signature_envelope_configurations_for_standard_and_custom_objects.htm&release=264.0.0&type=5)**  
    You can create default reminders and expiration timeframes for envelopes submitted for e-signature from the Electronic Signature Envelop Config.
- **[Edit Electronic Signature Envelope Configurations for Standard and Custom Objects](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_edit_electronic_signature_envelope_configurations_for_standard_and_custom_objects.htm&release=264.0.0&type=5)**  
    You can edit the default reminders and expiration timeframes for envelopes submitted for e-signature from the Electronic Signature Envelop Config.