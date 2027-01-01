---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b9f19d0b0431abcc5275becfd23c9d3f924d938295fe4dab0dd320bb940c6dd
title: System-Generated Coupon Codes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_system_generated_coupon_codes_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_system_generated_coupon_codes_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a054ebb5b1c94b9323df7fc89bb2b3304bf783f9edea44daa82a0d6d848447a
description: To auto-generate many unique, one-time-use codes, use system-generated coupon codes. These codes are useful for large-scale promotions, like an email blast, and you can customize These codes are useful for large-scale promotions, like an email blast, and you can customize them for a personalized B2C Commerce shopping experience. for the coupon campaign or pool.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# System-Generated Coupon Codes

To auto-generate many unique, one-time-use codes, use system-generated coupon codes. These codes are useful for large-scale promotions, like an email blast, and you can customize These codes are useful for large-scale promotions, like an email blast, and you can customize them for a personalized B2C Commerce shopping experience. for the coupon campaign or pool.

After the total number of coupon codes across all sites exceeds one million, replication of codes from staging to production slows significantly. System-generated coupon codes don't increase replication time with increased coupon codes. Coupons with over ten thousand codes perform better with system-generated codes.

Configure new coupon codes in Business Manager. Existing coupon codes don’t change after you originally generate them. If you generate more codes for an existing coupon code group, the system adds the codes to the group. So, if the group has one million codes and you generate 100 thousand more, the group has a total of 1.1 million total codes.

## Guidelines for Increasing System-Generated Codes

System-generated codes can result in billions of unique combinations. When the system initially creates these codes, each coupon ID has a fixed limit. Increasing the code length or changing the prefix of an existing coupon ID doesn't reset this limit or provide a new pool of codes. To increase the number of system-generated coupon codes, review these guidelines.

- (Recommended) Specify a new coupon ID, and assign it to your existing campaign or promotion. A new internal counter starts, along with a new pool of codes.
- Increase the number of coupon codes by using an existing coupon ID.
- Don’t change the coupon prefix or add more numbers to the code. These actions invalidate any existing coupon codes.

- **[Configure System-Generated Coupon Codes for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_system_generated_codes.htm&release=264.0.0&type=5)**  
    To auto-generate codes, first set the coupon code preferences, then configure the code settings. After you generate the codes, specify the coupons redemption conditions.

#### See Also

- [Configure Single or Multiple-Code Coupons for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_single_multiple_code_coupons.htm&language=en_US)
- [Configure System-Generated Coupon Codes for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_system_generated_codes.htm&language=en_US)