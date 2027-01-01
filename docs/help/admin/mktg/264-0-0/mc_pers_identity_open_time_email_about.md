---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0b3a1244f585bdb4679b4c29188cbcc37c228d9cdef818cdb55b1997a208c9d
title: About Identity System Setup for Open Time Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_identity_open_time_email_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_identity_open_time_email_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 929bc837d8459d4f544d6f9f14101883e4010dd5a3b328f50aadc28d671e7341
description: Learn about setting up the identity system for open time email campaigns.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# About Identity System Setup for Open Time Email

Learn about setting up the identity system for open time email campaigns.

## Before You Configure

Before configuring Personalization’s identity system for Open Time Email campaigns, make sure to review this information:

- [Identity Types and Attributes](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_identity_type_attributes.htm&release=264.0.0&type=5 "Personalization’s identity system uses deterministic matching to create a Unified Customer Profile for each of your customers. Specific identifiers, called identity types, determine how to process web events, API events, and channel events to identify users from various sources. Personalization includes several built-in identity types, such as email address and customer ID. If the built-in identity types don’t meet the needs of your organization, you can create additional identity types.")
- [Built-In Identity Types](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_identity_type_built_in.htm&release=264.0.0&type=5 "Identity types are specific identifiers that determine how Personalization processes web events, API events, and channel events to identify users from various sources. Personalization includes several built-in identity types, such as email address and customer ID. The built-in identity types don’t require configuration other than setting up event capture mechanisms, such as the sitemap or ETL jobs.")

## Identity Types in Open Time Email Campaigns

The built-in email address identity type is the default identifier for Open Time Email campaigns. You can change the identity type that Personalization uses for identity lookup and merging user profiles. For example, if you have email address and loyalty ID as identity types, you can use the loyalty ID instead of email address.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)

Note Open Time Email campaigns require an identity type value of at least four characters.