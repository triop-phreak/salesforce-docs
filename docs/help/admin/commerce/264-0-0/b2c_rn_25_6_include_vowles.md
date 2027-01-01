---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbdf155b8ac552a8209cd4446ad215de1c726708b6f6a35bd2a4f92da2a7f08b
title: Set the Default for Include Vowels and Y to No for Coupon Codes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_6_include_vowles.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_6_include_vowles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6dc31f1dec9cdd16d7c141834584a9a6794d6ebe9f3bbc7f95aeb50ff1c47fdb
description: The default setting for generating coupon codes now excludes vowels and the letter Y. This change helps prevent system-generated coupon codes that are potentially offensive or confusing.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set the Default for Include Vowels and Y to No for Coupon Codes

The default setting for generating coupon codes now excludes vowels and the letter Y. This change helps prevent system-generated coupon codes that are potentially offensive or confusing.

**How:** For new sites, the default value of the preference Include Vowels and Y is set to No. To update the setting for existing sites, in Business Manager, select the **apps icon** | **Merchant Tools** | **Site** | **Site Preferences** | **Coupons** and update the setting to No.