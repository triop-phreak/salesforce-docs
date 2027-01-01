---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 800f2abfb920e432aa8db17a04a99ac341040165a55a774583c4aff8e6d597a8
title: Ensure Accurate Custom Attribute Values with Language Fallback
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_6_accurate_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_6_accurate_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c130c2c77d82f6303764e4d2c6b71449986f2ef47509949ee17084bca13d9ab7
description: We updated MultiValueCustomAttributes to respect your language fallback settings. Now, if a custom attribute is requested in a language without a translation, and fallback is disabled, no value is returned. This ensures data accuracy.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Ensure Accurate Custom Attribute Values with Language Fallback

We updated `MultiValueCustomAttributes` to respect your language fallback settings. Now, if a custom attribute is requested in a language without a translation, and fallback is disabled, no value is returned. This ensures data accuracy.

**Why:** This update ensures that your custom attribute values are accurate and consistent across different languages, preventing the display of incorrect or default values when language fallback is disabled.