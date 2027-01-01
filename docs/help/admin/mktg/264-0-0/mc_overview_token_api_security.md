---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f27dd3f0ce22c258d9c01f4f153ba9106c0e636f75bdeabb212029d429f7adc
title: Token API Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_token_api_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_token_api_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bdd6940500505e56be43cf5c13aa86a825d8cc38e9852057a30b9c0d269c9d9
description: Marketing Cloud Engagement can authenticate using your token resolver service with HTTP basic authorization or OAuth 2.0. Apex REST isn’t supported.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Token API Security

Marketing Cloud Engagement can authenticate using your token resolver service with HTTP basic authorization or OAuth 2.0. Apex REST isn’t supported.

## Basic Authorization

Tokenized Sending supports username and password authentication. Configure your endpoint to listen on port 443. When you implement your API framework, provide login credentials to your account executive. You can also allowlist Marketing Cloud Engagement IP addresses to secure your interactions.

## OAuth

Tokenized Sending supports the client\_credentials grant specified in the OAuth 2.0 specification. Engagement provides a username, password, and scope access to an OAuth endpoint and provides the resulting bearer token when accessing information from your data system.

To troubleshoot issues related to OAuth, log in as an admin. Then, check the setting at **Setup** | **Tokenized Sending**.

Although the MCE token request service connects to an OAuth 2.0 endpoint, using OAuth 2.0 doesn’t increase the security of the token exchange any more than the default HTTP Basic authentication. Using OAuth 2.0 adds increased overhead and network traffic during sends.

#### See Also

- [IP Addresses for Inclusion on Allowlists in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_es_ip_addresses_for_inclusion.htm&release=264.0.0&type=5 "Add the Salesforce IP address to your allowlists so that your users can process login authentication requests. Allowing the entire set of IP addresses avoids unintended service disruptions caused by movement between primary and secondary instances.")
- [OAuth Specifications](https://tools.ietf.org/html/rfc6749#section-3.3)