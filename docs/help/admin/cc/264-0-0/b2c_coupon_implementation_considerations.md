---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb55ddb71e7682df3f473a9d0a547ddf58faac91196a29bca28580d063d03577
title: Coupon Considerations for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_coupon_implementation_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_coupon_implementation_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fe43c45a63076394df2e4e7816ed0fb42fdc845d3fdc35f734a9efac1b6a99f
description: Review these guidelines as you implement coupons for your B2C Commerce storefront.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Coupon Considerations for B2C Commerce

Review these guidelines as you implement coupons for your B2C Commerce storefront.

## Plan the Use of Coupons

- Identify when you want to use coupons.
- Define the coupons that you want to offer for a promotion.
- Decide who is responsible for creating, reviewing, and testing them.
- Define type, quantity, and restrictions for each coupon.
- Decide how to populate your site with coupons, during development or when the site is live.
- Determine whether to export order data including coupon redemption data to your order management system and how to format it.

## Design

- Include coupon messaging in wireframe development.
- Provide for coupon messaging in the shopping cart.

## Build Phase

Build code to support your coupon requirements.

## Development and Testing

To facilitate development and testing:

- Create users with permissions that are in line with merchant-defined business processes.
- Create an initial set of test promotions and coupons. Be sure to include coupon types planned for use in the future, not just coupons going live initially.
- Test the import and export processes, if applicable.

- **[Coupon Best Practices for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_coupon_best_practices.htm&release=264.0.0&type=5)**  
    Consider these recommended practices for coupon use with your B2C Commerce storefront.

#### See Also

- [Coupon Best Practices for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_coupon_best_practices.htm&language=en_US)