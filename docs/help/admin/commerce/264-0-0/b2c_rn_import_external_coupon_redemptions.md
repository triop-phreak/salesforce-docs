---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d50a22980eeab3ad0882aee6a01a4045a5af6e60d5372752d9083ba39cb235ee
title: Import External Coupon Redemptions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_import_external_coupon_redemptions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_import_external_coupon_redemptions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cefa537b4a94a52bc682dd5f0cdd44f0c4ea4d67c3499c1ccdeaf2d2c3ea6dc
description: You can now update the status of a coupon redeemed outside of B2C Commerce using the new Coupon Redemption API (/organizations/{organizationId}/coupons/actions/redeem). To identify the source of redemption for an external coupon, use a custom reference ID or any custom string. You can also add an optional email address to the redemption for further tracking and communication. To update multiple coupon redemptions at one time, use the new ImportCouponCodeRedemptionsStep job step. This bulk import, which works only in merge mode, streamlines the process of managing multiple redemptions at scale.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import External Coupon Redemptions

You can now update the status of a coupon redeemed outside of B2C Commerce using the new Coupon Redemption API (`/organizations/{organizationId}/coupons/actions/redeem)`. To identify the source of redemption for an external coupon, use a custom reference ID or any custom string. You can also add an optional email address to the redemption for further tracking and communication. To update multiple coupon redemptions at one time, use the new `ImportCouponCodeRedemptionsStep` job step. This bulk import, which works only in merge mode, streamlines the process of managing multiple redemptions at scale.

#### See Also

- [B2C Commerce API](https://developer.salesforce.com/docs/commerce/commerce-api/overview)
- [Create a Rule-Based Categorization Rule Set for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_coupon_redemption.htm&language=en_US)
- [View Coupon Redemptions for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_viewing_coupon_redemptions.htm&language=en_US)
- [Coupons and Coupon Code Object Import/Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_coupons_and_coupon_code_object_import_export.htm&language=en_US)