---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 788734c3a4598090fdee7ab85ae03de7440efdb05e38211c14e12f966a6a545c
title: Configure Appeasements in Point of Sale CMS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_returns_appeasements_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_appeasements_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 168d8047298921373e50a635122367b7fd8f990fac67cb19777c44d89ab83341
description: Use appeasements in the POS App to modify customer orders and receive price adjustments within a set time frame. Associates can efficiently process changes with approval policies and reason codes configured in the CMS, enhancing both customer satisfaction and operational efficiency.
products:
  - Commerce
release: "264"
---
# Configure Appeasements in Point of Sale CMS

Use appeasements in the POS App to modify customer orders and receive price adjustments within a set time frame. Associates can efficiently process changes with approval policies and reason codes configured in the CMS, enhancing both customer satisfaction and operational efficiency.

- Modern POS App Build: 10.2.1 or greater
- Platform Support: iPhone & iPad
- Offline Support: No

1. Specify the types of appeasements allowed on the POS app.
    
    1. In CMS, go to **Store Management** | **Store Settings** | **OMS**.
    2. Expand **Advanced**.
    3. Under Allow Editing of Order (editOrderOptions), select the type of order editing allowed in the app. See [Supported Functionality by Edit Order Types](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_supported_edit_order_types.htm&release=264.0.0&type=5 "POS app supports order edits and appeasements, each with its own set of functionalities. This table outlines the supported features for each type of order edit.").
    4. Under Appeasement Policy Window In Days (appeasementPolicyWindowInDays), set the number of days allowed for providing an appeasement. For example, if the window is set to five days, line item price overrides and transaction discounts aren’t allowed after five days. Note, all appeasement-related functionality adheres to the rules of the appeasement window:
    
    - EDIT\_ORDER: Appeasement window is irrelevant
    - APPEASEMENT: If window has passed, no discounts can be applied at either the line or order level
    - EDIT\_ORDER\_AND\_APPEASEMENT: If window has passed, discounts can only be applied at the order level, not at the item level
    - NOT\_ALLOWED: Not applicable as order editing isn't allowed
2. Configure the type of associate roles to process appeasements.
    1. In CMS, go to **Store Management** | **Associates** | **Approval Policies Configuration**.
    2. Click **Create**.
    3. For Policy Feature, select **Appeasement**.
    4. For Approval Roles, select the roles allowed to complete appeasements on the POS app.
3. Configure reason codes for item and order level discounts.
    1. In CMS, go to **Store Management** | **Reason Codes**.
    2. Create codes for Item Level Discounts and Transaction Level Discount. See [Reason Codes](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_reason_codes.htm&release=264.0.0&type=5 "Configure reason codes in Point of Sale (POS) to track the reasons behind actions, such as discounts or inventory adjustments.").