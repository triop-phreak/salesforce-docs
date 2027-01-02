---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17ae675ef81fe87794952ae599a8f9eb7ab18701b3478c5184f188ff01685811
title: Disable the ClientId Enforcement Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/loyalty/guides/disable-clientid-enf-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/loyalty/guide/disable-clientid-enf-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f925979076d7ebf4b1363014da8d4f57bf89063b0b2f4d6ada15dfe02568041
products:
  - Loyalty Management
---
# Disable the ClientId Enforcement Policy

The Loyalty Management POS API OAuth Provider application serves as the authentication provider for the Loyalty Management POS API Powered by MuleSoft. For the Loyalty Management POS API OAuth Provider app to allow requests from any client application, and not just registered client applications, disable the Client ID Enforcement policy, which is enabled by default.

1. Login to Anypoint Platform account, and then go to **API Manager**.
2. Click **Loyalty Management POS API OAuth Provider**.
3. Click **Policies**.
4. For the Client ID Enforcement policy, click ![Menu](https://developer.salesforce.com/docs/media/loyalty-pos-menu.png) then disable the policy.
