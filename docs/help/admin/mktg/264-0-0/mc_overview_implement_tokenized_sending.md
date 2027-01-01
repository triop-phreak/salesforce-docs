---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eaf9b75ef3aec00a0d07da40f086afc4002207b6bc1c70d8f9da10bed0753101
title: Implement Tokenized Sending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_implement_tokenized_sending.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_implement_tokenized_sending.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fa6af9505e8ce76408c4aa4a13d4168e1246601bf0466d95b09b5e7b2086831
description: Before you enable Tokenized Sending in Marketing Cloud Engagement, review requirements and test the functionality. Note that some features don't work when Tokenized Sending is enabled but not yet implemented.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Implement Tokenized Sending

Before you enable Tokenized Sending in Marketing Cloud Engagement, review requirements and test the functionality. Note that some features don't work when Tokenized Sending is enabled but not yet implemented.

1. To ensure successful implementation, review the tokenized sending prerequisites and the Get and Resolve Token API specifications.
2. Develop your REST APIs for getting and resolving tokens.
3. Configure your APIs.
    1. Allowlist applicable IP addresses.
    2. From Setup, under Security, enter the endpoint and authentication credentials.
4. To test your configuration, save your endpoint and authentication credentials in the Security section.
    
    Review results of the test and fix your configuration accordingly. Improper configurations aren't saved.
5. Create a sample list with sample tokens, and import it.
6. Perform a test send using the sample list.
7. After a successful test send, your account is ready for production sends.

#### See Also

- [Resolve Token API Specification](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_resolve_token_api_specification.htm&release=264.0.0&type=5 "Marketing Cloud Engagement performs an HTTP POST to the URL that authenticates your sends. Your remote server replies in the specified format, allowing Engagement to parse and send to resolved email addresses or phone numbers.")
- [Get Token API Specification](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_get_token_api_specification.htm&release=264.0.0&type=5 "Use this information to provide token representation of plain text values. Marketing Cloud Engagement uses this API method to retrieve the token representation of a plain text value.")
- [IP Addresses for Inclusion on Allowlists in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_es_ip_addresses_for_inclusion.htm&release=264.0.0&type=5 "Add the Salesforce IP address to your allowlists so that your users can process login authentication requests. Allowing the entire set of IP addresses avoids unintended service disruptions caused by movement between primary and secondary instances.")
- [Tokenized Sending Prerequisites](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_tokenized_sending1.htm&release=264.0.0&type=5 "Use Tokenized Sending to send contact data that is too sensitive to store in your Marketing Cloud Engagement database. You can take information from your own data systems and transmit it via API for use at send time.")