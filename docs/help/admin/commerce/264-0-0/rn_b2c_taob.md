---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b61f640adb0c58a2b10bc771514f81584246c0da49177cc53314b3807dd4b73
title: Authorize Agents to Assist Shoppers with the Trusted Agent on Behalf Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_taob.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_taob.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de9cd03f5871ea453321a00b96e3a48af0e8630e11b40617c664b41db74cc836
description: Shopper Login and API Service (SLAS) now supports an authorization method called trusted agent on behalf (TAOB).
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Authorize Agents to Assist Shoppers with the Trusted Agent on Behalf Service

Shopper Login and API Service (SLAS) now supports an authorization method called trusted agent on behalf (TAOB).

Using this method, a trusted agent can get a shopper token that allows the agent to assume the role of a particular shopper and perform actions on their behalf. For example, an agent can assume the role of a shopper and perform actions such as updating their order.

![Login flow for a trusted agent.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/b2c_commerce_release_notes/images/22_10/taob_image.png)

The typical API requests and responses used to implement a login flow for a trusted agent.