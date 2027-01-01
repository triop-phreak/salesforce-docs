---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29a5b42288852d540a0efb47cafcde485793b5a68b3613d0638e6a804a100300
title: Domain Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_domain_registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_domain_registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 987e1570666346182ef3a757278329a59b2634fcf04e9aae714638208029de39
description: Domain Registration verifies From addresses of accounts that aren't part of a recommended authenticated domain. To streamline the verification process and avoid sending restrictions, register a non-authenticated domain and validate the entire domain’s ownership. All associated user email addresses that use the registered domain are verified without sending an email to that address. Authenticating a domain in Marketing Cloud Engagement requires a Sender Authentication Package or Private Domain.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Domain Registration

Domain Registration verifies From addresses of accounts that aren't part of a recommended authenticated domain. To streamline the verification process and avoid sending restrictions, register a non-authenticated domain and validate the entire domain’s ownership. All associated user email addresses that use the registered domain are verified without sending an email to that address. Authenticating a domain in Marketing Cloud Engagement requires a Sender Authentication Package or Private Domain.

## Prerequisite

- Determine who manages your DNS records. Work with this person to make applicable changes.

## How Domain Registration Works

When you enter a domain using Register Domain in From Address Management, a token is generated. Provide the token to the agency or department that manages your domain name. They place the token in a new text record in the DNS record for your domain. As you continue the domain registration process, Engagement verifies that the generated token and the DNS text record token match via a DNS lookup. If both tokens match, the domain is registered.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note It can take up to 24 hours for the new text record to populate your DNS record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note If you don’t register the token, the domain status shows as Pending and you can’t delete it. This token automatically disappears when it expires, 90 days after you created it.

- **[Register a Domain in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_es_register_a_domain.htm&release=264.0.0&type=5)**  
    Register a non-authenticated domain and validate an entire domain’s ownership by using Domain Registration in your Marketing Cloud Engagement settings. All associated user email addresses that use the registered domain are verified without sending an email to that address.