---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 625fa52284fe8915207674045655819d4739d04557bf85fdd158586136c66889
title: B2C Commerce Promotion Troubleshooting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_promotion_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_promotion_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1597a562f92e74f0b037a3a671feb7f7bb76c7db93e10ecb9193933f7b0ebb7b
description: If you have issues with a promotion, follow our basic troubleshooting tips to determine if you have the right specifications in place.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce Promotion Troubleshooting

If you have issues with a promotion, follow our basic troubleshooting tips to determine if you have the right specifications in place.

To jump between your rules and your cart, open the storefront in one browser window and Business Manager in another.

To test the promotion correctly, confirm that:

- The campaign that the promotion belongs to is enabled and valid for the current date.
- The promotion is enabled and valid for the current date.
- You qualify for the promotion by:
    - Belonging to a target customer group OR
    - Providing a valid coupon associated with the promotion OR
    - Providing a valid source code associated with the promotion AND that source code is assigned to the promotion and is enabled.
- For a product promotion, you:
    - Selected products that match the qualifying products rules, in the appropriate quantity or amount (if applicable).
    - Selected products that are eligible for the discount (if applicable).
- For an order promotion, you have merchandise in your cart that exceeds the merchandise threshold specified after product discounts apply. Gift certificates don’t count towards the merchandise total.
- For a shipping promotion, confirm that you have:
    - Merchandise in your cart that exceeds the merchandise threshold specified after product and order level discounts have been applied. Gift certificates don't count towards the merchandise total.
    - Provided location information so shipping can be calculated.
    - Selected a shipping method that is eligible for the discount.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Shipping promotions are evaluated against the merchandise total of the shipment, not the merchandise total of the cart.

## Notes

- If you're base testing on a customer group other than Everyone, confirm that the customer login you’re using is a member of a targeted group.
- If you're testing with a single-use coupon, create the coupon on the same instance you're using for testing.
- If you’re testing with a source code, look up the source code group in the promotion qualifier list. To confirm that the value that you’re using is valid for the selected source code, enter the string in the source code test match box. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Merchant Tools** | **Online Marketing** | **Source Codes** | **Codes**.
- If you're testing compatibility and ranking settings, check how the rules function to see the desired results.